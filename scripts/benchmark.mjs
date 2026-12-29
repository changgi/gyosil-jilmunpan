#!/usr/bin/env node
// 교실 질문판 — 실측 벤치마크
// 합성 질문 200개(44묶음·8갈래)에서 단순 규칙 Baseline 과 앱(키워드 가중치 분류 + 문자 유사도 묶기)을 채점하고,
// 분석 지연(REPEAT회 반복)과 before(90분) → after(3분) 시간 모델을 낸다.
//
//   node scripts/benchmark.mjs [--verbose] [--gate] [--no-write]

import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUESTIONS, CLUSTER_META, CATEGORIES } from '../data/questions.js';
import { classify, THRESHOLD, VERSION } from '../engine/classify.js';
import { analyze, evaluateClassification, evaluateClustering } from '../engine/analyze.js';
import { naiveClassify, naiveCluster, manualMinutes, appMinutes, MANUAL_SECONDS_PER_QUESTION, APP_REVIEW_SECONDS_PER_CLUSTER } from '../engine/baseline.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
export const REPEAT = 30;

function round(x, d = 3) { const k = 10 ** d; return Math.round(x * k) / k; }

function stats(values) {
  const xs = values.slice().sort((a, b) => a - b);
  const n = xs.length;
  const mean = xs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(xs.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, n - 1));
  const p = (q) => xs[Math.min(n - 1, Math.max(0, Math.ceil(q * n) - 1))];
  return { n, mean: round(mean), sd: round(sd), min: round(xs[0]), median: round(p(0.5)), p95: round(p(0.95)), max: round(xs[n - 1]) };
}

/** 묶음 순도 — 묶음마다 가장 많은 정답 묶음(cluster)의 비율 */
function clusterPurity(clusters, questions) {
  let pure = 0;
  for (const c of clusters) {
    const count = {};
    for (const m of c.members) {
      const q = questions.find((x) => x.text === m.text);
      if (q) count[q.cluster] = (count[q.cluster] || 0) + 1;
    }
    pure += Math.max(...Object.values(count));
  }
  return pure / questions.length;
}

function top10Info(ranked, questions) {
  return ranked.slice(0, 10).map((c) => {
    const count = {};
    for (const m of c.members) {
      const q = questions.find((x) => x.text === m.text);
      if (q) count[q.cluster] = (count[q.cluster] || 0) + 1;
    }
    const top = Object.entries(count).sort((a, b) => b[1] - a[1])[0];
    return { rank: c.rank, size: c.size, category: c.category, rep: c.rep, truthCluster: top[0], purity: round(top[1] / c.size) };
  });
}

