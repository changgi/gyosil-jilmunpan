#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""verify_doc_sync.py — 문서에 적은 수치가 reports/benchmark.json 실측과 같은지 대조한다.

    python3 scripts/verify_doc_sync.py --gate     # 어긋남이 있으면 종료코드 1
    python3 scripts/verify_doc_sync.py --json out.json
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def f3(x: float) -> str:
    return f"{float(x):.3f}"


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--gate", action="store_true")
    ap.add_argument("--json", default="")
    args = ap.parse_args()

    b = json.loads((ROOT / "reports" / "benchmark.json").read_text(encoding="utf-8"))
    report = (ROOT / "BENCHMARK_REPORT.md").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    product = (ROOT / "docs" / "PRODUCT.md").read_text(encoding="utf-8")
    cats = (ROOT / "data" / "questions.js").read_text(encoding="utf-8")
    c, m, t = b["corpus"], b["timeModel"], b["timing"]
    base, ag = b["systems"]["baseline"], b["systems"]["agent"]
    label = dict(re.findall(r'"id": "(\w+)",\s*"label": "([^"]+)"', cats))

    checks: list[tuple[str, bool, str]] = []

    def has(text: str, needle: str, where: str) -> None:
        checks.append((f"{where} — {needle[:70]!r}", needle in text, "" if needle in text else "찾지 못함"))

    # 1) 코퍼스 · before/after
    has(report, f"**질문 {c['total']}개 · 정답 묶음 {c['clusters']}개(평균 {c['avgClusterSize']}개) · 갈래 {c['categories']}개** · 묶음마다 4~6개 표현", "BENCHMARK_REPORT 코퍼스")
    row_before = f"| before — 단순 규칙 · 손 정리 | {f3(base['classification']['accuracy'])} | {f3(base['clustering']['f1'])} | {base['clustering']['clusters']} | {m['manualMinutes']}분 |"
    row_after = f"| **after — 이 페이지** | **{f3(ag['classification']['accuracy'])}** | **{f3(ag['clustering']['f1'])}** | **{ag['clustering']['clusters']}** | **{m['appMinutes']}분** |"
    has(report, row_before, "BENCHMARK_REPORT before 행")
    has(report, row_after, "BENCHMARK_REPORT after 행")
    has(report, f"**{m['manualMinutes']}분 → {m['appMinutes']}분 ({m['speedup']}배)** · 분류 정확도 {f3(base['classification']['accuracy'])} → {f3(ag['classification']['accuracy'])} · 묶기 쌍별 F1 {f3(base['clustering']['f1'])} → {f3(ag['clustering']['f1'])}.", "BENCHMARK_REPORT 배수")

    # 2) 분류 · 유형별 표
    has(report, f"- 전체 정확도 **{f3(ag['classification']['accuracy'])}** ({ag['classification']['correct']}/{ag['classification']['total']}) · 단순 규칙 {f3(base['classification']['accuracy'])} ({base['classification']['correct']}/{base['classification']['total']})", "BENCHMARK_REPORT 정확도")
    for cid, lab in label.items():
        p = ag["classification"]["perCategory"][cid]
        has(report, f"| {lab} | {p['support']} | {p['tp']} | {f3(p['precision'])} | {f3(p['recall'])} | {f3(p['f1'])} |", "BENCHMARK_REPORT 유형별 표")

    # 3) 묶음 표 · 민감도 · 상위 10개
    has(report, f"| 단순 규칙 (완전 일치) | {f3(base['clustering']['precision'])} | {f3(base['clustering']['recall'])} | {f3(base['clustering']['f1'])} | {base['clustering']['clusters']} | {f3(base['clustering']['purity'])} |", "BENCHMARK_REPORT 단순 규칙 묶기")
    has(report, f"| **앱 (내용 토큰 2-gram Dice, 기준 {b['threshold']})** | **{f3(ag['clustering']['precision'])}** | **{f3(ag['clustering']['recall'])}** | **{f3(ag['clustering']['f1'])}** | **{ag['clustering']['clusters']}** | **{f3(ag['clustering']['purity'])}** |", "BENCHMARK_REPORT 앱 묶기")
    for s in b["thresholdSweep"]:
        sel = " (선택)" if s["threshold"] == b["threshold"] else ""
        has(report, f"| {s['threshold']:.2f}{sel} | {s['clusters']} | {f3(s['precision'])} | {f3(s['recall'])} | {f3(s['f1'])} |", "BENCHMARK_REPORT 민감도 표")
    for x in b["top10"]:
        has(report, f"| {x['rank']} | {x['size']} | {label[x['category']]} | {x['rep']} | {f3(x['purity'])} |", "BENCHMARK_REPORT 상위 10개 표")
    has(report, f"상위 10개 순도는 {f3(b['top10Purity'])}다.", "BENCHMARK_REPORT 상위 10개 순도")

    # 4) 지연 · 게이트
    has(report, f"질문 {c['total']}개 분석: 중앙 {f3(t['median'])}ms · p95 {f3(t['p95'])}ms · 평균 {f3(t['mean'])}ms · 최소 {f3(t['min'])}ms · 최대 {f3(t['max'])}ms · 표준편차 {f3(t['sd'])}ms", "BENCHMARK_REPORT 지연")
    has(report, f"첫 실행(초기화 포함): {f3(t['coldFirstMs'])}ms", "BENCHMARK_REPORT 첫 실행")
    passed = sum(1 for g in b["gateChecks"] if g["pass"])
    has(report, f"## 9. 통과 기준 {passed}/{len(b['gateChecks'])}", "BENCHMARK_REPORT 게이트")

    # 5) README · PRODUCT 핵심 수치
    for doc, name in ((readme, "README"), (product, "PRODUCT")):
        for needle in (f"질문 {c['total']}개", f"묶음 {c['clusters']}개", f3(ag["classification"]["accuracy"]), f3(base["classification"]["accuracy"]),
                       f3(ag["clustering"]["f1"]), f"{m['manualMinutes']}분", f"{m['appMinutes']}분", f"{m['speedup']}배", f"{b['repeat']}회"):
            has(doc, needle, name)
    for needle in (f3(t["median"]), f3(t["p95"]), f3(t["coldFirstMs"])):
        has(readme, needle, "README 지연 수치")

    # 6) 데이터 · 레시피 정합
    n_q = len(re.findall(r'"id": "q\d{3}"', cats))
    checks.append(("questions.js 질문 수 == benchmark.corpus.total", n_q == c["total"], f"{n_q} vs {c['total']}"))
    recipe = json.loads((ROOT / ".claude" / "skills" / "verify" / "verify.recipe.json").read_text(encoding="utf-8"))
    names = [x["name"] for x in recipe["checks"]]
    for need in ("health-ok", "index-200", "app-js-200", "analyze-api", "unit-tests", "benchmark-gate", "doc-sync"):
        checks.append((f"verify.recipe checks 에 {need}", need in names, ",".join(names)))
    checks.append(("레시피 budgets 에 ready_ms", any(k.endswith("_ms") for k in recipe["budgets"]), json.dumps(recipe["budgets"])))
    ut = next((x for x in recipe["checks"] if x["name"] == "unit-tests"), None)
    if ut:
        mm = re.search(r"pass (\d+)", ut["expect"]["contains"])
        if mm:
            checks.append(("recipe unit-tests pass 수 == BENCHMARK_REPORT 표기", f"단위 시험 {mm.group(1)}개" in report, mm.group(1)))
    e2e_json = ROOT / "docs" / "screenshots" / "e2e-results.json"
    if e2e_json.exists():
        e2e = json.loads(e2e_json.read_text(encoding="utf-8"))
        checks.append(("E2E 결과 total == BENCHMARK_REPORT 표기", f"화면 E2E (Chromium, {e2e['total']}개 검사)" in report, f"{e2e['total']} / {e2e['passed']}"))
        checks.append(("E2E 전부 통과", e2e["passed"] == e2e["total"], f"{e2e['passed']}/{e2e['total']}"))

    failed = [x for x in checks if not x[1]]
    for name, ok, detail in checks:
        if not ok:
            print(f"FAIL  {name} {detail}")
    print(f"문서-수치 대조: {len(checks) - len(failed)}/{len(checks)} 통과 · 어긋남 {len(failed)}")
    if args.json:
        Path(args.json).write_text(json.dumps({"total": len(checks), "failed": len(failed), "failures": [x[0] for x in failed]}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if args.gate and failed:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
