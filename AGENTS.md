# AGENTS.md — gyosil-jilmunpan

교실 질문판. 강의 뒤 쌓인 질문을 붙여넣으면 키워드 가중치로 유형을 나누고, 문자 유사도로 비슷한 질문을 묶어, 많이 묻는 순 상위 10개와 강사용 답변 메모 자리·QR 안내를 만드는 정적 웹앱.

## 빠른 명령

```bash
node --test tests/*.test.mjs                          # 단위 시험 29개 (node:test)
node scripts/benchmark.mjs --gate --no-write          # 벤치마크 게이트 (재고 쓰지 않음)
node scripts/benchmark.mjs && node scripts/build_report.mjs   # 실측 + BENCHMARK_REPORT.md 갱신
python3 scripts/verify_doc_sync.py --gate             # 문서 수치 ↔ 실측 대조
HOST=127.0.0.1 PORT=8787 node server/server.mjs       # 로컬 서버 + 정적 화면
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots
```

## 작업 규칙

- 분류 사전·기준은 `engine/classify.js` 에서만 바꾼다. 묶기·우선순위·채점은 `engine/analyze.js`, 단순 규칙 기준선은 `engine/baseline.js` 다.
- 질문 코퍼스는 `scripts/build_corpus.mjs` 로만 바꾸고 `data/questions.js` 를 직접 고치지 않는다. 질문 수·묶음 수가 바뀌면 `node scripts/benchmark.mjs && node scripts/build_report.mjs` 후 README·PRODUCT 수치를 함께 고치고 `verify_doc_sync.py --gate` 로 확인한다.
- 앱은 질문의 `text` 만 본다. 정답 라벨(`category`·`cluster`)을 앱 로직(`engine/classify.js`·`engine/analyze.js`)에서 읽지 않는다 — 채점(`scripts/benchmark.mjs`)에만 쓴다.
- 의존성 0 을 지킨다(Node 20+ 표준 라이브러리, 브라우저 표준 API). `app/vendor/qrcode.js`(MIT)만 예외로 벤더링되어 있고 외부 요청이 없다.
- 커밋 전 `node --test` · `benchmark --gate` · `doc-sync` 를 돌린다. 화면을 고쳤으면 E2E 48검사도 돌린다.

<!-- agentic-repo-standard:start -->
## 원칙 문서와 verify (먼저 읽을 것)

판단이 갈리면 아래 문서가 기준이다. 새 기능 · 버그 수정 전에 읽는다.

- `docs/PRODUCT.md` — 무엇을 왜 만드는가, 하지 않는 것, 성공 지표
- `DESIGN.md` — 색 · 글꼴 · 간격 · 컴포넌트 · 접근성 규칙 (`design-md` 스킬)
- `docs/SECURITY.md` — 자산 · 행위자 · 신뢰 경계 · 위협(STRIDE) · 비밀 관리
- `.claude/skills/verify/SKILL.md` — 끝내기 전에 `verify.recipe.json` 대로 **실제로 실행**해 확인한다. 건너뜀은 통과가 아니다.
<!-- agentic-repo-standard:end -->
