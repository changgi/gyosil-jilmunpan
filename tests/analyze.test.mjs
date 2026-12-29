// 교실 질문판 — 단위 시험 (node:test, 외부 의존성 0)
import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, CLUSTER_META, CATEGORIES, SAMPLE_TEXT, CORPUS_STATS } from '../data/questions.js';
import { classify, similarity, tokensOf, contentOf, normalize, THRESHOLD, VERSION, LEXICON, CATEGORY_IDS } from '../engine/classify.js';
import { analyze, splitQuestions, evaluateClassification, evaluateClustering, categoryLabel } from '../engine/analyze.js';
import { naiveClassify, naiveCluster, manualMinutes, appMinutes, MANUAL_SECONDS_PER_QUESTION, APP_REVIEW_SECONDS_PER_CLUSTER } from '../engine/baseline.js';

const texts = QUESTIONS.map((q) => q.text);

test('질문은 200개이고 문장이 모두 다르다', () => {
  assert.equal(QUESTIONS.length, 200);
  assert.equal(new Set(texts).size, 200);
});

test('정답 묶음은 44개 · 갈래는 8개', () => {
  assert.equal(CLUSTER_META.length, 44);
  assert.equal(CATEGORIES.length, 8);
  assert.equal(new Set(QUESTIONS.map((q) => q.cluster)).size, 44);
});

test('갈래별 질문 수 합이 200이다', () => {
  const sum = Object.values(CORPUS_STATS.byCategory).reduce((a, b) => a + b, 0);
  assert.equal(sum, 200);
  assert.equal(CORPUS_STATS.total, 200);
});

test('모든 질문에 갈래·묶음 라벨이 있다', () => {
  const cats = new Set(CATEGORIES.map((c) => c.id));
  for (const q of QUESTIONS) {
    assert.ok(cats.has(q.category), q.id);
    assert.ok(q.cluster && q.cluster.length > 2, q.id);
  }
});

test('SAMPLE_TEXT 는 200줄이다', () => {
  assert.equal(SAMPLE_TEXT.split('\n').length, 200);
});

test('splitQuestions: 빈 줄을 버리고 번호·글머리표를 뗀다', () => {
  const out = splitQuestions('1. 다음 강의는 언제인가요?\n\n- 주차는 어디에 하나요?\n  2) 과제 마감이 언제인가요?  \n');
  assert.deepEqual(out, ['다음 강의는 언제인가요?', '주차는 어디에 하나요?', '과제 마감이 언제인가요?']);
  assert.deepEqual(splitQuestions('   \n\n'), []);
  assert.deepEqual(splitQuestions(null), []);
});

test('normalize: 소문자·기호 제거', () => {
  assert.equal(normalize('Q&A는 몇 시부터인가요?'), 'q a는 몇 시부터인가요');
  assert.equal(normalize('  RAG가 뭔가요?  '), 'rag가 뭔가요');
});

test('classify: 대표 질문 8갈래', () => {
  const cases = [
    ['휴식 시간 언제인가요?', 'sched'],
    ['과제 마감일이 언제까지죠?', 'assess'],
    ['RAG가 뭔가요?', 'concept'],
    ['우리 기관에 어떻게 적용하나요?', 'case'],
    ['강의 자료 파일 공유해 주세요.', 'material'],
    ['관련 자격증이 있나요?', 'career'],
    ['와이파이 비밀번호가 뭔가요?', 'admin'],
    ['유익한 강의 감사합니다.', 'etc'],
  ];
  for (const [text, cat] of cases) assert.equal(classify(text).category, cat, text);
});

test('classify: 키워드가 없으면 기타(etc) 로 떨어진다', () => {
  const c = classify('음... 그냥 궁금해서요');
  assert.equal(c.category, 'etc');
  assert.equal(c.fallback, true);
  assert.equal(c.score, 0);
});

