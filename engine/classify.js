// 교실 질문판 — 질문 분류(키워드 가중치)와 문자 유사도 엔진 (브라우저·서버·시험 공용, 외부 호출 0)
// 질문의 text 만 본다. 정답 라벨(category·cluster)은 읽지 않는다.

export const VERSION = '1.0.0';
export const THRESHOLD = 0.25;

export const CATEGORY_IDS = ['sched', 'assess', 'concept', 'case', 'material', 'career', 'admin', 'etc'];

// 키워드 사전 — [키워드(소문자), 가중치]. 부분 문자열로 센다.
export const LEXICON = {
  sched: [
    ['다음 강의', 5], ['다음 차시', 5], ['다음 주', 4], ['다음 시간', 4], ['차시', 1],
    ['휴식', 5], ['쉬는 시간', 5], ['몇 시까지', 4], ['끝나는 시간', 5], ['종료', 4], ['몇 시에 끝', 4],
    ['녹화', 5], ['녹강', 5], ['다시보기', 5], ['질의응답', 5], ['q a', 5], ['qna', 5], ['질문 시간', 6], ['질문 받는', 6], ['영상 다시', 5], ['올려주시', 4],
    ['휴강', 6], ['공휴일', 5], ['미뤄지', 4], ['시작하나', 3],
  ],
  assess: [
    ['과제', 5], ['리포트', 5], ['마감', 5], ['기한', 4], ['분량', 5], ['파일 형식', 5], ['제출', 4],
    ['배점', 6], ['채점', 6], ['평가 기준', 6], ['출석', 4], ['비중', 3], ['상대평가', 5],
    ['시험', 6], ['기말', 5], ['중간고사', 5], ['출제', 5], ['범위', 2], ['오픈북', 5], ['객관식', 5], ['주관식', 5],
    ['몇 점 만점', 4], ['점수', 4], ['lms', 4], ['워드', 3], ['파일 이름', 3], ['이메일로', 5], ['파일 형식', 5],
  ],
  concept: [
    ['rag', 8], ['검색 증강', 8], ['언어모델', 8], ['llm', 6], ['slm', 6], ['소형 언어', 8],
    ['파라미터', 6], ['모델 크기', 5], ['할루시네이션', 8], ['환각', 8], ['거짓말', 4],
    ['프롬프트', 6], ['시스템 프롬프트', 6], ['토큰', 8], ['컨텍스트', 6], ['api', 6],
    ['임베딩', 8], ['벡터', 6], ['유사도', 5], ['개념', 4],
  ],
  case: [
    ['기관', 5], ['부서', 5], ['조직', 4], ['도입', 5], ['적용', 4], ['사례', 4], ['자동화', 4], ['업무', 4],
    ['실패', 6], ['비용', 5], ['예산', 4], ['무료로 시작', 4], ['개인정보', 6], ['주민번호', 6],
    ['사내 문서', 5], ['외부 ai', 5], ['보안 검토', 5], ['보안', 4], ['소규모 팀', 5], ['1인 기업', 5],
    ['전담', 4], ['개발자', 4], ['방금', 4], ['아까', 4], ['앞에서 말한', 4],
    ['다시 보여', 3], ['다시 띄워', 3],
  ],
  material: [
    ['강의 자료', 6], ['자료 파일', 6], ['ppt', 6], ['슬라이드', 6], ['다운로드', 4], ['교안', 6], ['배부', 4],
    ['링크', 3], ['사이트 주소', 4], ['데모', 4], ['실습 링크', 5], ['채팅', 3], ['도서', 5], ['논문', 5],
    ['읽을 자료', 5], ['입문서', 5], ['참고 문헌', 5], ['템플릿', 7], ['예제 파일', 5], ['실습 코드', 5],
    ['무료 한도', 5], ['유료 플랜', 5], ['학생 계정', 5], ['도구', 3], ['자료', 2],
  ],
  career: [
    ['자격증', 8], ['자격', 4], ['취업', 6], ['직무', 6], ['직업', 5], ['채용', 6], ['공부', 5], ['배울', 4],
    ['선수 지식', 5], ['파이썬', 5], ['대학원', 6], ['진학', 5], ['논문 주제', 6], ['연구', 5], ['석사', 5],
    ['포트폴리오', 8], ['프로젝트 예시', 5], ['결과물', 4], ['배워야', 4],
  ],
  admin: [
    ['와이파이', 8], ['인터넷', 6], ['연결이 안', 5], ['끊겨', 5], ['주차', 8], ['점심', 4], ['식사', 5],
    ['커피', 5], ['화장실', 8], ['시설', 5], ['문의처', 5], ['강의실', 5], ['온도', 5], ['엘리베이터', 6],
    ['수료증', 8], ['이수증', 8], ['수료 기준', 6], ['출석 확인서', 8], ['확인서', 4],
  ],
  etc: [
    ['감사', 6], ['도움이 됐', 5], ['시간 가는 줄', 5], ['마이크', 8], ['목소리', 5], ['소리가', 4],
    ['안 들려', 5], ['글씨', 5], ['안 보여', 5], ['연락', 5], ['연락처', 5], ['이메일', 4],
    ['여쭤', 5], ['질문을 따로', 5], ['오타', 8], ['잘못된 것 같', 5], ['오류', 5], ['열리지 않', 5], ['유익한', 5],
  ],
};

