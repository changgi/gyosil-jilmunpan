#!/usr/bin/env node
// 교실 질문판 — 합성 질문 코퍼스 생성기
// 90분 특강(주제: 공공기관의 생성형 AI 활용) 뒤에 쌓이는 질문 200개를 손으로 쓴 44개 묶음 × 4~6개 표현으로 만든다.
// 결과: data/questions.js (QUESTIONS · CATEGORIES · CLUSTERS · SAMPLE_TEXT)
// 실행: node scripts/build_corpus.mjs

import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export const CATEGORIES = [
  { id: 'sched', label: '일정·진행', hint: '다음 차시·휴식·종료·녹화·휴강' },
  { id: 'assess', label: '과제·평가', hint: '마감·분량·배점·시험 범위·제출처' },
  { id: 'concept', label: '개념·이론', hint: 'RAG·LLM·환각·프롬프트·토큰·API' },
  { id: 'case', label: '사례·적용', hint: '우리 기관 적용·실패·비용·보안·소규모 팀' },
  { id: 'material', label: '자료·도구', hint: '슬라이드·링크·도서·템플릿·무료 한도' },
  { id: 'career', label: '진로·자격', hint: '자격증·취업·공부·대학원·포트폴리오' },
  { id: 'admin', label: '운영·시설', hint: '와이파이·주차·식사·화장실·수료증' },
  { id: 'etc', label: '기타·인사', hint: '감사 인사·음향·연락·오타' },
];

