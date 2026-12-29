// 교실 질문판 — 합성 질문 200개 (scripts/build_corpus.mjs 로 생성, 직접 고치지 않는다)
// 가상의 90분 특강(공공기관의 생성형 AI 활용) 뒤에 쌓인 질문 시나리오. 실사용자 질문이 아니다.
// category · cluster 는 채점용 정답 라벨이다. 앱의 분류·묶기는 text 만 보고 계산한다.

export const CATEGORIES = [
  {
    "id": "sched",
    "label": "일정·진행",
    "hint": "다음 차시·휴식·종료·녹화·휴강"
  },
  {
    "id": "assess",
    "label": "과제·평가",
    "hint": "마감·분량·배점·시험 범위·제출처"
  },
  {
    "id": "concept",
    "label": "개념·이론",
    "hint": "RAG·LLM·환각·프롬프트·토큰·API"
  },
  {
    "id": "case",
    "label": "사례·적용",
    "hint": "우리 기관 적용·실패·비용·보안·소규모 팀"
  },
  {
    "id": "material",
    "label": "자료·도구",
    "hint": "슬라이드·링크·도서·템플릿·무료 한도"
  },
  {
    "id": "career",
    "label": "진로·자격",
    "hint": "자격증·취업·공부·대학원·포트폴리오"
  },
  {
    "id": "admin",
    "label": "운영·시설",
    "hint": "와이파이·주차·식사·화장실·수료증"
  },
  {
    "id": "etc",
    "label": "기타·인사",
    "hint": "감사 인사·음향·연락·오타"
  }
];

