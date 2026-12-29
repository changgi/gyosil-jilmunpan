// 교실 질문판 — 질문 묶기 · 우선순위 · 채점 (브라우저·서버·시험 공용, 외부 호출 0)
import { classify, similarity, THRESHOLD, VERSION, CATEGORY_IDS } from './classify.js';
import { CATEGORIES } from '../data/questions.js';

export { VERSION, THRESHOLD };

export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

export function categoryLabel(id) {
  return CATEGORY_LABEL[id] || id;
}

/** 붙여넣은 글을 한 줄에 하나씩 질문으로 나눈다. 빈 줄은 버린다. */
export function splitQuestions(text) {
  return String(text == null ? '' : text)
    .split(/\r?\n/)
    .map((s) => s.replace(/^\s*(\d+[.)]\s*|[-*]\s*)/, '').trim())
    .filter((s) => s.length > 0);
}

/**
 * 문자 유사도(내용 토큰 2-gram Dice)로 비슷한 질문을 묶는다.
 * 각 질문을 기존 묶음들과 비교해 "평균 유사도"가 가장 높고 기준(threshold) 이상인 묶음에 붙인다. 없으면 새 묶음.
 */
export function clusterQuestions(texts, { threshold = THRESHOLD } = {}) {
  const groups = [];
  for (const text of texts) {
    let best = -1;
    let bestIdx = -1;
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      let s = 0;
      for (const m of g.members) s += similarity(text, m.text);
      const avg = s / g.members.length;
      if (avg > best) { best = avg; bestIdx = i; }
    }
    if (bestIdx >= 0 && best >= threshold) groups[bestIdx].members.push({ text });
    else groups.push({ members: [{ text }] });
  }
  return groups;
}

function majority(list) {
  const count = {};
  for (const item of list) count[item] = (count[item] || 0) + 1;
  let best = list[0];
  let n = -1;
  for (const cat of CATEGORY_IDS) {
    if ((count[cat] || 0) > n) { n = count[cat] || 0; best = cat; }
  }
  return { category: best, count: n };
}

/**
 * 질문 목록 전체 분석: 분류 → 묶기 → 크기순 우선순위 → 상위 10개.
 * 반환의 clusters[i].category 는 묶음 구성원의 다수결(앱이 스스로 정한 것)이다.
 */
export function analyze(texts, { threshold = THRESHOLD } = {}) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const list = texts.map((t) => String(t)).filter((t) => t.trim().length > 0);
  const groups = clusterQuestions(list, { threshold });

  const clusters = groups.map((g, order) => {
    const members = g.members.map((m) => {
      const c = classify(m.text);
      return { text: m.text, category: c.category, confidence: c.confidence, keywords: c.keywords };
    });
    const maj = majority(members.map((m) => m.category));
    // 대표 질문: 가장 짧은 질문 (동률이면 먼저 나온 것)
    let rep = members[0];
    for (const m of members) if (m.text.length < rep.text.length) rep = m;
    return {
      id: 'M' + String(order + 1).padStart(3, '0'),
      order,
      size: members.length,
      category: maj.category,
      purity: maj.count / members.length,
      rep: rep.text,
      members,
      avgConfidence: members.reduce((a, m) => a + m.confidence, 0) / members.length,
    };
  });

  // 우선순위: 묶음 크기 내림차순, 같으면 먼저 나온 묶음
  const ranked = clusters.slice().sort((a, b) => (b.size - a.size) || (a.order - b.order));
  ranked.forEach((c, i) => { c.rank = i + 1; });

  const byCategory = {};
  for (const cat of CATEGORY_IDS) byCategory[cat] = 0;
  for (const m of clusters.flatMap((c) => c.members)) byCategory[m.category] += 1;

  const dupQuestions = clusters.filter((c) => c.size >= 2).reduce((a, c) => a + c.size, 0);
  const top10 = ranked.slice(0, 10);
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    total: list.length,
    clusters,
    ranked,
    top10,
    clusterCount: clusters.length,
    duplicateClusters: clusters.filter((c) => c.size >= 2).length,
    duplicateQuestions: dupQuestions,
    singletons: clusters.filter((c) => c.size === 1).length,
    largest: ranked.length ? ranked[0].size : 0,
    top10Size: top10.reduce((a, c) => a + c.size, 0),
    top10Share: list.length ? top10.reduce((a, c) => a + c.size, 0) / list.length : 0,
    byCategory,
    threshold,
    latencyMs: Math.max(0, t1 - t0),
    version: VERSION,
  };
}

/** 분류 채점 — 정답 라벨(category)과 비교한다. */
export function evaluateClassification(questions, predictions) {
  const total = questions.length;
  let correct = 0;
  const errors = [];
  const per = {};
  for (const cat of CATEGORY_IDS) per[cat] = { tp: 0, fp: 0, fn: 0, support: 0 };
  questions.forEach((q, i) => {
    const pred = predictions[i];
    per[q.category].support += 1;
    if (pred === q.category) { correct += 1; per[q.category].tp += 1; }
    else {
      per[pred].fp += 1;
      per[q.category].fn += 1;
      errors.push({ id: q.id, text: q.text, truth: q.category, predicted: pred });
    }
  });
  const perCategory = {};
  for (const cat of CATEGORY_IDS) {
    const { tp, fp, fn, support } = per[cat];
    const precision = tp + fp ? tp / (tp + fp) : (support ? 0 : 1);
    const recall = tp + fn ? tp / (tp + fn) : 1;
    const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
    perCategory[cat] = { support, tp, fp, fn, precision: round(precision), recall: round(recall), f1: round(f1) };
  }
  return { total, correct, accuracy: round(correct / total), errors, perCategory };
}

/** 묶기 채점 — 쌍(pair) 단위 정밀도·재현율·F1 + 순도(purity) */
export function evaluateClustering(questions, clusters) {
  const clusterOf = new Map();
  clusters.forEach((c) => c.members.forEach((m) => clusterOf.set(m.text, c.id)));
  const predIds = questions.map((q) => clusterOf.get(q.text));
  let tp = 0, fp = 0, fn = 0;
  for (let i = 0; i < questions.length; i++) {
    for (let j = i + 1; j < questions.length; j++) {
      const sameTruth = questions[i].cluster === questions[j].cluster;
      const samePred = predIds[i] === predIds[j];
      if (sameTruth && samePred) tp += 1;
      else if (!sameTruth && samePred) fp += 1;
      else if (sameTruth && !samePred) fn += 1;
    }
  }
  const precision = tp + fp ? tp / (tp + fp) : 0;
  const recall = tp + fn ? tp / (tp + fn) : 0;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  // 순도: 묶음마다 가장 많은 정답 묶음의 비율(질문 가중 평균)
  let pure = 0;
  for (const c of clusters) {
    const count = {};
    for (const m of c.members) {
      const q = questions.find((x) => x.text === m.text);
      if (q) count[q.cluster] = (count[q.cluster] || 0) + 1;
    }
    pure += Math.max(...Object.values(count));
  }
  return {
    tp, fp, fn,
    precision: round(precision), recall: round(recall), f1: round(f1),
    clusters: clusters.length,
    purity: round(pure / questions.length),
  };
}

function round(x) {
  return Math.round(x * 1000) / 1000;
}
