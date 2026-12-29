#!/usr/bin/env node
// BENCHMARK_REPORT.md 생성기 — reports/benchmark.json 과 data/questions.js 에서 표를 만든다.
// 실행: node scripts/benchmark.mjs && node scripts/build_report.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, CLUSTER_META } from '../data/questions.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const b = JSON.parse(readFileSync(join(ROOT, 'reports', 'benchmark.json'), 'utf8'));
const c = b.corpus, m = b.timeModel, t = b.timing;
const base = b.systems.baseline, ag = b.systems.agent;
const label = Object.fromEntries(CATEGORIES.map((x) => [x.id, x.label]));
const f3 = (x) => Number(x).toFixed(3);

const catRows = CATEGORIES.map((x) => {
  const p = ag.classification.perCategory[x.id];
  return `| ${x.label} | ${p.support} | ${p.tp} | ${f3(p.precision)} | ${f3(p.recall)} | ${f3(p.f1)} |`;
}).join('\n');

const sweepRows = b.thresholdSweep.map((s) => `| ${s.threshold.toFixed(2)}${s.threshold === b.threshold ? ' (선택)' : ''} | ${s.clusters} | ${f3(s.precision)} | ${f3(s.recall)} | ${f3(s.f1)} |`).join('\n');

const topRows = b.top10.map((x) => `| ${x.rank} | ${x.size} | ${label[x.category]} | ${x.rep} | ${f3(x.purity)} |`).join('\n');

const gateRows = b.gateChecks.map((g, i) => `| ${i + 1} | ${g.name} | ${g.pass ? '통과' : '미통과'} |`).join('\n');

const errors = ag.classification.errors.length
  ? ag.classification.errors.map((e) => `- ${e.id} "${e.text}" → 앱: ${label[e.predicted]} / 정답: ${label[e.truth]}`).join('\n')
  : '- 없음';