export const QUESTIONS = [
  {
    "id": "q001",
    "text": "다음 강의는 언제인가요?",
    "category": "sched",
    "cluster": "next_session"
  },
  {
    "id": "q002",
    "text": "다음 강의 일정 알려주세요.",
    "category": "sched",
    "cluster": "next_session"
  },
  {
    "id": "q003",
    "text": "다음 강의 날짜가 어떻게 되나요?",
    "category": "sched",
    "cluster": "next_session"
  },
  {
    "id": "q004",
    "text": "다음 강의는 몇 시에 시작하나요?",
    "category": "sched",
    "cluster": "next_session"
  },
  {
    "id": "q005",
    "text": "다음 강의 날짜와 시간 다시 알려주세요.",
    "category": "sched",
    "cluster": "next_session"
  },
  {
    "id": "q006",
    "text": "중간 휴식 시간이 몇 분인가요?",
    "category": "sched",
    "cluster": "break_time"
  },
  {
    "id": "q007",
    "text": "휴식 시간 언제인가요?",
    "category": "sched",
    "cluster": "break_time"
  },
  {
    "id": "q008",
    "text": "휴식 시간은 얼마나 주시나요?",
    "category": "sched",
    "cluster": "break_time"
  },
  {
    "id": "q009",
    "text": "휴식 시간 몇 시부터인가요?",
    "category": "sched",
    "cluster": "break_time"
  },
  {
    "id": "q010",
    "text": "오늘 수업 몇 시까지 하나요?",
    "category": "sched",
    "cluster": "end_time"
  },
  {
    "id": "q011",
    "text": "오늘 수업 끝나는 시간 알려주세요.",
    "category": "sched",
    "cluster": "end_time"
  },
  {
    "id": "q012",
    "text": "오늘 수업은 몇 시에 끝나나요?",
    "category": "sched",
    "cluster": "end_time"
  },
  {
    "id": "q013",
    "text": "오늘 수업 종료 시간이 언제인가요?",
    "category": "sched",
    "cluster": "end_time"
  },
  {
    "id": "q014",
    "text": "강의 녹화본 다시 볼 수 있나요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q015",
    "text": "강의 녹화 어디서 보나요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q016",
    "text": "강의 녹화 영상 다시 올려주시나요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q017",
    "text": "강의 녹화 자료 공유 가능한가요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q018",
    "text": "강의 녹화 다시보기 링크 있나요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q019",
    "text": "강의 녹화본은 언제 올라오나요?",
    "category": "sched",
    "cluster": "recording"
  },
  {
    "id": "q020",
    "text": "질문 시간은 언제 있나요?",
    "category": "sched",
    "cluster": "qna_time"
  },
  {
    "id": "q021",
    "text": "질문 시간은 몇 시부터인가요?",
    "category": "sched",
    "cluster": "qna_time"
  },
  {
    "id": "q022",
    "text": "질문 시간이 따로 있나요?",
    "category": "sched",
    "cluster": "qna_time"
  },
  {
    "id": "q023",
    "text": "질문 시간과 질의응답 시간이 언제인가요?",
    "category": "sched",
    "cluster": "qna_time"
  },
  {
    "id": "q024",
    "text": "다음 주 강의는 휴강인가요?",
    "category": "sched",
    "cluster": "holiday"
  },
  {
    "id": "q025",
    "text": "휴강 일정 공지 있나요?",
    "category": "sched",
    "cluster": "holiday"
  },
  {
    "id": "q026",
    "text": "공휴일 수업도 휴강인가요?",
    "category": "sched",
    "cluster": "holiday"
  },
  {
    "id": "q027",
    "text": "다음 주 차시도 휴강인가요?",
    "category": "sched",
    "cluster": "holiday"
  },
  {
    "id": "q028",
    "text": "과제 마감이 언제인가요?",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q029",
    "text": "과제 마감일이 언제까지죠?",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q030",
    "text": "과제 마감 언제까지 내야 하나요?",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q031",
    "text": "과제 마감 기한이 어떻게 되나요?",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q032",
    "text": "실습 과제 마감일 알려주세요.",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q033",
    "text": "과제 마감이 다음 주인가요?",
    "category": "assess",
    "cluster": "hw_deadline"
  },
  {
    "id": "q034",
    "text": "과제는 몇 장 정도 써야 하나요?",
    "category": "assess",
    "cluster": "hw_format"
  },
  {
    "id": "q035",
    "text": "과제 분량이 어떻게 되나요?",
    "category": "assess",
    "cluster": "hw_format"
  },
  {
    "id": "q036",
    "text": "과제 제출 파일 형식은 뭔가요?",
    "category": "assess",
    "cluster": "hw_format"
  },
  {
    "id": "q037",
    "text": "과제는 워드 파일로 내면 되나요?",
    "category": "assess",
    "cluster": "hw_format"
  },
  {
    "id": "q038",
    "text": "과제 파일 이름 규칙이 있나요?",
    "category": "assess",
    "cluster": "hw_format"
  },
  {
    "id": "q039",
    "text": "평가 기준이 어떻게 되나요?",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q040",
    "text": "평가 점수 배점 알려주세요.",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q041",
    "text": "평가 채점 기준표 있나요?",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q042",
    "text": "출석 평가 비중이 몇 퍼센트인가요?",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q043",
    "text": "평가는 상대평가인가요?",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q044",
    "text": "과제 평가는 몇 점 만점인가요?",
    "category": "assess",
    "cluster": "grading"
  },
  {
    "id": "q045",
    "text": "기말 시험 범위가 어디까지인가요?",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q046",
    "text": "시험 범위에 뭐가 나오나요?",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q047",
    "text": "중간고사 시험 범위 알려주세요.",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q048",
    "text": "시험 범위는 몇 장부터 몇 장까지인가요?",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q049",
    "text": "기말고사 시험 범위 다시 알려주세요.",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q050",
    "text": "시험 범위에 실습 내용도 포함되나요?",
    "category": "assess",
    "cluster": "exam_scope"
  },
  {
    "id": "q051",
    "text": "시험은 오픈북인가요?",
    "category": "assess",
    "cluster": "exam_type"
  },
  {
    "id": "q052",
    "text": "시험은 객관식인가요 주관식인가요?",
    "category": "assess",
    "cluster": "exam_type"
  },
  {
    "id": "q053",
    "text": "시험 시간은 몇 분인가요?",
    "category": "assess",
    "cluster": "exam_type"
  },
  {
    "id": "q054",
    "text": "시험은 온라인으로 보나요?",
    "category": "assess",
    "cluster": "exam_type"
  },
  {
    "id": "q055",
    "text": "과제 제출은 어디로 하나요?",
    "category": "assess",
    "cluster": "hw_channel"
  },
  {
    "id": "q056",
    "text": "과제 제출은 이메일로 하면 되나요?",
    "category": "assess",
    "cluster": "hw_channel"
  },
  {
    "id": "q057",
    "text": "과제 제출 링크 알려주세요.",
    "category": "assess",
    "cluster": "hw_channel"
  },
  {
    "id": "q058",
    "text": "과제 제출 사이트 주소가 뭔가요?",
    "category": "assess",
    "cluster": "hw_channel"
  },
  {
    "id": "q059",
    "text": "과제 제출은 LMS에 올리면 되나요?",
    "category": "assess",
    "cluster": "hw_channel"
  },
  {
    "id": "q060",
    "text": "RAG가 뭔가요?",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q061",
    "text": "RAG 검색 증강 생성이 뭔지 쉽게 설명해 주세요.",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q062",
    "text": "RAG 개념 다시 설명해 주세요.",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q063",
    "text": "RAG랑 일반 챗봇은 뭐가 다른가요?",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q064",
    "text": "RAG는 왜 쓰나요?",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q065",
    "text": "RAG에서 검색은 어떻게 하나요?",
    "category": "concept",
    "cluster": "rag"
  },
  {
    "id": "q066",
    "text": "LLM과 sLM 차이가 뭔가요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q067",
    "text": "sLM 소형 언어모델이 뭔가요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q068",
    "text": "LLM이 뭐길래 그렇게 비싼가요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q069",
    "text": "sLM은 언제 쓰면 좋나요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q070",
    "text": "LLM 파라미터 수가 뭘 뜻하나요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q071",
    "text": "LLM 모델 크기가 크면 뭐가 좋아지나요?",
    "category": "concept",
    "cluster": "llm_slm"
  },
  {
    "id": "q072",
    "text": "할루시네이션이 뭔가요?",
    "category": "concept",
    "cluster": "hallucination"
  },
  {
    "id": "q073",
    "text": "할루시네이션 환각 현상은 왜 생기나요?",
    "category": "concept",
    "cluster": "hallucination"
  },
  {
    "id": "q074",
    "text": "할루시네이션은 어떻게 줄이나요?",
    "category": "concept",
    "cluster": "hallucination"
  },
  {
    "id": "q075",
    "text": "할루시네이션을 어떻게 알아채나요?",
    "category": "concept",
    "cluster": "hallucination"
  },
  {
    "id": "q076",
    "text": "프롬프트 엔지니어링이 뭔가요?",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q077",
    "text": "프롬프트를 잘 쓰는 팁 있나요?",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q078",
    "text": "프롬프트 예시 다시 보여주세요.",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q079",
    "text": "시스템 프롬프트가 뭔가요?",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q080",
    "text": "프롬프트에 역할을 주면 왜 좋나요?",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q081",
    "text": "프롬프트 길이는 얼마나 해야 하나요?",
    "category": "concept",
    "cluster": "prompt"
  },
  {
    "id": "q082",
    "text": "토큰이 뭔가요?",
    "category": "concept",
    "cluster": "token"
  },
  {
    "id": "q083",
    "text": "토큰과 글자 수는 뭐가 다른가요?",
    "category": "concept",
    "cluster": "token"
  },
  {
    "id": "q084",
    "text": "토큰 수가 많으면 비용이 어떻게 되나요?",
    "category": "concept",
    "cluster": "token"
  },
  {
    "id": "q085",
    "text": "토큰 컨텍스트 윈도우가 뭔가요?",
    "category": "concept",
    "cluster": "token"
  },
  {
    "id": "q086",
    "text": "API가 뭔가요?",
    "category": "concept",
    "cluster": "api"
  },
  {
    "id": "q087",
    "text": "API를 비유로 설명해 주세요.",
    "category": "concept",
    "cluster": "api"
  },
  {
    "id": "q088",
    "text": "API 키는 어디서 발급받나요?",
    "category": "concept",
    "cluster": "api"
  },
  {
    "id": "q089",
    "text": "API 호출이 뭔지 모르겠어요.",
    "category": "concept",
    "cluster": "api"
  },
  {
    "id": "q090",
    "text": "임베딩이 뭔가요?",
    "category": "concept",
    "cluster": "embedding"
  },
  {
    "id": "q091",
    "text": "임베딩 벡터 유사도가 뭔가요?",
    "category": "concept",
    "cluster": "embedding"
  },
  {
    "id": "q092",
    "text": "임베딩과 검색은 어떻게 이어지나요?",
    "category": "concept",
    "cluster": "embedding"
  },
  {
    "id": "q093",
    "text": "임베딩 벡터 DB는 뭔가요?",
    "category": "concept",
    "cluster": "embedding"
  },
  {
    "id": "q094",
    "text": "우리 기관에 어떻게 적용하나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q095",
    "text": "공공기관 적용 사례가 있나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q096",
    "text": "우리 기관 부서 업무에도 쓸 수 있나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q097",
    "text": "우리 기관에 도입하려면 어디부터 하나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q098",
    "text": "도입하려면 무엇부터 준비하나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q099",
    "text": "업무 자동화에 어떻게 적용하나요?",
    "category": "case",
    "cluster": "org_apply"
  },
  {
    "id": "q100",
    "text": "도입 실패 사례도 있나요?",
    "category": "case",
    "cluster": "failure"
  },
  {
    "id": "q101",
    "text": "도입이 실패하면 어떻게 되나요?",
    "category": "case",
    "cluster": "failure"
  },
  {
    "id": "q102",
    "text": "실패하는 경우가 어디서 많이 생기나요?",
    "category": "case",
    "cluster": "failure"
  },
  {
    "id": "q103",
    "text": "실패를 줄이려면 뭘 조심해야 하나요?",
    "category": "case",
    "cluster": "failure"
  },
  {
    "id": "q104",
    "text": "비용은 얼마나 드나요?",
    "category": "case",
    "cluster": "cost"
  },
  {
    "id": "q105",
    "text": "도입 비용이 어느 정도인가요?",
    "category": "case",
    "cluster": "cost"
  },
  {
    "id": "q106",
    "text": "월 비용 예산이 얼마나 필요한가요?",
    "category": "case",
    "cluster": "cost"
  },
  {
    "id": "q107",
    "text": "무료로 시작하면 비용이 얼마인가요?",
    "category": "case",
    "cluster": "cost"
  },
  {
    "id": "q108",
    "text": "개인정보가 들어가면 안전한가요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q109",
    "text": "개인정보를 외부 AI에 올려도 되나요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q110",
    "text": "개인정보가 있는 사내 문서를 올려도 되나요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q111",
    "text": "개인정보는 어떻게 가려야 하나요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q112",
    "text": "개인정보 보안 검토는 어떻게 하나요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q113",
    "text": "개인정보 주민번호가 들어간 문서는 어떻게 하나요?",
    "category": "case",
    "cluster": "privacy"
  },
  {
    "id": "q114",
    "text": "소규모 팀도 쓸 수 있나요?",
    "category": "case",
    "cluster": "small_team"
  },
  {
    "id": "q115",
    "text": "소규모 1인 기업에도 쓸모가 있나요?",
    "category": "case",
    "cluster": "small_team"
  },
  {
    "id": "q116",
    "text": "소규모 팀에 전담 인력이 꼭 필요한가요?",
    "category": "case",
    "cluster": "small_team"
  },
  {
    "id": "q117",
    "text": "소규모 팀은 개발자가 없어도 도입할 수 있나요?",
    "category": "case",
    "cluster": "small_team"
  },
  {
    "id": "q118",
    "text": "방금 사례 다시 보여주세요.",
    "category": "case",
    "cluster": "example_again"
  },
  {
    "id": "q119",
    "text": "방금 그 사례의 수치가 뭐였나요?",
    "category": "case",
    "cluster": "example_again"
  },
  {
    "id": "q120",
    "text": "방금 보여주신 화면 다시 띄워 주세요.",
    "category": "case",
    "cluster": "example_again"
  },
  {
    "id": "q121",
    "text": "방금 말한 사례 이름이 뭐였죠?",
    "category": "case",
    "cluster": "example_again"
  },
  {
    "id": "q122",
    "text": "강의 자료 파일 공유해 주세요.",
    "category": "material",
    "cluster": "slides"
  },
  {
    "id": "q123",
    "text": "강의 자료 PPT 어디서 받나요?",
    "category": "material",
    "cluster": "slides"
  },
  {
    "id": "q124",
    "text": "강의 자료 슬라이드 다운로드 링크 알려주세요.",
    "category": "material",
    "cluster": "slides"
  },
  {
    "id": "q125",
    "text": "강의 자료 교안 파일 언제 올라오나요?",
    "category": "material",
    "cluster": "slides"
  },
  {
    "id": "q126",
    "text": "강의 자료 언제 배부되나요?",
    "category": "material",
    "cluster": "slides"
  },
  {
    "id": "q127",
    "text": "오늘 언급한 링크 다시 알려주세요.",
    "category": "material",
    "cluster": "links"
  },
  {
    "id": "q128",
    "text": "실습 사이트 주소 링크 공유해 주세요.",
    "category": "material",
    "cluster": "links"
  },
  {
    "id": "q129",
    "text": "실습 링크 채팅에 올려주세요.",
    "category": "material",
    "cluster": "links"
  },
  {
    "id": "q130",
    "text": "데모 링크 주소가 뭐였죠?",
    "category": "material",
    "cluster": "links"
  },
  {
    "id": "q131",
    "text": "추천 도서나 논문 있나요?",
    "category": "material",
    "cluster": "reading"
  },
  {
    "id": "q132",
    "text": "더 읽을 자료 추천해 주세요.",
    "category": "material",
    "cluster": "reading"
  },
  {
    "id": "q133",
    "text": "입문서 추천해 주세요.",
    "category": "material",
    "cluster": "reading"
  },
  {
    "id": "q134",
    "text": "참고 문헌 목록 있나요?",
    "category": "material",
    "cluster": "reading"
  },
  {
    "id": "q135",
    "text": "실습 템플릿 있나요?",
    "category": "material",
    "cluster": "template"
  },
  {
    "id": "q136",
    "text": "프롬프트 템플릿 파일 주실 수 있나요?",
    "category": "material",
    "cluster": "template"
  },
  {
    "id": "q137",
    "text": "예제 파일 템플릿 다운로드 받을 수 있나요?",
    "category": "material",
    "cluster": "template"
  },
  {
    "id": "q138",
    "text": "실습 코드 템플릿 공유해 주세요.",
    "category": "material",
    "cluster": "template"
  },
  {
    "id": "q139",
    "text": "무료로 쓸 수 있는 도구인가요?",
    "category": "material",
    "cluster": "license"
  },
  {
    "id": "q140",
    "text": "무료 말고 유료 플랜으로 봐야 하나요?",
    "category": "material",
    "cluster": "license"
  },
  {
    "id": "q141",
    "text": "무료 학생 계정도 혜택이 있나요?",
    "category": "material",
    "cluster": "license"
  },
  {
    "id": "q142",
    "text": "무료 한도가 얼마나 되나요?",
    "category": "material",
    "cluster": "license"
  },
  {
    "id": "q143",
    "text": "관련 자격증이 있나요?",
    "category": "career",
    "cluster": "cert"
  },
  {
    "id": "q144",
    "text": "어떤 자격증을 따야 하나요?",
    "category": "career",
    "cluster": "cert"
  },
  {
    "id": "q145",
    "text": "AI 자격증 추천해 주세요.",
    "category": "career",
    "cluster": "cert"
  },
  {
    "id": "q146",
    "text": "국가 자격증이 있나요?",
    "category": "career",
    "cluster": "cert"
  },
  {
    "id": "q147",
    "text": "자격증 시험은 어디서 치르나요?",
    "category": "career",
    "cluster": "cert"
  },
  {
    "id": "q148",
    "text": "이걸 배우면 취업에 도움이 되나요?",
    "category": "career",
    "cluster": "job"
  },
  {
    "id": "q149",
    "text": "관련 취업 직무가 있나요?",
    "category": "career",
    "cluster": "job"
  },
  {
    "id": "q150",
    "text": "어떤 직업에 취업할 수 있나요?",
    "category": "career",
    "cluster": "job"
  },
  {
    "id": "q151",
    "text": "취업 채용에서 뭘 보나요?",
    "category": "career",
    "cluster": "job"
  },
  {
    "id": "q152",
    "text": "공공기관 취업에도 도움이 되나요?",
    "category": "career",
    "cluster": "job"
  },
  {
    "id": "q153",
    "text": "뭘 공부해야 하나요?",
    "category": "career",
    "cluster": "study"
  },
  {
    "id": "q154",
    "text": "다음에 뭘 공부할까요?",
    "category": "career",
    "cluster": "study"
  },
  {
    "id": "q155",
    "text": "공부할 선수 지식이 필요한가요?",
    "category": "career",
    "cluster": "study"
  },
  {
    "id": "q156",
    "text": "파이썬을 꼭 공부해야 하나요?",
    "category": "career",
    "cluster": "study"
  },
  {
    "id": "q157",
    "text": "대학원 진학에 어떻게 도움이 되나요?",
    "category": "career",
    "cluster": "grad"
  },
  {
    "id": "q158",
    "text": "대학원 논문 주제로 쓸 수 있나요?",
    "category": "career",
    "cluster": "grad"
  },
  {
    "id": "q159",
    "text": "대학원 연구에는 어떻게 쓰나요?",
    "category": "career",
    "cluster": "grad"
  },
  {
    "id": "q160",
    "text": "대학원 석사 과정에서 뭘 더 배우나요?",
    "category": "career",
    "cluster": "grad"
  },
  {
    "id": "q161",
    "text": "포트폴리오는 어떻게 만드나요?",
    "category": "career",
    "cluster": "portfolio"
  },
  {
    "id": "q162",
    "text": "포트폴리오 프로젝트 예시 있나요?",
    "category": "career",
    "cluster": "portfolio"
  },
  {
    "id": "q163",
    "text": "포트폴리오에 뭘 넣어야 하나요?",
    "category": "career",
    "cluster": "portfolio"
  },
  {
    "id": "q164",
    "text": "포트폴리오 결과물을 어떻게 보여주나요?",
    "category": "career",
    "cluster": "portfolio"
  },
  {
    "id": "q165",
    "text": "와이파이 비밀번호가 뭔가요?",
    "category": "admin",
    "cluster": "wifi"
  },
  {
    "id": "q166",
    "text": "와이파이 인터넷이 연결이 안 돼요.",
    "category": "admin",
    "cluster": "wifi"
  },
  {
    "id": "q167",
    "text": "와이파이 이름이 뭔가요?",
    "category": "admin",
    "cluster": "wifi"
  },
  {
    "id": "q168",
    "text": "와이파이 인터넷이 자꾸 끊겨요.",
    "category": "admin",
    "cluster": "wifi"
  },
  {
    "id": "q169",
    "text": "주차는 어디에 하나요?",
    "category": "admin",
    "cluster": "parking"
  },
  {
    "id": "q170",
    "text": "주차권 나눠주시나요?",
    "category": "admin",
    "cluster": "parking"
  },
  {
    "id": "q171",
    "text": "주차비 무료인가요?",
    "category": "admin",
    "cluster": "parking"
  },
  {
    "id": "q172",
    "text": "주차장 입구가 어디죠?",
    "category": "admin",
    "cluster": "parking"
  },
  {
    "id": "q173",
    "text": "점심 식사는 어떻게 되나요?",
    "category": "admin",
    "cluster": "food"
  },
  {
    "id": "q174",
    "text": "점심 식사 제공되나요?",
    "category": "admin",
    "cluster": "food"
  },
  {
    "id": "q175",
    "text": "점심 커피는 어디 있나요?",
    "category": "admin",
    "cluster": "food"
  },
  {
    "id": "q176",
    "text": "점심 시간은 몇 분인가요?",
    "category": "admin",
    "cluster": "food"
  },
  {
    "id": "q177",
    "text": "강의실 화장실 어디에 있나요?",
    "category": "admin",
    "cluster": "facility"
  },
  {
    "id": "q178",
    "text": "강의실 시설 문의처 알려주세요.",
    "category": "admin",
    "cluster": "facility"
  },
  {
    "id": "q179",
    "text": "강의실 온도 좀 조절해 주세요.",
    "category": "admin",
    "cluster": "facility"
  },
  {
    "id": "q180",
    "text": "강의실 엘리베이터 어디에 있나요?",
    "category": "admin",
    "cluster": "facility"
  },
  {
    "id": "q181",
    "text": "수료증은 어떻게 받나요?",
    "category": "admin",
    "cluster": "completion"
  },
  {
    "id": "q182",
    "text": "수료 이수증 발급되나요?",
    "category": "admin",
    "cluster": "completion"
  },
  {
    "id": "q183",
    "text": "수료 기준이 뭔가요?",
    "category": "admin",
    "cluster": "completion"
  },
  {
    "id": "q184",
    "text": "수료 출석 확인서 받을 수 있나요?",
    "category": "admin",
    "cluster": "completion"
  },
  {
    "id": "q185",
    "text": "유익한 강의 감사합니다.",
    "category": "etc",
    "cluster": "thanks"
  },
  {
    "id": "q186",
    "text": "설명이 너무 좋아요, 감사합니다.",
    "category": "etc",
    "cluster": "thanks"
  },
  {
    "id": "q187",
    "text": "오늘 강의 정말 도움이 됐어요. 감사합니다.",
    "category": "etc",
    "cluster": "thanks"
  },
  {
    "id": "q188",
    "text": "시간 가는 줄 몰랐습니다. 감사해요.",
    "category": "etc",
    "cluster": "thanks"
  },
  {
    "id": "q189",
    "text": "마이크 소리가 작아요.",
    "category": "etc",
    "cluster": "mic"
  },
  {
    "id": "q190",
    "text": "마이크 소리가 잘 안 들려요.",
    "category": "etc",
    "cluster": "mic"
  },
  {
    "id": "q191",
    "text": "영상 소리가 안 들려요.",
    "category": "etc",
    "cluster": "mic"
  },
  {
    "id": "q192",
    "text": "화면 글씨가 작아서 안 보여요.",
    "category": "etc",
    "cluster": "mic"
  },
  {
    "id": "q193",
    "text": "나중에 질문이 있으면 어떻게 연락하나요?",
    "category": "etc",
    "cluster": "contact"
  },
  {
    "id": "q194",
    "text": "연락처 이메일 알려주세요.",
    "category": "etc",
    "cluster": "contact"
  },
  {
    "id": "q195",
    "text": "나중에 연락할 질문을 따로 남길 수 있나요?",
    "category": "etc",
    "cluster": "contact"
  },
  {
    "id": "q196",
    "text": "개인적으로 연락해서 여쭤봐도 될까요?",
    "category": "etc",
    "cluster": "contact"
  },
  {
    "id": "q197",
    "text": "자료에 오타가 있는 것 같아요.",
    "category": "etc",
    "cluster": "typo"
  },
  {
    "id": "q198",
    "text": "슬라이드 숫자에 오류가 있는 것 같아요.",
    "category": "etc",
    "cluster": "typo"
  },
  {
    "id": "q199",
    "text": "예시 코드에 오류가 있어요.",
    "category": "etc",
    "cluster": "typo"
  },
  {
    "id": "q200",
    "text": "링크에 오류가 있어 열리지 않아요.",
    "category": "etc",
    "cluster": "typo"
  }
];