// 질문 상투어(토큰 단위)와 한 글자 조사 — 유사도 계산에서 뺀다.
const STOPWORDS = new Set([
  '알려주세요', '설명해', '주세요', '주실', '있나요', '되나요', '하나요', '인가요', '인가', '있나', '있으면',
  '어떻게', '어떤', '어디서', '어디에', '어디', '무엇부터', '무엇', '뭔가요', '뭔지', '뭐가', '뭐였죠', '뭐였나요', '뭘', '몇',
  '언제인가요', '언제까지', '언제', '까지', '부터', '것', '같아요', '하나', '해야', '하면', '할', '한', '되나', '없어도',
  '없어요', '있어요', '좀', '다시', '오늘', '우리', '나중에', '개인적으로', '꼭', '너무', '죠', '요', '수', '때', '그', '그냥',
  '네요', '나요', '세요', '습니까', '까요', '은', '는', '이', '가', '을', '를', '의', '에', '에서', '도', '로', '으로', '와', '과', '만',
]);
const PARTICLES = ['은', '는', '이', '가', '을', '를', '의', '에', '에서', '도', '로', '으로', '와', '과', '만', '까', '서', '죠'];

/** 소문자·공백 정리 (한글·영문·숫자만 남긴다) */
export function normalize(text) {
  return String(text == null ? '' : text).toLowerCase()
    .replace(/[^0-9a-z가-힣\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

/** 유사도용 — 질문 상투어를 뺀 내용 토큰 (끝 조사 한 번 떼기) */
export function tokensOf(text) {
  const out = [];
  for (const tok of normalize(text).split(' ')) {
    if (!tok || STOPWORDS.has(tok)) continue;
    let t = tok;
    for (const p of PARTICLES) {
      if (t.length > p.length + 1 && t.endsWith(p)) { t = t.slice(0, -p.length); break; }
    }
    if (t && !STOPWORDS.has(t)) out.push(t);
  }
  return out;
}

/** 유사도용 — 상투어를 떼고 공백을 없앤 문자열 */
export function contentOf(text) {
  return tokensOf(text).join('');
}

export function bigrams(compact) {
  const set = new Set();
  for (let i = 0; i < compact.length - 1; i++) set.add(compact.slice(i, i + 2));
  return set;
}

/** 문자 2-gram Dice 계수 (0~1) */
export function similarity(a, b) {
  const ca = contentOf(a);
  const cb = contentOf(b);
  if (!ca || !cb) return 0;
  if (ca === cb) return 1;
  if (ca.length < 2 || cb.length < 2) return 0;
  const A = bigrams(ca);
  const B = bigrams(cb);
  let inter = 0;
  for (const g of A) if (B.has(g)) inter += 1;
  return (2 * inter) / (A.size + B.size);
}

/** 키워드 가중치 점수 — 갈래별 점수와 맞은 키워드 */
export function scoreText(text) {
  const t = normalize(text);
  const scores = {};
  const hits = {};
  for (const cat of CATEGORY_IDS) {
    let s = 0;
    const h = [];
    for (const [kw, w] of LEXICON[cat]) {
      if (t.includes(kw)) { s += w; h.push(kw); }
    }
    scores[cat] = s;
    hits[cat] = h;
  }
  return { scores, hits };
}

/** 질문 하나를 8개 갈래 중 하나로 분류한다 (동점이면 CATEGORY_IDS 순서). */
export function classify(text) {
  const { scores, hits } = scoreText(text);
  let best = 'etc';
  let bestScore = -1;
  let second = 0;
  for (const cat of CATEGORY_IDS) {
    const s = scores[cat];
    if (s > bestScore) { second = Math.max(bestScore, 0); bestScore = s; best = cat; }
    else if (s > second) second = s;
  }
  if (bestScore <= 0) {
    return { category: 'etc', score: 0, keywords: [], confidence: 0, runnerUp: null, fallback: true };
  }
  return {
    category: best, score: bestScore, keywords: hits[best],
    confidence: second <= 0 ? 1 : bestScore / (bestScore + second),
    runnerUp: second > 0 ? { score: second } : null, fallback: false,
  };
}