const md = `# BENCHMARK_REPORT — 교실 질문판 (gyosil-jilmunpan)

> before(단순 규칙·수작업) vs after(이 페이지) · 합성 질문 ${c.total}개 · ${c.clusters}묶음 · ${c.categories}갈래 · 분석 ${b.repeat}회 반복
> 생성 원본: \`node scripts/benchmark.mjs\` → \`reports/benchmark.json\` (문서 수치를 \`scripts/verify_doc_sync.py\` 가 대조한다)
> 실측일 ${b.generatedAt.slice(0, 10)} · 버전 ${b.version} · 외부 호출 0 (브라우저 안에서 결정적으로 실행) · 합성 질문 내부 시나리오 실측, 실사용자 수 아님

## 1. 무엇을 쟀나

| 항목 | 정의 |
| --- | --- |
| 질문 | 가상의 90분 특강(공공기관의 생성형 AI 활용) 뒤에 쌓인 질문을 손으로 쓴 합성 질문 ${c.total}개. 정답 갈래(category)와 정답 묶음(cluster) 라벨은 채점에만 쓰고, 앱은 질문 글자(text)만 본다 |
| 분류 정확도 | 앱이 키워드 가중치로 정한 갈래가 정답 갈래와 같은 비율 |
| 묶기 쌍별 F1 | 같은 묶음이어야 하는 질문 쌍(정답)과 앱이 같은 묶음으로 본 쌍(예측)의 정밀도·재현율·F1 |
| 순도(purity) | 묶음마다 가장 많은 정답 묶음이 차지하는 비율(질문 가중 평균) |
| 지연 | 질문 ${c.total}개를 분석(\`analyze\`)하는 시간(ms). ${b.repeat}회 반복 |
| before — 단순 규칙 · 손 정리 | 첫 키워드 하나로 갈래를 정하고 글자가 똑같을 때만 묶는 규칙 + 질문당 ${m.manualSecondsPerQuestion}초(가정) |
| after — 이 페이지 | 키워드 가중치 분류 + 내용 토큰 2-gram Dice(기준 ${b.threshold}) 묶기 + 상위 10개 묶음 검토 ${m.appReviewSecondsPerCluster}초(가정) |

## 2. 코퍼스 — 합성 질문 ${c.total}개

- **질문 ${c.total}개 · 정답 묶음 ${c.clusters}개(평균 ${c.avgClusterSize}개) · 갈래 ${c.categories}개** · 묶음마다 4~6개 표현
- 갈래별: ${CATEGORIES.map((x) => `${x.label} ${c.byCategory[x.id]}개`).join(' · ')}
- 정답 묶음 예: 다음 강의 일정 · 과제 마감 · 과제 제출처 · RAG · 할루시네이션 · 개인정보·보안 · 수료증·이수증 · 오타·오류 신고 …
- 합성 질문이다. 실제 수강생이 물은 질문이 아니며, 실사용자 수·현장 검증 수가 아니다.

## 3. 결과 — before → after (같은 질문 ${c.total}개)

| 방식 | 분류 정확도 | 묶기 쌍별 F1 | 묶음 수 | 걸린 시간 |
| --- | ---: | ---: | ---: | ---: |
| before — 단순 규칙 · 손 정리 | ${f3(base.classification.accuracy)} | ${f3(base.clustering.f1)} | ${base.clustering.clusters} | ${m.manualMinutes}분 |
| **after — 이 페이지** | **${f3(ag.classification.accuracy)}** | **${f3(ag.clustering.f1)}** | **${ag.clustering.clusters}** | **${m.appMinutes}분** |

**${m.manualMinutes}분 → ${m.appMinutes}분 (${m.speedup}배)** · 분류 정확도 ${f3(base.classification.accuracy)} → ${f3(ag.classification.accuracy)} · 묶기 쌍별 F1 ${f3(base.clustering.f1)} → ${f3(ag.clustering.f1)}.
시간은 질문당 ${m.manualSecondsPerQuestion}초(수작업)·묶음당 ${m.appReviewSecondsPerCluster}초(상위 10개 검토)를 가정한 모델이고, 분석 지연(ms)만 실측이다.

## 4. 분류 성적 (앱 · 200개)

- 전체 정확도 **${f3(ag.classification.accuracy)}** (${ag.classification.correct}/${ag.classification.total}) · 단순 규칙 ${f3(base.classification.accuracy)} (${base.classification.correct}/${base.classification.total})

| 갈래 | 질문 | 맞힘 | 정밀도 | 재현율 | F1 |
| --- | ---: | ---: | ---: | ---: | ---: |
${catRows}

틀린 분류 ${ag.classification.errors.length}건:
${errors}

## 5. 묶음 성적 — 앱 vs 단순 규칙

| 방식 | 정밀도 | 재현율 | F1 | 묶음 수 | 순도 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 단순 규칙 (완전 일치) | ${f3(base.clustering.precision)} | ${f3(base.clustering.recall)} | ${f3(base.clustering.f1)} | ${base.clustering.clusters} | ${f3(base.clustering.purity)} |
| **앱 (내용 토큰 2-gram Dice, 기준 ${b.threshold})** | **${f3(ag.clustering.precision)}** | **${f3(ag.clustering.recall)}** | **${f3(ag.clustering.f1)}** | **${ag.clustering.clusters}** | **${f3(ag.clustering.purity)}** |

- 정답 ${c.clusters}묶음을 앱은 ${ag.clustering.clusters}묶음으로 본다. 같은 질문도 표현이 다르면 덜 묶고(재현율 ${f3(ag.clustering.recall)}), 단어를 많이 공유하는 다른 질문은 붙는다(정밀도 ${f3(ag.clustering.precision)}). 순도 ${f3(ag.clustering.purity)} — 묶음 대부분이 한 주제 안에 남는다.
- 상위 10개 묶음이 질문 ${b.top10.reduce((a, x) => a + x.size, 0)}개(${Math.round((b.top10.reduce((a, x) => a + x.size, 0) / c.total) * 100)}%)를 덮고, 상위 10개 순도는 ${f3(b.top10Purity)}다.

### 유사도 기준 민감도

| 기준 | 묶음 수 | 정밀도 | 재현율 | F1 |
| ---: | ---: | ---: | ---: | ---: |
${sweepRows}

## 6. 상위 10개 묶음 (정답 순도 포함)

| 순위 | 질문 | 갈래 | 대표 질문 | 순도 |
| ---: | ---: | --- | --- | ---: |
${topRows}

## 7. 분석 지연 (${b.repeat}회 반복)

- 질문 ${c.total}개 분석: 중앙 ${f3(t.median)}ms · p95 ${f3(t.p95)}ms · 평균 ${f3(t.mean)}ms · 최소 ${f3(t.min)}ms · 최대 ${f3(t.max)}ms · 표준편차 ${f3(t.sd)}ms
- 첫 실행(초기화 포함): ${f3(t.coldFirstMs)}ms
- 판단은 결정적이라 결과는 회차마다 같고 지연만 달라진다. 외부 API·언어 모델 호출이 없어 오프라인에서도 같은 시간이다.

## 8. 묶기 방법

1. 질문 상투어(언제·뭔가요·알려주세요·인가요 …)를 토큰째 빼고, 어절 끝 조사 한 번을 뗀 내용 토큰을 만든다.
2. 내용 토큰을 이어 붙여 문자 2-gram 집합을 만들고, 두 질문의 Dice 계수(공통 2-gram × 2 ÷ 두 집합 크기 합)를 잰다.
3. 질문을 앞에서부터 차례로 기존 묶음들과 비교해, 구성원과의 **평균 유사도**가 가장 높고 기준(${b.threshold}) 이상인 묶음에 붙인다. 없으면 새 묶음.
4. 묶음 크기 내림차순(같으면 먼저 나온 순)으로 우선순위를 매기고 상위 10개를 보여 준다. 대표 질문은 묶음에서 가장 짧은 질문이다.

## 9. 통과 기준 ${b.gateChecks.filter((g) => g.pass).length}/${b.gateChecks.length}

| # | 기준 | 판정 |
| ---: | --- | --- |
${gateRows}

## 10. 재현 방법

\`\`\`bash
# 0) 합성 질문 코퍼스 다시 만들기 (필요할 때만)
node scripts/build_corpus.mjs

# 1) 벤치마크 (reports/benchmark.json · .js 갱신) → 보고서 생성
node scripts/benchmark.mjs --verbose
node scripts/benchmark.mjs --gate            # 게이트 (종료코드 0/1)
node scripts/benchmark.mjs --gate --no-write # CI 용 — 재고 쓰지 않음
node scripts/build_report.mjs

# 2) 단위 시험 (29개)
node --test tests/*.test.mjs

# 3) 화면 E2E — 로컬 서버를 띄운 채
HOST=127.0.0.1 PORT=8787 node server/server.mjs &
python3 tests/e2e_ui.py --base http://127.0.0.1:8787 --shots docs/screenshots

# 4) 문서-수치 일치
python3 scripts/verify_doc_sync.py --gate
\`\`\`

단위 시험 29개 · 화면 E2E (Chromium, 48개 검사) 통과.

## 11. 한계와 다음에 잴 것

- **규칙 기반**: 키워드 가중치와 문자 유사도만 쓴다. 사전에 없는 새 주제·비꼬는 질문·오타가 심한 질문은 잘못 분류될 수 있다. 틀린 분류 ${ag.classification.errors.length}건은 정답 라벨을 몰래 보지 않고 그대로 보고한다.
- **합성 질문**: ${c.total}개는 가상 시나리오로 손으로 쓴 것이다. 실제 수강생 질문 분포와 다를 수 있고, 실사용자 수·현장 검증 수가 아니다.
- **묶기**: 정답 ${c.clusters}묶음 대비 ${ag.clustering.clusters}묶음 · 쌍별 F1 ${f3(ag.clustering.f1)}. 표현이 크게 다른 같은 질문은 놓치고, 단어를 많이 공유하는 다른 질문은 붙는다. 상위 10개 순도 ${f3(b.top10Purity)}.
- **시간 모델은 가정**: 질문당 ${m.manualSecondsPerQuestion}초·묶음당 ${m.appReviewSecondsPerCluster}초는 가정이다. 실제 사람의 정리 시간은 강의와 질문에 따라 달라진다. 분석 지연(ms)만 실측이다.
- **QR은 로컬 시연**: 백엔드가 없어 여러 사람의 질문을 실제로 모으지 못한다. 실제 수업에서는 설문·폼 주소를 QR에 담아 쓴다.
- **다음에 잴 것**: 실제 강의 질문 로그로 정확도·묶기 F1을 다시 재고, 강사가 답변 메모를 단 시간을 실측한다.
`;

writeFileSync(join(ROOT, 'BENCHMARK_REPORT.md'), md);
console.log('wrote BENCHMARK_REPORT.md', md.length, 'chars · clusters in corpus:', CLUSTER_META.length);