export const CLUSTER_META = [
  {
    "id": "next_session",
    "category": "sched",
    "label": "다음 강의 일정",
    "size": 5
  },
  {
    "id": "break_time",
    "category": "sched",
    "label": "휴식 시간",
    "size": 4
  },
  {
    "id": "end_time",
    "category": "sched",
    "label": "오늘 종료 시간",
    "size": 4
  },
  {
    "id": "recording",
    "category": "sched",
    "label": "녹화본·다시보기",
    "size": 6
  },
  {
    "id": "qna_time",
    "category": "sched",
    "label": "질문·Q&A 시간",
    "size": 4
  },
  {
    "id": "holiday",
    "category": "sched",
    "label": "휴강·공휴일",
    "size": 4
  },
  {
    "id": "hw_deadline",
    "category": "assess",
    "label": "과제 마감",
    "size": 6
  },
  {
    "id": "hw_format",
    "category": "assess",
    "label": "과제 분량·형식",
    "size": 5
  },
  {
    "id": "grading",
    "category": "assess",
    "label": "평가·배점 기준",
    "size": 6
  },
  {
    "id": "exam_scope",
    "category": "assess",
    "label": "시험 범위",
    "size": 6
  },
  {
    "id": "exam_type",
    "category": "assess",
    "label": "시험 방식",
    "size": 4
  },
  {
    "id": "hw_channel",
    "category": "assess",
    "label": "과제 제출처",
    "size": 5
  },
  {
    "id": "rag",
    "category": "concept",
    "label": "RAG(검색 증강 생성)",
    "size": 6
  },
  {
    "id": "llm_slm",
    "category": "concept",
    "label": "LLM과 소형 언어모델",
    "size": 6
  },
  {
    "id": "hallucination",
    "category": "concept",
    "label": "할루시네이션(환각)",
    "size": 4
  },
  {
    "id": "prompt",
    "category": "concept",
    "label": "프롬프트",
    "size": 6
  },
  {
    "id": "token",
    "category": "concept",
    "label": "토큰·컨텍스트",
    "size": 4
  },
  {
    "id": "api",
    "category": "concept",
    "label": "API",
    "size": 4
  },
  {
    "id": "embedding",
    "category": "concept",
    "label": "임베딩·벡터 검색",
    "size": 4
  },
  {
    "id": "org_apply",
    "category": "case",
    "label": "우리 기관 적용",
    "size": 6
  },
  {
    "id": "failure",
    "category": "case",
    "label": "실패 사례",
    "size": 4
  },
  {
    "id": "cost",
    "category": "case",
    "label": "비용·예산",
    "size": 4
  },
  {
    "id": "privacy",
    "category": "case",
    "label": "개인정보·보안",
    "size": 6
  },
  {
    "id": "small_team",
    "category": "case",
    "label": "소규모 팀 도입",
    "size": 4
  },
  {
    "id": "example_again",
    "category": "case",
    "label": "방금 사례 다시",
    "size": 4
  },
  {
    "id": "slides",
    "category": "material",
    "label": "강의 자료·슬라이드",
    "size": 5
  },
  {
    "id": "links",
    "category": "material",
    "label": "링크·데모 주소",
    "size": 4
  },
  {
    "id": "reading",
    "category": "material",
    "label": "추천 도서·논문",
    "size": 4
  },
  {
    "id": "template",
    "category": "material",
    "label": "실습 템플릿·예제",
    "size": 4
  },
  {
    "id": "license",
    "category": "material",
    "label": "무료 한도·요금제",
    "size": 4
  },
  {
    "id": "cert",
    "category": "career",
    "label": "자격증",
    "size": 5
  },
  {
    "id": "job",
    "category": "career",
    "label": "취업·직무",
    "size": 5
  },
  {
    "id": "study",
    "category": "career",
    "label": "다음에 공부할 것",
    "size": 4
  },
  {
    "id": "grad",
    "category": "career",
    "label": "대학원·연구",
    "size": 4
  },
  {
    "id": "portfolio",
    "category": "career",
    "label": "포트폴리오",
    "size": 4
  },
  {
    "id": "wifi",
    "category": "admin",
    "label": "와이파이·인터넷",
    "size": 4
  },
  {
    "id": "parking",
    "category": "admin",
    "label": "주차",
    "size": 4
  },
  {
    "id": "food",
    "category": "admin",
    "label": "식사·커피",
    "size": 4
  },
  {
    "id": "facility",
    "category": "admin",
    "label": "강의실 시설",
    "size": 4
  },
  {
    "id": "completion",
    "category": "admin",
    "label": "수료증·이수증",
    "size": 4
  },
  {
    "id": "thanks",
    "category": "etc",
    "label": "감사 인사",
    "size": 4
  },
  {
    "id": "mic",
    "category": "etc",
    "label": "음향·화면",
    "size": 4
  },
  {
    "id": "contact",
    "category": "etc",
    "label": "연락·후속 질문",
    "size": 4
  },
  {
    "id": "typo",
    "category": "etc",
    "label": "오타·오류 신고",
    "size": 4
  }
];

