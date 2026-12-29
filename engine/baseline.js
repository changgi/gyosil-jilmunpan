// before(단순 규칙 · 수작업) 기준선 — 앱 로직과 같은 코퍼스에서 비교한다.
// 단순 규칙: 첫 번째로 걸리는 키워드 하나만 보고 갈래를 정한다. 가중치도 문맥도 없다.
// 묶기: 문장이 글자까지 완전히 같을 때만 같은 질문으로 본다. 비슷한 말은 못 묶는다.
import { normalize } from './classify.js';

export const NAIVE_RULES = [
  ['과제', 'assess'], ['시험', 'assess'], ['일정', 'sched'], ['다음', 'sched'],
  ['링크', 'material'], ['자료', 'material'], ['자격증', 'career'], ['취업', 'career'],
  ['주차', 'admin'], ['와이파이', 'admin'], ['비용', 'case'], ['사례', 'case'], ['감사', 'etc'],
];

export function naiveClassify(text) {
  const t = normalize(text);
  for (const [kw, cat] of NAIVE_RULES) if (t.includes(kw)) return cat;
  return 'etc';
}

export function naiveCluster(texts) {
  const groups = [];
  const index = new Map();
  for (const text of texts) {
    const key = normalize(text);
    if (index.has(key)) groups[index.get(key)].members.push({ text });
    else { index.set(key, groups.length); groups.push({ members: [{ text }] }); }
  }
  return groups;
}

// 시간 모델 (가정) — 실측 시간은 benchmark.mjs 가 잰다.
// 수작업: 질문 하나 읽고 → 직접 갈래 붙이고 → 비슷한 질문 찾고 → 답변 준비: 27초 × 200 = 90분
// 앱: 분석(실측 ms) + 상위 10개 묶음 검토 18초 × 10 = 3분
export const MANUAL_SECONDS_PER_QUESTION = 27;
export const APP_REVIEW_SECONDS_PER_CLUSTER = 18;

export function manualMinutes(n) {
  return (n * MANUAL_SECONDS_PER_QUESTION) / 60;
}

export function appMinutes(topCount, latencyMs = 0) {
  return (topCount * APP_REVIEW_SECONDS_PER_CLUSTER) / 60 + latencyMs / 60000;
}
