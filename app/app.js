// 교실 질문판 — 화면 (정적, 외부 호출 없음)
import { CATEGORIES, SAMPLE_TEXT } from '../data/questions.js';
import { analyze, splitQuestions, categoryLabel } from '../engine/analyze.js';
import { THRESHOLD } from '../engine/classify.js';
import { BENCHMARK } from '../reports/benchmark.js';

const LS_MEMO = 'gyosil-memos-v1';
const LS_ASK = 'gyosil-ask-v1';

const $ = (id) => document.getElementById(id);
const state = { analysis: null, memos: {}, ask: [] };

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function saveJson(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

function pct(x) { return Math.round(x * 100) + '%'; }

// ── 머리 통계 ──
function renderStats() {
  const b = BENCHMARK;
  const m = b.timeModel;
  const cells = [
    { v: `${b.corpus.total}개`, k: '질문 (합성 시나리오)' },
    { v: `${b.systems.agent.classification.accuracy.toFixed(3)}`, k: '유형 분류 정확도', accent: true },
    { v: `${b.systems.agent.clustering.f1.toFixed(2)}`, k: '중복 묶기 쌍별 F1', accent: true },
    { v: `${m.manualMinutes}분 → ${m.appMinutes}분`, k: '질문 정리 시간', accent: true },
  ];
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('hero-stats').innerHTML = cells.map((x) => `<div class="cell"><div class="v${x.accent ? ' accent' : ''}">${esc(x.v)}</div><div class="k">${esc(x.k)}</div></div>`).join('');
}

// ── 질문판 ──
function renderResult(res) {
  const catsUsed = Object.values(res.byCategory).filter((n) => n > 0).length;
  const dupPct = res.total ? Math.round((res.duplicateQuestions / res.total) * 100) : 0;
  const topPct = Math.round(res.top10Share * 100);
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('result-summary').innerHTML = `질문 <b>${res.total}개</b> → <b>${res.clusterCount}개 묶음</b> · 유형 ${catsUsed}개 · 비슷한 질문으로 묶인 질문 ${res.duplicateQuestions}개(${dupPct}%) · 상위 10개가 ${topPct}% 차지 · 분석 ${res.latencyMs.toFixed(1)}ms`;
}

function renderCats(res) {
  const max = Math.max(1, ...Object.values(res.byCategory));
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('category-bars').innerHTML = CATEGORIES.map((c, i) => {
    const n = res.byCategory[c.id] || 0;
    return `<div class="bar-row"><span>${esc(c.label)}</span><div class="bar-track"><div class="bar-fill${i % 2 ? ' b2' : ''}" style="width: ${Math.round((n / max) * 100)}%"></div></div><span class="bv">${n}개</span></div>`;
  }).join('');
}

function memoKeyOf(rep) { return rep; }

function renderTop10(res) {
  const top = res.top10;
  $('top10-note').textContent = `질문 ${res.total}개 중 상위 10개 묶음이 ${res.top10Size}개(${Math.round(res.top10Share * 100)}%)를 덮습니다 · 유사도 기준 ${res.threshold} (내용 토큰 2-gram Dice)`;
  if (!top.length) {
    /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('top10-list').innerHTML = '<p class="empty">분석할 질문이 없습니다. 위 질문판에 질문을 붙여넣고 "질문 분석"을 눌러 주세요.</p>';
    return;
  }
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('top10-list').innerHTML = top.map((c, i) => {
    const key = memoKeyOf(c.rep);
    const memo = state.memos[key] || '';
    const hint = CATEGORIES.find((x) => x.id === c.category);
    const others = c.members.slice(1).map((m) => `<li>${esc(m.text)}</li>`).join('');
    return `<article class="qcard" data-cluster="${esc(c.id)}" data-rank="${c.rank}">
      <div class="qcard-head">
        <span class="rank">${c.rank}</span>
        <span class="size">${c.size}건</span>
        <span class="chip c-${esc(c.category)}">${esc(categoryLabel(c.category))}</span>
        <span class="note">${c.members.length > 1 ? `비슷한 질문 ${c.members.length - 1}개` : '겹치는 질문 없음'}</span>
      </div>
      <h3 class="rep">${esc(c.rep)}</h3>
      ${others ? `<details><summary>같이 묶인 질문 ${c.members.length - 1}개 보기</summary><ul>${others}</ul></details>` : ''}
      <label class="memo-label" for="memo-${i}">강사용 답변 메모 (이 브라우저에 자동 저장)</label>
      <textarea class="memo" id="memo-${i}" data-memo-key="${esc(key)}" rows="2" placeholder="답변 메모를 적어 두세요">${esc(memo)}</textarea>
      <p class="memo-hint">답변 방향 예: ${esc(hint ? hint.hint : '')}</p>
    </article>`;
  }).join('');

  document.querySelectorAll('[data-memo-key]').forEach((el) => {
    el.addEventListener('input', () => {
      const key = el.getAttribute('data-memo-key');
      state.memos[key] = el.value;
      saveJson(LS_MEMO, state.memos);
      const n = Object.values(state.memos).filter((v) => v && v.trim()).length;
      $('memo-status').textContent = `저장됨 — 메모 ${n}개`;
    });
  });
}

function runAnalysis() {
  const text = $('questions-input').value;
  const lines = splitQuestions(text);
  $('line-count').textContent = `${lines.length}줄`;
  if (!lines.length) {
    /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('result-summary').innerHTML = '질문이 없습니다. 한 줄에 하나씩 붙여넣고 "질문 분석"을 눌러 주세요.';
    /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('category-bars').innerHTML = '';
    state.analysis = null;
    renderTop10({ total: 0, top10: [], top10Size: 0, top10Share: 0, threshold: THRESHOLD });
    return;
  }
  const res = analyze(lines);
  state.analysis = res;
  renderResult(res);
  renderCats(res);
  renderTop10(res);
}

// ── 답변 메모 모아 보기 ──
function exportMemos() {
  const res = state.analysis;
  if (!res) return;
  const lines = res.top10.map((c) => {
    const memo = (state.memos[c.rep] || '').trim();
    return `[${c.rank}] (${c.size}건 · ${categoryLabel(c.category)}) ${c.rep}\n    메모: ${memo || '(아직 없음)'}`;
  });
  $('memo-out').textContent = lines.join('\n\n');
  $('memo-out-panel').hidden = false;
}

// ── 질문 받기 · QR ──
function drawQr(text) {
  const canvas = $('qr-canvas');
  if (!canvas || typeof window.qrcode !== 'function') return false;
  let qr;
  try {
    qr = window.qrcode(0, 'M');
    qr.addData(text);
    qr.make();
  } catch { return false; }
  const count = qr.getModuleCount();
  const margin = 4;
  const size = 320;
  const cell = Math.max(1, Math.floor((size - margin * 2) / count));
  const drawn = cell * count + margin * 2;
  canvas.width = drawn;
  canvas.height = drawn;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, drawn, drawn);
  ctx.fillStyle = '#14201c';
  for (let row = 0; row < count; row++) {
    for (let col = 0; col < count; col++) {
      if (qr.isDark(row, col)) ctx.fillRect(margin + col * cell, margin + row * cell, cell, cell);
    }
  }
  return true;
}