export const SAMPLE_TEXT = QUESTIONS.map((q) => q.text).join('\n');

export const CORPUS_STATS = {
  "total": 200,
  "clusters": 44,
  "categories": 8,
  "byCategory": {
    "sched": 27,
    "assess": 32,
    "concept": 34,
    "case": 28,
    "material": 21,
    "career": 22,
    "admin": 20,
    "etc": 16
  },
  "byCluster": {
    "next_session": 5,
    "break_time": 4,
    "end_time": 4,
    "recording": 6,
    "qna_time": 4,
    "holiday": 4,
    "hw_deadline": 6,
    "hw_format": 5,
    "grading": 6,
    "exam_scope": 6,
    "exam_type": 4,
    "hw_channel": 5,
    "rag": 6,
    "llm_slm": 6,
    "hallucination": 4,
    "prompt": 6,
    "token": 4,
    "api": 4,
    "embedding": 4,
    "org_apply": 6,
    "failure": 4,
    "cost": 4,
    "privacy": 6,
    "small_team": 4,
    "example_again": 4,
    "slides": 5,
    "links": 4,
    "reading": 4,
    "template": 4,
    "license": 4,
    "cert": 5,
    "job": 5,
    "study": 4,
    "grad": 4,
    "portfolio": 4,
    "wifi": 4,
    "parking": 4,
    "food": 4,
    "facility": 4,
    "completion": 4,
    "thanks": 4,
    "mic": 4,
    "contact": 4,
    "typo": 4
  }
};
