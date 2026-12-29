#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""e2e_ui.py — 교실 질문판 화면을 실제 Chromium 으로 몰고 분석·상위 10개·답변 메모·QR·질문 입력을 확인한다.

    python3 tests/e2e_ui.py --base http://127.0.0.1:8787 [--shots docs/screenshots] [--json out.json]
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default=os.environ.get("BASE", "http://127.0.0.1:8787"))
    ap.add_argument("--shots", default="")
    ap.add_argument("--json", default="")
    args = ap.parse_args()
    base = args.base.rstrip("/")
    shots = Path(args.shots) if args.shots else None
    if shots:
        shots.mkdir(parents=True, exist_ok=True)

    results = []

    def note(ok: bool, name: str, detail: str = ""):
        results.append({"ok": bool(ok), "name": name, "detail": detail})
        print(("PASS  " if ok else "FAIL  ") + name + (f" — {detail}" if detail else ""))

    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"])
        ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = ctx.new_page()
        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append("pageerror: " + str(e)))

        page.goto(base + "/", wait_until="networkidle")
        page.evaluate("localStorage.removeItem('gyosil-memos-v1'); localStorage.removeItem('gyosil-ask-v1')")
        page.reload(wait_until="networkidle")
        page.wait_for_function("window.__GJ_READY__ && window.__GJ_READY__.total === 200", timeout=15000)
        page.wait_for_timeout(250)

        # 1) 첫 화면
        note(page.locator("h1").count() == 1, "단일 h1", f"h1={page.locator('h1').count()}")
        note(len(console_errors) == 0, "콘솔 오류 없음", "; ".join(console_errors[:3]))
        ready = page.evaluate("window.__GJ_READY__")
        note(ready.get("total") == 200 and ready.get("categories") == 8, "질문 200개 · 갈래 8개 로드", json.dumps(ready, ensure_ascii=False))
        note(ready.get("accuracy") == 0.995 and abs(ready.get("f1") - 0.7) < 1e-9, "정확도 0.995 · 묶기 F1 0.70", f"{ready.get('accuracy')} / {ready.get('f1')}")
        note(ready.get("gate") is True, "벤치마크 게이트 통과", str(ready.get("gate")))
        note(ready.get("qrReady") is True, "QR 생성기(qrcode) 로드")
        lines = page.input_value("#questions-input").split("\n")
        note(len(lines) == 200, "질문 입력창에 샘플 200줄", str(len(lines)))
        note(page.inner_text("#line-count") == "200줄", "줄 수 표시 200줄", page.inner_text("#line-count"))
        if shots:
            page.screenshot(path=str(shots / "01-board-desktop.png"), full_page=True)

        # 2) 분석 결과
        summ = page.inner_text("#result-summary")
        note("질문 200개" in summ and "78개 묶음" in summ, "요약: 질문 200개 → 78개 묶음", summ[:80])
        note(page.locator("#category-bars .bar-row").count() == 8, "유형별 막대 8줄", str(page.locator("#category-bars .bar-row").count()))
        note(page.locator("#top10-list .qcard").count() == 10, "상위 10개 카드 10장", str(page.locator("#top10-list .qcard").count()))
        first = page.locator("#top10-list .qcard").first
        note(first.locator(".rank").inner_text() == "1" and first.locator(".size").inner_text() == "8건", "1위 묶음 8건", f"{first.locator('.rank').inner_text()}/{first.locator('.size').inner_text()}")
        note(page.locator("#top10-list .qcard h3.rep").count() == 10, "카드마다 대표 질문")
        note("유사도 기준 0.25" in page.inner_text("#top10-note"), "유사도 기준 0.25 표시")
        note(page.locator("#top10-list details").count() >= 8, "같이 묶인 질문 접기 목록")

        # 3) 답변 메모 저장 · 새로고침 유지 · 모아 보기
        memo = first.locator("textarea.memo")
        memo.fill("과제는 LMS 과제함에 업로드, 마감은 다음 주 화요일 23:59.")
        page.wait_for_timeout(120)
        note("저장됨" in page.inner_text("#memo-status"), "메모 자동 저장 표시", page.inner_text("#memo-status"))
        page.reload(wait_until="networkidle")
        page.wait_for_function("window.__GJ_READY__ && window.__GJ_READY__.total === 200", timeout=15000)
        page.wait_for_timeout(200)
        note("LMS 과제함" in page.locator("#top10-list .qcard").first.locator("textarea.memo").input_value(), "새로고침 뒤 메모 유지(localStorage)")
        page.click("#memo-export-btn")
        page.wait_for_timeout(120)
        out = page.inner_text("#memo-out")
        note("LMS 과제함" in out and "[1]" in out, "답변 메모 모아 보기", out[:60].replace("\n", " "))
        if shots:
            page.screenshot(path=str(shots / "02-top10.png"), full_page=True)
        page.click("#memo-close-btn")
        page.wait_for_timeout(80)
        note(page.locator("#memo-out-panel").is_hidden(), "메모 모아 보기 닫기")
        if shots:
            page.screenshot(path=str(shots / "04-memo-export.png"), full_page=True)

        # 4) 다른 질문 4개 붙여넣기 → 2묶음
        page.fill("#questions-input", "다음 강의는 언제인가요?\n다음 강의 일정 알려주세요.\n휴식 시간 언제인가요?\n휴식 시간 몇 시부터인가요?")
        page.click("#analyze-btn")
        page.wait_for_timeout(150)
        summ2 = page.inner_text("#result-summary")
        note("질문 4개" in summ2 and "2개 묶음" in summ2, "4개 붙여넣기 → 2개 묶음", summ2[:70])
        note(page.locator("#top10-list .qcard").count() == 2, "카드 2장")
        note(all(s == "2건" for s in page.locator("#top10-list .qcard .size").all_inner_texts()), "두 묶음 모두 2건")
        if shots:
            page.screenshot(path=str(shots / "03-custom-topics.png"), full_page=True)

        # 5) 샘플 되돌리기 · 비우기
        page.click("#sample-btn")
        page.wait_for_timeout(150)
        note("질문 200개" in page.inner_text("#result-summary"), "샘플 200개 다시 채우기")
        page.click("#clear-btn")
        page.wait_for_timeout(120)
        note("질문이 없습니다" in page.inner_text("#result-summary"), "비우기 → 안내 문구")

        # 6) 질문 받기 · QR
        page.click('a[href="#ask"]')
        page.wait_for_timeout(150)
        qw = page.evaluate("document.getElementById('qr-canvas').width")
        note(qw > 100, "QR 캔버스 그림", f"width={qw}")
        qurl = page.input_value("#qr-url")
        note("#ask" in qurl, "기본 QR 주소에 #ask", qurl)
        note("#ask" in page.inner_text("#qr-url-text"), "QR 주소 안내 문구")
        note("백엔드" in page.inner_text("#ask"), "백엔드 없는 로컬 시연 명시")
        page.fill("#qr-url", "https://example.com/form")
        page.click("#qr-btn")
        page.wait_for_timeout(120)
        note("https://example.com/form" in page.inner_text("#qr-url-text"), "QR 주소 바꾸면 다시 그리기")
        note(page.get_attribute("#qr-link", "href") == "https://example.com/form", "주소 열어 보기 링크 갱신")
        page.fill("#ask-name", "김학생")
        page.fill("#ask-text", "다음 강의 일정이 궁금해요.")
        page.click("#ask-add-btn")
        page.wait_for_timeout(120)
        note(page.locator("#ask-list li").count() == 1 and "김학생" in page.inner_text("#ask-list"), "질문 입력 → 목록 1개")
        note("1개" in page.inner_text("#ask-note"), "저장된 질문 1개 표시")
        if shots:
            page.screenshot(path=str(shots / "05-qr-ask.png"), full_page=True)
        page.click("#ask-send-btn")
        page.wait_for_timeout(200)
        note("질문이 없습니다" not in page.inner_text("#result-summary") and "질문 1개" in page.inner_text("#result-summary"), "입력 질문을 질문판으로 보내기 → 분석", page.inner_text("#result-summary")[:60])
        note("다음 강의 일정이 궁금해요." in page.input_value("#questions-input"), "질문판 입력창에 반영")

        # 7) 실측 표
        bench = page.inner_text("#benchmark")
        note(page.locator("#bench-table tbody tr").count() == 2, "before/after 표 2행")
        note("0.995" in bench and "0.425" in bench and "0.700" in bench, "분류 0.995 vs 0.425 · 묶기 F1 0.700")
        note("90분" in bench and "3분" in bench and "30배" in bench, "90분 → 3분 · 30배")
        note("내부 시나리오 실측, 실사용자 수 아님" in bench, "내부 시나리오 실측 명시")
        note(page.locator("#cat-table tbody tr").count() == 8, "유형별 표 8행")
        note(page.locator("#sweep-table tbody tr").count() == 6, "유사도 민감도 표 6행")
        note(page.locator("#top10-table tbody tr").count() == 10, "상위 10개 표 10행")
        gates = page.eval_on_selector_all("#gate-list li", "els => els.map(e => e.textContent)")
        note(len(gates) == 10 and all(g.startswith("통과") for g in gates), "게이트 10/10 통과", str(len(gates)))
        if shots:
            page.screenshot(path=str(shots / "06-benchmark.png"), full_page=True)

        # 8) 만든 과정 · 한계
        note("만든 과정" in page.inner_text("#how") and "실패" in page.inner_text("#how"), "만든 과정 단락")
        lim = page.inner_text("#limits")
        note("규칙 기반" in lim and "합성 질문" in lim and "QR은 시연용" in lim, "한계·면책 렌더")
        if shots:
            page.screenshot(path=str(shots / "07-how-limits.png"), full_page=True)

        # 9) 390px · 1440px
        page.click('a[href="#board"]')
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(250)
        ov = page.evaluate("({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")
        note(ov["sw"] <= ov["cw"] + 1, "390px 가로 넘침 없음", json.dumps(ov))
        if shots:
            page.screenshot(path=str(shots / "08-top10-390.png"), full_page=True)
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(150)
        ov2 = page.evaluate("({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")
        note(ov2["sw"] <= ov2["cw"] + 1, "1440px 가로 넘침 없음", json.dumps(ov2))

        note(len(console_errors) == 0, "전체 흐름 콘솔 오류 없음", "; ".join(console_errors[:3]))
        note(page.locator("h1").count() == 1, "끝까지 h1 하나")

        # 10) 초기화
        page.evaluate("localStorage.removeItem('gyosil-memos-v1'); localStorage.removeItem('gyosil-ask-v1')")
        browser.close()

    if args.json:
        Path(args.json).write_text(json.dumps({"base": base, "results": results, "passed": sum(r["ok"] for r in results), "total": len(results)}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    failed = [r for r in results if not r["ok"]]
    print(f"\n{len(results) - len(failed)}/{len(results)} 통과")
    return 0 if not failed else 1


if __name__ == "__main__":
    sys.exit(main())