function applyQr() {
  const url = $('qr-url').value.trim();
  const ok = drawQr(url);
  $('qr-link').setAttribute('href', url);
  $('qr-url-text').textContent = ok ? `QR에 담은 주소: ${url}` : `QR을 그리지 못했습니다. 주소를 확인해 주세요: ${url}`;
}

function defaultQrUrl() {
  const base = location.protocol === 'http:' || location.protocol === 'https:'
    ? location.href.split('#')[0]
    : 'https://changgi.github.io/gyosil-jilmunpan/';
  return base + '#ask';
}

function renderAsk() {
  $('ask-note').textContent = `저장된 질문 ${state.ask.length}개 — 시연용 목록이며 강사 화면으로 자동 전송되지 않습니다.`;
  if (!state.ask.length) {
    /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('ask-list').innerHTML = '';
    return;
  }
  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('ask-list').innerHTML = state.ask.map((it, i) => `<li><span>${it.name ? `<span class="who">${esc(it.name)}</span>` : ''}${esc(it.text)}</span><button class="btn ghost small" type="button" data-ask-del="${i}" aria-label="질문 ${i + 1} 삭제">삭제</button></li>`).join('');
  document.querySelectorAll('[data-ask-del]').forEach((b) => b.addEventListener('click', () => {
    state.ask.splice(Number(b.getAttribute('data-ask-del')), 1);
    saveJson(LS_ASK, state.ask);
    renderAsk();
  }));
}