export function runBenchmark({ verbose = false } = {}) {
  const texts = QUESTIONS.map((q) => q.text);

  // ── agent (앱 로직) ──
  const analysis = analyze(texts);
  const agentPred = texts.map((t) => classify(t).category);
  const agentCls = evaluateClassification(QUESTIONS, agentPred);
  const agentClu = evaluateClustering(QUESTIONS, analysis.clusters);
  agentClu.purity = round(clusterPurity(analysis.clusters, QUESTIONS));

  // ── baseline (단순 규칙) ──
  const basePred = texts.map((t) => naiveClassify(t));
  const baseCls = evaluateClassification(QUESTIONS, basePred);
  const baseGroups = naiveCluster(texts).map((g, i) => ({ id: 'B' + String(i + 1).padStart(3, '0'), members: g.members }));
  const baseClu = evaluateClustering(QUESTIONS, baseGroups);

  // ── 지연 — analyze() 를 REPEAT 회 반복 ──
  const coldFirstMs = analysis.latencyMs;
  const perRun = [];
  for (let r = 0; r < REPEAT; r++) perRun.push(analyze(texts).latencyMs);
  const timing = stats(perRun);

  // ── 기준(threshold) 민감도 ──
  const thresholdSweep = [0.2, 0.25, 0.3, 0.35, 0.4, 0.45].map((thr) => {
    const a = analyze(texts, { threshold: thr });
    const e = evaluateClustering(QUESTIONS, a.clusters);
    return { threshold: thr, clusters: a.clusterCount, precision: e.precision, recall: e.recall, f1: e.f1 };
  });

  // ── 시간 모델 ──
  const model = {
    manualSecondsPerQuestion: MANUAL_SECONDS_PER_QUESTION,
    appReviewSecondsPerCluster: APP_REVIEW_SECONDS_PER_CLUSTER,
    manualMinutes: round(manualMinutes(QUESTIONS.length), 1),
    appMinutes: round(appMinutes(10, timing.median), 1),
  };
  model.speedup = round(model.manualMinutes / model.appMinutes, 1);

  const top10 = top10Info(analysis.ranked, QUESTIONS);
  const top10Purity = round(top10.reduce((a, t) => a + t.size * t.purity, 0) / analysis.top10Size);

  const checks = [
    ['질문 200개', QUESTIONS.length === 200],
    ['정답 묶음 44개 · 갈래 8개', CLUSTER_META.length === 44 && CATEGORIES.length === 8],
    ['앱 분류 정확도 ≥ 0.95', agentCls.accuracy >= 0.95],
    ['단순 규칙 정확도보다 +0.25 이상', agentCls.accuracy >= baseCls.accuracy + 0.25],
    ['앱 묶기 쌍별 F1 ≥ 0.65', agentClu.f1 >= 0.65],
    ['단순 규칙 묶기(완전 일치)보다 높음', agentClu.f1 > baseClu.f1],
    ['상위 10개 합계 ≥ 질문의 25%', analysis.top10Share >= 0.25],
    ['상위 10개 순도 ≥ 0.80', top10Purity >= 0.80],
    ['분석 지연 중앙 < 200ms', timing.median < 200],
    ['시간 모델 90분 → 3분', model.manualMinutes === 90 && model.appMinutes <= 3.5 && model.speedup >= 25],
  ];

  const report = {
    generatedAt: new Date().toISOString(),
    repeat: REPEAT,
    version: VERSION,
    threshold: THRESHOLD,
    corpus: {
      total: QUESTIONS.length,
      clusters: CLUSTER_META.length,
      categories: CATEGORIES.length,
      byCategory: Object.fromEntries(CATEGORIES.map((c) => [c.id, QUESTIONS.filter((q) => q.category === c.id).length])),
      avgClusterSize: round(QUESTIONS.length / CLUSTER_META.length, 2),
    },
    systems: {
      baseline: { classification: baseCls, clustering: baseClu },
      agent: { classification: agentCls, clustering: agentClu },
    },
    top10,
    top10Purity,
    thresholdSweep,
    timing: { coldFirstMs: round(coldFirstMs), repeat: REPEAT, ...timing, perRun: perRun.map((x) => round(x)) },
    timeModel: model,
    gateChecks: checks.map(([name, pass]) => ({ name, pass: Boolean(pass) })),
    gate: checks.every(([, pass]) => pass),
    note: '합성 질문 200개(가상 특강 시나리오)로 잰 내부 시나리오 실측입니다. 실사용자 질문 수가 아니며, 시간 모델(질문당 27초/묶음당 18초)은 가정입니다.',
  };

  if (verbose) {
    console.log(`accuracy — agent ${agentCls.accuracy} · baseline ${baseCls.accuracy}`);
    console.log(`clustering — agent ${JSON.stringify(agentClu)}`);
    console.log(`clustering — baseline ${JSON.stringify(baseClu)}`);
    console.log(`clusters ${analysis.clusterCount} · dupClusters ${analysis.duplicateClusters} · dupQuestions ${analysis.duplicateQuestions} · top10Share ${round(analysis.top10Share)} · top10Purity ${top10Purity}`);
    console.log('threshold sweep', JSON.stringify(thresholdSweep));
    console.log('timing', JSON.stringify(timing), 'cold', round(coldFirstMs));
    console.log('timeModel', JSON.stringify(model));
    if (verbose) console.log('errors', JSON.stringify(agentCls.errors));
    console.log('top10', top10.map((t) => `${t.rank}.${t.size} ${t.category} [${t.rep}] purity ${t.purity}`).join('\n'));
  }
  return report;
}

if (process.argv[1] && process.argv[1].endsWith('benchmark.mjs')) {
  const verbose = process.argv.includes('--verbose');
  const gate = process.argv.includes('--gate');
  const noWrite = process.argv.includes('--no-write');
  const report = runBenchmark({ verbose });
  if (!noWrite) {
    mkdirSync(join(ROOT, 'reports'), { recursive: true });
    writeFileSync(join(ROOT, 'reports', 'benchmark.json'), JSON.stringify(report, null, 2) + '\n');
    writeFileSync(join(ROOT, 'reports', 'benchmark.js'), 'export const BENCHMARK = ' + JSON.stringify(report, null, 2) + ';\n');
  }
  console.log(`\nbenchmark repeat ${REPEAT}${noWrite ? ' (--no-write: reports/ 그대로)' : ' — wrote reports/benchmark.json'}`);
  if (gate) {
    for (const c of report.gateChecks) console.log(`${c.pass ? 'PASS' : 'FAIL'}  ${c.name}`);
    console.log(report.gate ? 'PASS' : 'FAIL');
    process.exit(report.gate ? 0 : 1);
  }
}