test('classify: 맞은 키워드를 함께 돌려준다', () => {
  const c = classify('과제 마감이 언제인가요?');
  assert.ok(c.keywords.includes('과제'));
  assert.ok(c.keywords.includes('마감'));
  assert.ok(c.confidence > 0.5);
});

test('분류 사전: 8갈래 모두 키워드가 있다', () => {
  for (const cat of CATEGORY_IDS) assert.ok(LEXICON[cat].length >= 10, cat);
});

test('코퍼스 200개 분류 정확도 ≥ 0.95', () => {
  const preds = texts.map((t) => classify(t).category);
  const ev = evaluateClassification(QUESTIONS, preds);
  assert.ok(ev.accuracy >= 0.95, String(ev.accuracy));
  assert.equal(ev.total, 200);
  assert.ok(ev.errors.length <= 10);
});

test('tokensOf: 질문 상투어를 뺀다', () => {
  const t = tokensOf('다음 강의는 언제인가요?');
  assert.ok(t.includes('다음'));
  assert.ok(t.includes('강의'));
  assert.ok(!t.includes('언제인가요'));
  assert.ok(!contentOf('RAG가 뭔가요?').includes('뭔가요'));
});

test('similarity: 같은 문장은 1, 다른 주제는 낮다', () => {
  assert.equal(similarity('다음 강의는 언제인가요?', '다음 강의는 언제인가요?'), 1);
  const same = similarity('다음 강의는 언제인가요?', '다음 강의 일정 알려주세요.');
  const diff = similarity('다음 강의는 언제인가요?', '와이파이 비밀번호가 뭔가요?');
  assert.ok(same > 0.5, String(same));
  assert.ok(diff < 0.2, String(diff));
  assert.equal(similarity('', '아무거나'), 0);
});

test('clusterQuestions: 비슷한 질문은 묶고 다른 질문은 나눈다', () => {
  const a = analyze(['다음 강의는 언제인가요?', '다음 강의 일정 알려주세요.', '휴식 시간 언제인가요?', '휴식 시간 몇 시부터인가요?']);
  assert.equal(a.total, 4);
  assert.equal(a.clusterCount, 2);
  assert.equal(a.top10.length, 2);
  assert.ok(a.clusters.every((c) => c.size === 2));
});

test('analyze: 상위 10개는 크기 내림차순이고 순위가 1부터 이어진다', () => {
  const a = analyze(texts);
  assert.equal(a.top10.length, 10);
  a.top10.forEach((c, i) => assert.equal(c.rank, i + 1));
  for (let i = 1; i < a.top10.length; i++) assert.ok(a.top10[i - 1].size >= a.top10[i].size);
  assert.equal(a.top10.reduce((s, c) => s + c.size, 0), a.top10Size);
});

test('analyze: 코퍼스 200개 — 묶음 78 · 묶인 질문 165 · 상위 10개 32%', () => {
  const a = analyze(texts);
  assert.equal(a.total, 200);
  assert.equal(a.clusterCount, 78);
  assert.equal(a.duplicateQuestions, 165);
  assert.equal(a.top10Size, 64);
  assert.ok(Math.abs(a.top10Share - 0.32) < 1e-9);
  assert.ok(a.latencyMs >= 0);
});

test('analyze: 유형별 합이 전체와 같다', () => {
  const a = analyze(texts);
  const sum = Object.values(a.byCategory).reduce((x, y) => x + y, 0);
  assert.equal(sum, 200);
  assert.equal(Object.keys(a.byCategory).length, 8);
});

test('analyze: 빈 입력은 빈 결과', () => {
  const a = analyze([]);
  assert.equal(a.total, 0);
  assert.equal(a.clusterCount, 0);
  assert.equal(a.top10.length, 0);
  assert.equal(a.top10Share, 0);
});

