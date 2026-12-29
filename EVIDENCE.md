# EVIDENCE — 교실 질문판 (gyosil-jilmunpan) 8호

> 2026-12-29 실측 증빙. 모든 수치는 직접 돌려 얻은 값이며, 재현 명령을 함께 적는다.
> 저장소: https://github.com/changgi/gyosil-jilmunpan · 라이브: https://changgi.github.io/gyosil-jilmunpan/

## 1. 한눈에

| 확인 | 결과 | 근거 |
| --- | --- | --- |
| 벤치마크 (합성 질문 200개 · 44묶음 · 8갈래 · 30회 반복) | 분류 정확도 **0.995**(단순 규칙 0.425) · 묶기 쌍별 F1 **0.700** · 묶음 78(정답 44) · **90분 → 3분 (30배)** · 분석 중앙 **57.225ms** · p95 **58.748ms** | `BENCHMARK_REPORT.md` · `reports/benchmark.json` · `node scripts/benchmark.mjs --gate --no-write` |
| 게이트 | **10 / 10** 통과 | `node scripts/benchmark.mjs --gate` |
| 단위 시험 | **29 / 29** 통과 | `node --test tests/*.test.mjs` |
| 화면 E2E (Chromium) | 로컬 **48 / 48** · 라이브 **48 / 48** 통과 | `python3 tests/e2e_ui.py --base …` · `docs/screenshots/e2e-results.json` · `e2e-results-live.json` |
| `agentic-repo-standard` lint | **PASS 100.0 / 100** (RS-1~RS-10 전부) | `docs/verify-lint.json` |
| `agentic-repo-standard` run | **PASS** · 체크 7/7 · 기동 228ms (`ready_ms` 한도 1500) | `docs/verify-report.json` · `.verify/` |
| 문서-수치 대조 | **68 / 68** 통과 · 어긋남 0 | `python3 scripts/verify_doc_sync.py --gate` |
| AI 티 정적 스캔 (`slop_scan.py`) | 파일 9 · **fail 0 · warn 0 · info 0** | `python3 …/ui-craft-harness/scripts/slop_scan.py check --path .` |
| UI Craft 감사 (`audit_ui_craft.py`, 로컬) | **100.0 A+** · core 6/6 · extended 9/9 · release gate ok | `docs/ui-craft-local.json` |
| UI Craft 감사 (`audit_ui_craft.py`, 라이브) | **100.0 A+** · core 6/6 · extended 9/9 · release gate ok | `docs/ui-craft-live.json` |
| GitHub Actions CI | **success** — run `52472344093` (커밋 `94a9bcf`) | https://github.com/changgi/gyosil-jilmunpan/actions/runs/52472344093 |
| GitHub Pages | **success** — pages build `52472407637` · 라이브 `/` **200** · `/app/app.js` 200 · og-cover 200 | https://changgi.github.io/gyosil-jilmunpan/ |

## 2. 벤치마크 실측 (30회 반복 · 외부 호출 0)

| 방식 | 분류 정확도 | 묶기 쌍별 F1 | 묶음 수 | 걸린 시간 |
| --- | ---: | ---: | ---: | ---: |
| before — 단순 규칙 · 손 정리 | 0.425 | 0.000 | 200 | 90분 |
| **after — 이 페이지** | **0.995** | **0.700** | **78** | **3분** |

- 코퍼스: 합성 질문 200개 · 정답 묶음 44개(평균 4.55개) · 갈래 8개(일정·진행 27 · 과제·평가 32 · 개념·이론 34 · 사례·적용 28 · 자료·도구 21 · 진로·자격 22 · 운영·시설 20 · 기타·인사 16).
- 분류: 앱 199/200 정확도 0.995 (틀린 1건 — "슬라이드 숫자에 오류가 있는 것 같아요." → 자료·도구 / 정답 기타·인사). 단순 규칙 85/200 = 0.425.
- 묶기: 앱 정밀도 0.785 · 재현율 0.631 · F1 0.700 · 순도 0.920 · 묶음 78개. 단순 규칙(글자 완전 일치)은 200묶음 · F1 0.000. 상위 10개가 질문 64개(32%)를 덮고 상위 10개 순도 0.828.
- 유사도 기준 민감도(선택 0.25): 0.20 → F1 0.697 · 0.25 → 0.700 · 0.30 → 0.666 · 0.35 → 0.516 · 0.40 → 0.442 · 0.45 → 0.304.
- 지연(30회 반복): 중앙 57.225ms · p95 58.748ms · 평균 57.350ms · 최소 56.549ms · 최대 60.252ms · 표준편차 0.725ms · 첫 실행 120.080ms.
- 시간 모델은 가정(질문당 27초 · 묶음당 18초). 분석 지연만 실측이며 합성 질문 내부 시나리오 실측으로 실사용자 수가 아니다.
- 게이트 10개: 질문 200개 · 정답 묶음 44개·갈래 8개 · 앱 분류 정확도 ≥ 0.95 · 단순 규칙보다 +0.25 이상 · 앱 묶기 F1 ≥ 0.65 · 단순 규칙보다 높음 · 상위 10개 합계 ≥ 25% · 상위 10개 순도 ≥ 0.80 · 분석 지연 중앙 < 200ms · 시간 모델 90분 → 3분 — 10/10 PASS.

## 3. 화면 증빙 (docs/screenshots/)

| 파일 | 무엇을 보여 주나 |
| --- | --- |
| `01-board-desktop.png` | 첫 화면(1440px) — 제목·페르소나 3줄·실측 띠·질문 200개 입력창·요약·유형별 막대 8줄 |
| `02-top10.png` | 상위 10개 묶음 카드(순위·건수·유형·대표 질문·같이 묶인 질문·답변 메모) |
| `03-custom-topics.png` | 다른 질문 4개를 붙여넣어 2개 묶음으로 분석한 화면 |
| `04-memo-export.png` | 답변 메모 모아 보기 — 묶음별 메모 요약 |
| `05-qr-ask.png` | 질문 받기 · 오프라인 QR 캔버스, QR 주소, 질문 입력 화면(이 브라우저에만 저장) |
| `06-benchmark.png` | 실측 — before/after, 유형별 분류 성적, 묶기 성적, 민감도, 상위 10개 표, 게이트 10/10 |
| `07-how-limits.png` | 만든 과정(실패 포함) · 한계·면책 |
| `08-top10-390.png` | 390px 좁은 화면 — 가로 넘침 0 |
| `og-cover.png` | 1200×630 공유 카드(og:image) |
| `e2e-results.json` | 로컬 E2E 48검사 원시 결과 |
| `e2e-results-live.json` | 라이브 E2E 48검사 원시 결과 — 48/48 통과 |