// ── 실측 ──
function renderBench() {
  const b = BENCHMARK;
  const base = b.systems.baseline;
  const ag = b.systems.agent;
  const m = b.timeModel;
  $('bench-note').textContent = `합성 질문 ${b.corpus.total}개(${b.corpus.clusters}묶음 · ${b.corpus.categories}갈래) · 분석 ${b.repeat}회 반복 · 내부 시나리오 실측, 실사용자 수 아님 · 생성 ${b.generatedAt.slice(0, 10)}`;

  const catRows = CATEGORIES.map((c) => {
    const p = ag.classification.perCategory[c.id];
    return `<tr><td>${esc(c.label)}</td><td class="num">${p.support}</td><td class="num">${p.precision.toFixed(3)}</td><td class="num">${p.recall.toFixed(3)}</td><td class="num">${p.f1.toFixed(3)}</td></tr>`;
  }).join('');

  const sweepRows = b.thresholdSweep.map((s) => `<tr${s.threshold === b.threshold ? ' class="best"' : ''}><td class="num">${s.threshold.toFixed(2)}</td><td class="num">${s.clusters}</td><td class="num">${s.precision.toFixed(3)}</td><td class="num">${s.recall.toFixed(3)}</td><td class="num">${s.f1.toFixed(3)}</td></tr>`).join('');

  const topRows = b.top10.map((t) => `<tr><td class="num">${t.rank}</td><td class="num">${t.size}</td><td>${esc(categoryLabel(t.category))}</td><td class="wrap">${esc(t.rep)}</td><td class="num">${t.purity.toFixed(2)}</td></tr>`).join('');

  const gateRows = b.gateChecks.map((g) => `<li>${g.pass ? '통과' : '미통과'} — ${esc(g.name)}</li>`).join('');

  /* nextsast:ignore KR-GOV-KISA-1-04-XSS-001 — 정적 번들 데이터(data/questions.js·reports)·esc() 처리 값과 localStorage 값만 innerHTML 템플릿에 넣음 — 사용자 입력은 esc() 처리 */ $('bench-root').innerHTML = `
    <div class="panel">
      <h3 class="h-sm mb-12">before → after (같은 질문 ${b.corpus.total}개)</h3>
      <div class="table-wrap">
        <table id="bench-table">
          <thead><tr><th>방식</th><th class="num">분류 정확도</th><th class="num">묶기 쌍별 F1</th><th class="num">묶음 수</th><th class="num">걸린 시간</th></tr></thead>
          <tbody>
            <tr><td>before — 단순 규칙 · 손 정리</td><td class="num">${base.classification.accuracy.toFixed(3)}</td><td class="num">${base.clustering.f1.toFixed(3)}</td><td class="num">${base.clustering.clusters}</td><td class="num">${m.manualMinutes}분</td></tr>
            <tr class="best"><td>after — 이 페이지</td><td class="num">${ag.classification.accuracy.toFixed(3)}</td><td class="num">${ag.clustering.f1.toFixed(3)}</td><td class="num">${ag.clustering.clusters}</td><td class="num">${m.appMinutes}분</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hint" style="margin-top: 12px">${m.manualMinutes}분 → ${m.appMinutes}분 (${m.speedup}배). 수작업은 질문당 ${m.manualSecondsPerQuestion}초, 앱은 상위 10개 묶음 검토 ${m.appReviewSecondsPerCluster}초 가정 + 분석 ${b.timing.median.toFixed(3)}ms 실측. 단순 규칙은 첫 키워드 하나로 정하고 글자가 똑같을 때만 묶는다.</p>
    </div>

    <div class="panel">
      <h3 class="h-sm mb-12">유형별 분류 성적 (앱 · 질문 ${b.corpus.total}개)</h3>
      <div class="table-wrap">
        <table id="cat-table">
          <thead><tr><th>갈래</th><th class="num">질문</th><th class="num">정밀도</th><th class="num">재현율</th><th class="num">F1</th></tr></thead>
          <tbody>${catRows}</tbody>
        </table>
      </div>
      <p class="hint" style="margin-top: 12px">틀린 분류 ${ag.classification.errors.length}건: ${ag.classification.errors.map((e) => `"${esc(e.text)}" → ${esc(categoryLabel(e.predicted))} (정답 ${esc(categoryLabel(e.truth))})`).join(' / ') || '없음'}</p>
    </div>

    <div class="panel">
      <h3 class="h-sm mb-12">묶음 성적 — 앱 vs 단순 규칙</h3>
      <div class="table-wrap">
        <table id="cluster-table">
          <thead><tr><th>방식</th><th class="num">정밀도</th><th class="num">재현율</th><th class="num">F1</th><th class="num">묶음 수</th><th class="num">순도</th></tr></thead>
          <tbody>
            <tr><td>단순 규칙 (완전 일치)</td><td class="num">${base.clustering.precision.toFixed(3)}</td><td class="num">${base.clustering.recall.toFixed(3)}</td><td class="num">${base.clustering.f1.toFixed(3)}</td><td class="num">${base.clustering.clusters}</td><td class="num">${base.clustering.purity.toFixed(2)}</td></tr>
            <tr class="best"><td>앱 (내용 토큰 2-gram Dice, 기준 ${b.threshold})</td><td class="num">${ag.clustering.precision.toFixed(3)}</td><td class="num">${ag.clustering.recall.toFixed(3)}</td><td class="num">${ag.clustering.f1.toFixed(3)}</td><td class="num">${ag.clustering.clusters}</td><td class="num">${ag.clustering.purity.toFixed(2)}</td></tr>
          </tbody>
        </table>
      </div>
      <p class="hint" style="margin-top: 12px">정답 ${b.corpus.clusters}묶음 · 상위 10개가 질문 ${Math.round((b.top10.reduce((a, t) => a + t.size, 0) / b.corpus.total) * 100)}%를 덮음 · 상위 10개 순도 ${b.top10Purity.toFixed(2)} · 분석 ${b.repeat}회 반복 중앙 ${b.timing.median.toFixed(3)}ms · p95 ${b.timing.p95.toFixed(3)}ms · 첫 실행 ${b.timing.coldFirstMs.toFixed(3)}ms</p>
    </div>

    <div class="panel">
      <h3 class="h-sm mb-12">유사도 기준 민감도 (기준 ${b.threshold} 선택)</h3>
      <div class="table-wrap">
        <table id="sweep-table">
          <thead><tr><th class="num">기준</th><th class="num">묶음 수</th><th class="num">정밀도</th><th class="num">재현율</th><th class="num">F1</th></tr></thead>
          <tbody>${sweepRows}</tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <h3 class="h-sm mb-12">상위 10개 묶음 (정답 순도 포함)</h3>
      <div class="table-wrap">
        <table id="top10-table">
          <thead><tr><th class="num">순위</th><th class="num">질문</th><th>갈래</th><th>대표 질문</th><th class="num">순도</th></tr></thead>
          <tbody>${topRows}</tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <h3 class="h-sm mb-12">통과 기준 ${b.gateChecks.filter((g) => g.pass).length}/${b.gateChecks.length}</h3>
      <ul class="check-list" id="gate-list">${gateRows}</ul>
    </div>`;
}