test('analyze: 기준(threshold)을 올리면 묶음이 늘어난다', () => {
  const low = analyze(texts, { threshold: 0.2 }).clusterCount;
  const mid = analyze(texts, { threshold: 0.25 }).clusterCount;
  const high = analyze(texts, { threshold: 0.4 }).clusterCount;
  assert.ok(low < mid && mid < high, `${low} ${mid} ${high}`);
});

test('analyze: 묶음 순도(purity)와 대표 질문', () => {
  const a = analyze(['다음 강의는 언제인가요?', '다음 강의 일정 알려주세요.']);
  const c = a.clusters[0];
  assert.equal(c.size, 2);
  assert.equal(c.category, 'sched');
  assert.equal(c.rep, a.clusters[0].members.map((m) => m.text).sort((x, y) => x.length - y.length)[0]);
});

test('evaluateClassification: 완벽한 예측은 정확도 1', () => {
  const ev = evaluateClassification(QUESTIONS, QUESTIONS.map((q) => q.category));
  assert.equal(ev.accuracy, 1);
  assert.equal(ev.errors.length, 0);
});

test('evaluateClustering: 정답 묶음 그대로면 F1 1', () => {
  const groups = {};
  for (const q of QUESTIONS) (groups[q.cluster] = groups[q.cluster] || []).push(q.text);
  const clusters = Object.entries(groups).map(([id, arr]) => ({ id, members: arr.map((t) => ({ text: t })) }));
  const ev = evaluateClustering(QUESTIONS, clusters);
  assert.equal(ev.f1, 1);
  assert.equal(ev.precision, 1);
  assert.equal(ev.recall, 1);
});

test('evaluateClustering: 전부 따로면 F1 0', () => {
  const clusters = QUESTIONS.map((q, i) => ({ id: 'S' + i, members: [{ text: q.text }] }));
  const ev = evaluateClustering(QUESTIONS, clusters);
  assert.equal(ev.f1, 0);
});

test('앱 묶기 F1 ≥ 0.65 · 단순 규칙(0)보다 높다', () => {
  const a = analyze(texts);
  const ev = evaluateClustering(QUESTIONS, a.clusters);
  assert.ok(ev.f1 >= 0.65, String(ev.f1));
  const base = naiveCluster(texts).map((g, i) => ({ id: 'B' + i, members: g.members }));
  const bev = evaluateClustering(QUESTIONS, base);
  assert.equal(base.length, 200);
  assert.ok(ev.f1 > bev.f1);
});

test('단순 규칙 분류: 첫 키워드 하나만 본다', () => {
  assert.equal(naiveClassify('과제 마감이 언제인가요?'), 'assess');
  assert.equal(naiveClassify('주차는 어디에 하나요?'), 'admin');
  assert.equal(naiveClassify('음 그냥요'), 'etc');
  const preds = texts.map((t) => naiveClassify(t));
  const ev = evaluateClassification(QUESTIONS, preds);
  assert.ok(ev.accuracy < 0.75, String(ev.accuracy));
});

test('단순 규칙 묶기: 글자가 똑같을 때만 묶는다', () => {
  const g = naiveCluster(['다음 강의는 언제인가요?', '다음 강의 일정 알려주세요.', '다음 강의는 언제인가요?']);
  assert.equal(g.length, 2);
  assert.equal(g[0].members.length, 2);
});

test('시간 모델: 수작업 90분 → 앱 3분, 30배', () => {
  assert.equal(MANUAL_SECONDS_PER_QUESTION, 27);
  assert.equal(APP_REVIEW_SECONDS_PER_CLUSTER, 18);
  assert.equal(manualMinutes(200), 90);
  assert.equal(appMinutes(10), 3);
  assert.equal(manualMinutes(200) / appMinutes(10), 30);
});

test('기준과 버전 상수', () => {
  assert.equal(THRESHOLD, 0.25);
  assert.equal(VERSION, '1.0.0');
  assert.equal(categoryLabel('concept'), '개념·이론');
  assert.equal(categoryLabel('nope'), 'nope');
});
