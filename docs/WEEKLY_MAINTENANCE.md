# 주간 유지보수 (WEEKLY_MAINTENANCE.md)

> 매주 한 번, 사람이 아니라 **에이전트가 돌려도 되는** 점검 목록. 결과는 숫자로 적는다(예: "묶기 F1 0.700 → 0.700").
> 규칙: 읽고 재는 것만 자동으로 한다. **커밋 · 푸시 · 배포 · 삭제는 사람의 승인 뒤에** 한다.
> 최종 갱신: 2026-12-29

## 체크리스트

- [ ] **죽은 코드(dead code)** — 아무도 부르지 않는 함수 · 파일 · 내보내기 목록과 줄 수 (`engine/`·`app/`·`server/` 밖에서 쓰이지 않는 export 확인)
- [ ] **안 쓰는 의존성** — `package.json` 의 dependencies(현재 0)와 실제 import 0건인 패키지, `app/vendor/qrcode.js` 버전 고정 확인
- [ ] **불안정 테스트(flaky)** — `node --test tests/*.test.mjs` 와 `python3 tests/e2e_ui.py` 를 3번 돌려 결과가 바뀌는 검사 표시와 원인 한 줄
- [ ] **CI 시간** — `.github/workflows/ci.yml` 의 최근 3회 실행 시간과 지난주 대비 증감 (분)
- [ ] **번들 · 저장소 용량** — `git ls-files` 기준 저장소 크기, 가장 큰 파일 TOP 5 (KB), `docs/screenshots` 합계
- [ ] **문서 최신화** — `python3 scripts/verify_doc_sync.py --gate` 통과 여부, `node scripts/build_report.mjs` 로 만든 BENCHMARK_REPORT 가 `reports/benchmark.json` 과 같은가
- [ ] **의존성 · 보안** — 의존성 취약점(의존성 0 이면 해당 없음), 비밀 키·전화번호·개인정보 섞임, 외부 요청 0 유지 확인
- [ ] **남겨 둔 표시** — 코드의 TODO · FIXME · 임시 주석 개수와 늘어난 것
- [ ] **코퍼스·사전** — `data/questions.js` 질문 200개·묶음 44개 유지, 키워드 사전에 새 질문에서 나온 말이 빠지지 않았는지
- [ ] **벤치마크 회귀** — `node scripts/benchmark.mjs --gate --no-write` 통과 여부와 정확도·묶기 F1·지연이 지난주와 같은가

## 보고 형식

| 항목 | 지난주 | 이번 주 | 조치(했나 / 사람이 정할 것) |
|---|---|---|---|
| 예: 분류 정확도 | 0.995 | 0.995 | 변화 없음 |
| 예: 단위 시험 | 29/29 | 29/29 | 통과 |
| 예: 저장소 KB | — | 측정 | 기록 시작 |