// ── 시작 ──
function init() {
  state.memos = loadJson(LS_MEMO, {});
  state.ask = loadJson(LS_ASK, []);
  if (!Array.isArray(state.ask)) state.ask = [];

  renderStats();
  renderBench();

  $('questions-input').value = SAMPLE_TEXT;
  runAnalysis();

  $('analyze-btn').addEventListener('click', runAnalysis);
  $('sample-btn').addEventListener('click', () => { $('questions-input').value = SAMPLE_TEXT; runAnalysis(); });
  $('clear-btn').addEventListener('click', () => { $('questions-input').value = ''; runAnalysis(); });
  $('questions-input').addEventListener('input', () => { $('line-count').textContent = `${splitQuestions($('questions-input').value).length}줄`; });

  $('memo-export-btn').addEventListener('click', exportMemos);
  $('memo-close-btn').addEventListener('click', () => { $('memo-out-panel').hidden = true; });

  $('qr-url').value = defaultQrUrl();
  applyQr();
  $('qr-btn').addEventListener('click', applyQr);

  $('ask-add-btn').addEventListener('click', () => {
    const text = $('ask-text').value.trim();
    if (!text) { $('ask-note').textContent = '질문을 입력해 주세요.'; return; }
    state.ask.push({ name: $('ask-name').value.trim(), text });
    saveJson(LS_ASK, state.ask);
    $('ask-text').value = '';
    renderAsk();
  });
  $('ask-clear-btn').addEventListener('click', () => { state.ask = []; saveJson(LS_ASK, state.ask); renderAsk(); });
  $('ask-send-btn').addEventListener('click', () => {
    if (!state.ask.length) { $('ask-note').textContent = '보낼 질문이 없습니다.'; return; }
    const cur = $('questions-input').value.trim();
    const add = state.ask.map((it) => it.text).join('\n');
    $('questions-input').value = cur ? cur + '\n' + add : add;
    runAnalysis();
    $('board').scrollIntoView({ block: 'start', behavior: 'auto' });
  });
  renderAsk();

  window.__GJ_READY__ = {
    total: BENCHMARK.corpus.total,
    clusters: BENCHMARK.systems.agent.clustering.clusters,
    categories: BENCHMARK.corpus.categories,
    accuracy: BENCHMARK.systems.agent.classification.accuracy,
    f1: BENCHMARK.systems.agent.clustering.f1,
    gate: BENCHMARK.gate,
    memoCount: Object.values(state.memos).filter((v) => v && v.trim()).length,
    askCount: state.ask.length,
    qrReady: typeof window.qrcode === 'function',
  };
}

init();