export const CLUSTER_DEFS = [
  // ── 일정·진행 (27) ──
  { id: 'next_session', cat: 'sched', label: '다음 강의 일정', items: [
    '다음 강의는 언제인가요?', '다음 강의 일정 알려주세요.', '다음 강의 날짜가 어떻게 되나요?',
    '다음 강의는 몇 시에 시작하나요?', '다음 강의 날짜와 시간 다시 알려주세요.',
  ] },
  { id: 'break_time', cat: 'sched', label: '휴식 시간', items: [
    '중간 휴식 시간이 몇 분인가요?', '휴식 시간 언제인가요?', '휴식 시간은 얼마나 주시나요?', '휴식 시간 몇 시부터인가요?',
  ] },
  { id: 'end_time', cat: 'sched', label: '오늘 종료 시간', items: [
    '오늘 수업 몇 시까지 하나요?', '오늘 수업 끝나는 시간 알려주세요.', '오늘 수업은 몇 시에 끝나나요?', '오늘 수업 종료 시간이 언제인가요?',
  ] },
  { id: 'recording', cat: 'sched', label: '녹화본·다시보기', items: [
    '강의 녹화본 다시 볼 수 있나요?', '강의 녹화 어디서 보나요?', '강의 녹화 영상 다시 올려주시나요?',
    '강의 녹화 자료 공유 가능한가요?', '강의 녹화 다시보기 링크 있나요?', '강의 녹화본은 언제 올라오나요?',
  ] },
  { id: 'qna_time', cat: 'sched', label: '질문·Q&A 시간', items: [
    '질문 시간은 언제 있나요?', '질문 시간은 몇 시부터인가요?', '질문 시간이 따로 있나요?', '질문 시간과 질의응답 시간이 언제인가요?',
  ] },
  { id: 'holiday', cat: 'sched', label: '휴강·공휴일', items: [
    '다음 주 강의는 휴강인가요?', '휴강 일정 공지 있나요?', '공휴일 수업도 휴강인가요?', '다음 주 차시도 휴강인가요?',
  ] },

  // ── 과제·평가 (32) ──
  { id: 'hw_deadline', cat: 'assess', label: '과제 마감', items: [
    '과제 마감이 언제인가요?', '과제 마감일이 언제까지죠?', '과제 마감 언제까지 내야 하나요?',
    '과제 마감 기한이 어떻게 되나요?', '실습 과제 마감일 알려주세요.', '과제 마감이 다음 주인가요?',
  ] },
  { id: 'hw_format', cat: 'assess', label: '과제 분량·형식', items: [
    '과제는 몇 장 정도 써야 하나요?', '과제 분량이 어떻게 되나요?', '과제 제출 파일 형식은 뭔가요?',
    '과제는 워드 파일로 내면 되나요?', '과제 파일 이름 규칙이 있나요?',
  ] },
  { id: 'grading', cat: 'assess', label: '평가·배점 기준', items: [
    '평가 기준이 어떻게 되나요?', '평가 점수 배점 알려주세요.', '평가 채점 기준표 있나요?',
    '출석 평가 비중이 몇 퍼센트인가요?', '평가는 상대평가인가요?', '과제 평가는 몇 점 만점인가요?',
  ] },
  { id: 'exam_scope', cat: 'assess', label: '시험 범위', items: [
    '기말 시험 범위가 어디까지인가요?', '시험 범위에 뭐가 나오나요?', '중간고사 시험 범위 알려주세요.',
    '시험 범위는 몇 장부터 몇 장까지인가요?', '기말고사 시험 범위 다시 알려주세요.', '시험 범위에 실습 내용도 포함되나요?',
  ] },
  { id: 'exam_type', cat: 'assess', label: '시험 방식', items: [
    '시험은 오픈북인가요?', '시험은 객관식인가요 주관식인가요?', '시험 시간은 몇 분인가요?', '시험은 온라인으로 보나요?',
  ] },
  { id: 'hw_channel', cat: 'assess', label: '과제 제출처', items: [
    '과제 제출은 어디로 하나요?', '과제 제출은 이메일로 하면 되나요?', '과제 제출 링크 알려주세요.',
    '과제 제출 사이트 주소가 뭔가요?', '과제 제출은 LMS에 올리면 되나요?',
  ] },

  // ── 개념·이론 (34) ──
  { id: 'rag', cat: 'concept', label: 'RAG(검색 증강 생성)', items: [
    'RAG가 뭔가요?', 'RAG 검색 증강 생성이 뭔지 쉽게 설명해 주세요.', 'RAG 개념 다시 설명해 주세요.',
    'RAG랑 일반 챗봇은 뭐가 다른가요?', 'RAG는 왜 쓰나요?', 'RAG에서 검색은 어떻게 하나요?',
  ] },
  { id: 'llm_slm', cat: 'concept', label: 'LLM과 소형 언어모델', items: [
    'LLM과 sLM 차이가 뭔가요?', 'sLM 소형 언어모델이 뭔가요?', 'LLM이 뭐길래 그렇게 비싼가요?',
    'sLM은 언제 쓰면 좋나요?', 'LLM 파라미터 수가 뭘 뜻하나요?', 'LLM 모델 크기가 크면 뭐가 좋아지나요?',
  ] },
  { id: 'hallucination', cat: 'concept', label: '할루시네이션(환각)', items: [
    '할루시네이션이 뭔가요?', '할루시네이션 환각 현상은 왜 생기나요?', '할루시네이션은 어떻게 줄이나요?', '할루시네이션을 어떻게 알아채나요?',
  ] },
  { id: 'prompt', cat: 'concept', label: '프롬프트', items: [
    '프롬프트 엔지니어링이 뭔가요?', '프롬프트를 잘 쓰는 팁 있나요?', '프롬프트 예시 다시 보여주세요.',
    '시스템 프롬프트가 뭔가요?', '프롬프트에 역할을 주면 왜 좋나요?', '프롬프트 길이는 얼마나 해야 하나요?',
  ] },
  { id: 'token', cat: 'concept', label: '토큰·컨텍스트', items: [
    '토큰이 뭔가요?', '토큰과 글자 수는 뭐가 다른가요?', '토큰 수가 많으면 비용이 어떻게 되나요?', '토큰 컨텍스트 윈도우가 뭔가요?',
  ] },
  { id: 'api', cat: 'concept', label: 'API', items: [
    'API가 뭔가요?', 'API를 비유로 설명해 주세요.', 'API 키는 어디서 발급받나요?', 'API 호출이 뭔지 모르겠어요.',
  ] },
  { id: 'embedding', cat: 'concept', label: '임베딩·벡터 검색', items: [
    '임베딩이 뭔가요?', '임베딩 벡터 유사도가 뭔가요?', '임베딩과 검색은 어떻게 이어지나요?', '임베딩 벡터 DB는 뭔가요?',
  ] },

  // ── 사례·적용 (28) ──
  { id: 'org_apply', cat: 'case', label: '우리 기관 적용', items: [
    '우리 기관에 어떻게 적용하나요?', '공공기관 적용 사례가 있나요?', '우리 기관 부서 업무에도 쓸 수 있나요?',
    '우리 기관에 도입하려면 어디부터 하나요?', '도입하려면 무엇부터 준비하나요?', '업무 자동화에 어떻게 적용하나요?',
  ] },
  { id: 'failure', cat: 'case', label: '실패 사례', items: [
    '도입 실패 사례도 있나요?', '도입이 실패하면 어떻게 되나요?', '실패하는 경우가 어디서 많이 생기나요?', '실패를 줄이려면 뭘 조심해야 하나요?',
  ] },
  { id: 'cost', cat: 'case', label: '비용·예산', items: [
    '비용은 얼마나 드나요?', '도입 비용이 어느 정도인가요?', '월 비용 예산이 얼마나 필요한가요?', '무료로 시작하면 비용이 얼마인가요?',
  ] },
  { id: 'privacy', cat: 'case', label: '개인정보·보안', items: [
    '개인정보가 들어가면 안전한가요?', '개인정보를 외부 AI에 올려도 되나요?', '개인정보가 있는 사내 문서를 올려도 되나요?',
    '개인정보는 어떻게 가려야 하나요?', '개인정보 보안 검토는 어떻게 하나요?', '개인정보 주민번호가 들어간 문서는 어떻게 하나요?',
  ] },
  { id: 'small_team', cat: 'case', label: '소규모 팀 도입', items: [
    '소규모 팀도 쓸 수 있나요?', '소규모 1인 기업에도 쓸모가 있나요?', '소규모 팀에 전담 인력이 꼭 필요한가요?', '소규모 팀은 개발자가 없어도 도입할 수 있나요?',
  ] },
  { id: 'example_again', cat: 'case', label: '방금 사례 다시', items: [
    '방금 사례 다시 보여주세요.', '방금 그 사례의 수치가 뭐였나요?', '방금 보여주신 화면 다시 띄워 주세요.', '방금 말한 사례 이름이 뭐였죠?',
  ] },

  // ── 자료·도구 (21) ──
  { id: 'slides', cat: 'material', label: '강의 자료·슬라이드', items: [
    '강의 자료 파일 공유해 주세요.', '강의 자료 PPT 어디서 받나요?', '강의 자료 슬라이드 다운로드 링크 알려주세요.',
    '강의 자료 교안 파일 언제 올라오나요?', '강의 자료 언제 배부되나요?',
  ] },
  { id: 'links', cat: 'material', label: '링크·데모 주소', items: [
    '오늘 언급한 링크 다시 알려주세요.', '실습 사이트 주소 링크 공유해 주세요.', '실습 링크 채팅에 올려주세요.', '데모 링크 주소가 뭐였죠?',
  ] },
  { id: 'reading', cat: 'material', label: '추천 도서·논문', items: [
    '추천 도서나 논문 있나요?', '더 읽을 자료 추천해 주세요.', '입문서 추천해 주세요.', '참고 문헌 목록 있나요?',
  ] },
  { id: 'template', cat: 'material', label: '실습 템플릿·예제', items: [
    '실습 템플릿 있나요?', '프롬프트 템플릿 파일 주실 수 있나요?', '예제 파일 템플릿 다운로드 받을 수 있나요?', '실습 코드 템플릿 공유해 주세요.',
  ] },
  { id: 'license', cat: 'material', label: '무료 한도·요금제', items: [
    '무료로 쓸 수 있는 도구인가요?', '무료 말고 유료 플랜으로 봐야 하나요?', '무료 학생 계정도 혜택이 있나요?', '무료 한도가 얼마나 되나요?',
  ] },

  // ── 진로·자격 (22) ──
  { id: 'cert', cat: 'career', label: '자격증', items: [
    '관련 자격증이 있나요?', '어떤 자격증을 따야 하나요?', 'AI 자격증 추천해 주세요.',
    '국가 자격증이 있나요?', '자격증 시험은 어디서 치르나요?',
  ] },
  { id: 'job', cat: 'career', label: '취업·직무', items: [
    '이걸 배우면 취업에 도움이 되나요?', '관련 취업 직무가 있나요?', '어떤 직업에 취업할 수 있나요?',
    '취업 채용에서 뭘 보나요?', '공공기관 취업에도 도움이 되나요?',
  ] },
  { id: 'study', cat: 'career', label: '다음에 공부할 것', items: [
    '뭘 공부해야 하나요?', '다음에 뭘 공부할까요?', '공부할 선수 지식이 필요한가요?', '파이썬을 꼭 공부해야 하나요?',
  ] },
  { id: 'grad', cat: 'career', label: '대학원·연구', items: [
    '대학원 진학에 어떻게 도움이 되나요?', '대학원 논문 주제로 쓸 수 있나요?', '대학원 연구에는 어떻게 쓰나요?', '대학원 석사 과정에서 뭘 더 배우나요?',
  ] },
  { id: 'portfolio', cat: 'career', label: '포트폴리오', items: [
    '포트폴리오는 어떻게 만드나요?', '포트폴리오 프로젝트 예시 있나요?', '포트폴리오에 뭘 넣어야 하나요?', '포트폴리오 결과물을 어떻게 보여주나요?',
  ] },

  // ── 운영·시설 (20) ──
  { id: 'wifi', cat: 'admin', label: '와이파이·인터넷', items: [
    '와이파이 비밀번호가 뭔가요?', '와이파이 인터넷이 연결이 안 돼요.', '와이파이 이름이 뭔가요?', '와이파이 인터넷이 자꾸 끊겨요.',
  ] },
  { id: 'parking', cat: 'admin', label: '주차', items: [
    '주차는 어디에 하나요?', '주차권 나눠주시나요?', '주차비 무료인가요?', '주차장 입구가 어디죠?',
  ] },
  { id: 'food', cat: 'admin', label: '식사·커피', items: [
    '점심 식사는 어떻게 되나요?', '점심 식사 제공되나요?', '점심 커피는 어디 있나요?', '점심 시간은 몇 분인가요?',
  ] },
  { id: 'facility', cat: 'admin', label: '강의실 시설', items: [
    '강의실 화장실 어디에 있나요?', '강의실 시설 문의처 알려주세요.', '강의실 온도 좀 조절해 주세요.', '강의실 엘리베이터 어디에 있나요?',
  ] },
  { id: 'completion', cat: 'admin', label: '수료증·이수증', items: [
    '수료증은 어떻게 받나요?', '수료 이수증 발급되나요?', '수료 기준이 뭔가요?', '수료 출석 확인서 받을 수 있나요?',
  ] },

  // ── 기타·인사 (16) ──
  { id: 'thanks', cat: 'etc', label: '감사 인사', items: [
    '유익한 강의 감사합니다.', '설명이 너무 좋아요, 감사합니다.', '오늘 강의 정말 도움이 됐어요. 감사합니다.', '시간 가는 줄 몰랐습니다. 감사해요.',
  ] },
  { id: 'mic', cat: 'etc', label: '음향·화면', items: [
    '마이크 소리가 작아요.', '마이크 소리가 잘 안 들려요.', '영상 소리가 안 들려요.', '화면 글씨가 작아서 안 보여요.',
  ] },
  { id: 'contact', cat: 'etc', label: '연락·후속 질문', items: [
    '나중에 질문이 있으면 어떻게 연락하나요?', '연락처 이메일 알려주세요.', '나중에 연락할 질문을 따로 남길 수 있나요?', '개인적으로 연락해서 여쭤봐도 될까요?',
  ] },
  { id: 'typo', cat: 'etc', label: '오타·오류 신고', items: [
    '자료에 오타가 있는 것 같아요.', '슬라이드 숫자에 오류가 있는 것 같아요.', '예시 코드에 오류가 있어요.', '링크에 오류가 있어 열리지 않아요.',
  ] },
];

export function buildCorpus() {
  const questions = [];
  let n = 0;
  for (const c of CLUSTER_DEFS) {
    for (const text of c.items) {
      n += 1;
      questions.push({ id: 'q' + String(n).padStart(3, '0'), text, category: c.cat, cluster: c.id });
    }
  }
  return questions;
}

const questions = buildCorpus();
const byCat = {};
const byCluster = {};
for (const q of questions) {
  byCat[q.category] = (byCat[q.category] || 0) + 1;
  byCluster[q.cluster] = (byCluster[q.cluster] || 0) + 1;
}
if (questions.length !== 200) throw new Error(`문항 수가 200이 아님: ${questions.length}`);
if (CLUSTER_DEFS.length !== 44) throw new Error(`묶음 수가 44가 아님: ${CLUSTER_DEFS.length}`);
if (new Set(questions.map((q) => q.text)).size !== 200) throw new Error('중복 문장이 있음');

const out = `// 교실 질문판 — 합성 질문 200개 (scripts/build_corpus.mjs 로 생성, 직접 고치지 않는다)
// 가상의 90분 특강(공공기관의 생성형 AI 활용) 뒤에 쌓인 질문 시나리오. 실사용자 질문이 아니다.
// category · cluster 는 채점용 정답 라벨이다. 앱의 분류·묶기는 text 만 보고 계산한다.

export const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};

export const QUESTIONS = ${JSON.stringify(questions, null, 2)};

export const CLUSTER_META = ${JSON.stringify(CLUSTER_DEFS.map((c) => ({ id: c.id, category: c.cat, label: c.label, size: c.items.length })), null, 2)};

export const SAMPLE_TEXT = QUESTIONS.map((q) => q.text).join('\\n');

export const CORPUS_STATS = ${JSON.stringify({ total: questions.length, clusters: CLUSTER_DEFS.length, categories: CATEGORIES.length, byCategory: byCat, byCluster }, null, 2)};
`;

writeFileSync(join(ROOT, 'data', 'questions.js'), out);
console.log(`wrote data/questions.js — ${questions.length} questions · ${CLUSTER_DEFS.length} clusters · ${Object.keys(byCat).length} categories`);
console.log(JSON.stringify(byCat));
