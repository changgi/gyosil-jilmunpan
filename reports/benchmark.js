export const BENCHMARK = {
  "generatedAt": "2026-12-29T07:17:02.578Z",
  "repeat": 30,
  "version": "1.0.0",
  "threshold": 0.25,
  "corpus": {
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
    "avgClusterSize": 4.55
  },
  "systems": {
    "baseline": {
      "classification": {
        "total": 200,
        "correct": 85,
        "accuracy": 0.425,
        "errors": [
          {
            "id": "q006",
            "text": "중간 휴식 시간이 몇 분인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q007",
            "text": "휴식 시간 언제인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q008",
            "text": "휴식 시간은 얼마나 주시나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q009",
            "text": "휴식 시간 몇 시부터인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q010",
            "text": "오늘 수업 몇 시까지 하나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q011",
            "text": "오늘 수업 끝나는 시간 알려주세요.",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q012",
            "text": "오늘 수업은 몇 시에 끝나나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q013",
            "text": "오늘 수업 종료 시간이 언제인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q014",
            "text": "강의 녹화본 다시 볼 수 있나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q015",
            "text": "강의 녹화 어디서 보나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q016",
            "text": "강의 녹화 영상 다시 올려주시나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q017",
            "text": "강의 녹화 자료 공유 가능한가요?",
            "truth": "sched",
            "predicted": "material"
          },
          {
            "id": "q018",
            "text": "강의 녹화 다시보기 링크 있나요?",
            "truth": "sched",
            "predicted": "material"
          },
          {
            "id": "q019",
            "text": "강의 녹화본은 언제 올라오나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q020",
            "text": "질문 시간은 언제 있나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q021",
            "text": "질문 시간은 몇 시부터인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q022",
            "text": "질문 시간이 따로 있나요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q023",
            "text": "질문 시간과 질의응답 시간이 언제인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q026",
            "text": "공휴일 수업도 휴강인가요?",
            "truth": "sched",
            "predicted": "etc"
          },
          {
            "id": "q039",
            "text": "평가 기준이 어떻게 되나요?",
            "truth": "assess",
            "predicted": "etc"
          },
          {
            "id": "q040",
            "text": "평가 점수 배점 알려주세요.",
            "truth": "assess",
            "predicted": "etc"
          },
          {
            "id": "q041",
            "text": "평가 채점 기준표 있나요?",
            "truth": "assess",
            "predicted": "etc"
          },
          {
            "id": "q042",
            "text": "출석 평가 비중이 몇 퍼센트인가요?",
            "truth": "assess",
            "predicted": "etc"
          },
          {
            "id": "q043",
            "text": "평가는 상대평가인가요?",
            "truth": "assess",
            "predicted": "etc"
          },
          {
            "id": "q060",
            "text": "RAG가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q061",
            "text": "RAG 검색 증강 생성이 뭔지 쉽게 설명해 주세요.",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q062",
            "text": "RAG 개념 다시 설명해 주세요.",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q063",
            "text": "RAG랑 일반 챗봇은 뭐가 다른가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q064",
            "text": "RAG는 왜 쓰나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q065",
            "text": "RAG에서 검색은 어떻게 하나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q066",
            "text": "LLM과 sLM 차이가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q067",
            "text": "sLM 소형 언어모델이 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q068",
            "text": "LLM이 뭐길래 그렇게 비싼가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q069",
            "text": "sLM은 언제 쓰면 좋나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q070",
            "text": "LLM 파라미터 수가 뭘 뜻하나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q071",
            "text": "LLM 모델 크기가 크면 뭐가 좋아지나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q072",
            "text": "할루시네이션이 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q073",
            "text": "할루시네이션 환각 현상은 왜 생기나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q074",
            "text": "할루시네이션은 어떻게 줄이나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q075",
            "text": "할루시네이션을 어떻게 알아채나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q076",
            "text": "프롬프트 엔지니어링이 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q077",
            "text": "프롬프트를 잘 쓰는 팁 있나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q078",
            "text": "프롬프트 예시 다시 보여주세요.",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q079",
            "text": "시스템 프롬프트가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q080",
            "text": "프롬프트에 역할을 주면 왜 좋나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q081",
            "text": "프롬프트 길이는 얼마나 해야 하나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q082",
            "text": "토큰이 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q083",
            "text": "토큰과 글자 수는 뭐가 다른가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q084",
            "text": "토큰 수가 많으면 비용이 어떻게 되나요?",
            "truth": "concept",
            "predicted": "case"
          },
          {
            "id": "q085",
            "text": "토큰 컨텍스트 윈도우가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q086",
            "text": "API가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q087",
            "text": "API를 비유로 설명해 주세요.",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q088",
            "text": "API 키는 어디서 발급받나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q089",
            "text": "API 호출이 뭔지 모르겠어요.",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q090",
            "text": "임베딩이 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q091",
            "text": "임베딩 벡터 유사도가 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q092",
            "text": "임베딩과 검색은 어떻게 이어지나요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q093",
            "text": "임베딩 벡터 DB는 뭔가요?",
            "truth": "concept",
            "predicted": "etc"
          },
          {
            "id": "q094",
            "text": "우리 기관에 어떻게 적용하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q096",
            "text": "우리 기관 부서 업무에도 쓸 수 있나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q097",
            "text": "우리 기관에 도입하려면 어디부터 하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q098",
            "text": "도입하려면 무엇부터 준비하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q099",
            "text": "업무 자동화에 어떻게 적용하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q101",
            "text": "도입이 실패하면 어떻게 되나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q102",
            "text": "실패하는 경우가 어디서 많이 생기나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q103",
            "text": "실패를 줄이려면 뭘 조심해야 하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q108",
            "text": "개인정보가 들어가면 안전한가요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q109",
            "text": "개인정보를 외부 AI에 올려도 되나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q110",
            "text": "개인정보가 있는 사내 문서를 올려도 되나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q111",
            "text": "개인정보는 어떻게 가려야 하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q112",
            "text": "개인정보 보안 검토는 어떻게 하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q113",
            "text": "개인정보 주민번호가 들어간 문서는 어떻게 하나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q114",
            "text": "소규모 팀도 쓸 수 있나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q115",
            "text": "소규모 1인 기업에도 쓸모가 있나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q116",
            "text": "소규모 팀에 전담 인력이 꼭 필요한가요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q117",
            "text": "소규모 팀은 개발자가 없어도 도입할 수 있나요?",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q120",
            "text": "방금 보여주신 화면 다시 띄워 주세요.",
            "truth": "case",
            "predicted": "etc"
          },
          {
            "id": "q131",
            "text": "추천 도서나 논문 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q133",
            "text": "입문서 추천해 주세요.",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q134",
            "text": "참고 문헌 목록 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q135",
            "text": "실습 템플릿 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q136",
            "text": "프롬프트 템플릿 파일 주실 수 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q137",
            "text": "예제 파일 템플릿 다운로드 받을 수 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q138",
            "text": "실습 코드 템플릿 공유해 주세요.",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q139",
            "text": "무료로 쓸 수 있는 도구인가요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q140",
            "text": "무료 말고 유료 플랜으로 봐야 하나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q141",
            "text": "무료 학생 계정도 혜택이 있나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q142",
            "text": "무료 한도가 얼마나 되나요?",
            "truth": "material",
            "predicted": "etc"
          },
          {
            "id": "q147",
            "text": "자격증 시험은 어디서 치르나요?",
            "truth": "career",
            "predicted": "assess"
          },
          {
            "id": "q153",
            "text": "뭘 공부해야 하나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q154",
            "text": "다음에 뭘 공부할까요?",
            "truth": "career",
            "predicted": "sched"
          },
          {
            "id": "q155",
            "text": "공부할 선수 지식이 필요한가요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q156",
            "text": "파이썬을 꼭 공부해야 하나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q157",
            "text": "대학원 진학에 어떻게 도움이 되나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q158",
            "text": "대학원 논문 주제로 쓸 수 있나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q159",
            "text": "대학원 연구에는 어떻게 쓰나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q160",
            "text": "대학원 석사 과정에서 뭘 더 배우나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q161",
            "text": "포트폴리오는 어떻게 만드나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q162",
            "text": "포트폴리오 프로젝트 예시 있나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q163",
            "text": "포트폴리오에 뭘 넣어야 하나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q164",
            "text": "포트폴리오 결과물을 어떻게 보여주나요?",
            "truth": "career",
            "predicted": "etc"
          },
          {
            "id": "q173",
            "text": "점심 식사는 어떻게 되나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q174",
            "text": "점심 식사 제공되나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q175",
            "text": "점심 커피는 어디 있나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q176",
            "text": "점심 시간은 몇 분인가요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q177",
            "text": "강의실 화장실 어디에 있나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q178",
            "text": "강의실 시설 문의처 알려주세요.",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q179",
            "text": "강의실 온도 좀 조절해 주세요.",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q180",
            "text": "강의실 엘리베이터 어디에 있나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q181",
            "text": "수료증은 어떻게 받나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q182",
            "text": "수료 이수증 발급되나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q183",
            "text": "수료 기준이 뭔가요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q184",
            "text": "수료 출석 확인서 받을 수 있나요?",
            "truth": "admin",
            "predicted": "etc"
          },
          {
            "id": "q197",
            "text": "자료에 오타가 있는 것 같아요.",
            "truth": "etc",
            "predicted": "material"
          },
          {
            "id": "q200",
            "text": "링크에 오류가 있어 열리지 않아요.",
            "truth": "etc",
            "predicted": "material"
          }
        ],
        "perCategory": {
          "sched": {
            "support": 27,
            "tp": 8,
            "fp": 1,
            "fn": 19,
            "precision": 0.889,
            "recall": 0.296,
            "f1": 0.444
          },
          "assess": {
            "support": 32,
            "tp": 27,
            "fp": 1,
            "fn": 5,
            "precision": 0.964,
            "recall": 0.844,
            "f1": 0.9
          },
          "concept": {
            "support": 34,
            "tp": 0,
            "fp": 0,
            "fn": 34,
            "precision": 0,
            "recall": 0,
            "f1": 0
          },
          "case": {
            "support": 28,
            "tp": 9,
            "fp": 1,
            "fn": 19,
            "precision": 0.9,
            "recall": 0.321,
            "f1": 0.474
          },
          "material": {
            "support": 21,
            "tp": 10,
            "fp": 4,
            "fn": 11,
            "precision": 0.714,
            "recall": 0.476,
            "f1": 0.571
          },
          "career": {
            "support": 22,
            "tp": 9,
            "fp": 0,
            "fn": 13,
            "precision": 1,
            "recall": 0.409,
            "f1": 0.581
          },
          "admin": {
            "support": 20,
            "tp": 8,
            "fp": 0,
            "fn": 12,
            "precision": 1,
            "recall": 0.4,
            "f1": 0.571
          },
          "etc": {
            "support": 16,
            "tp": 14,
            "fp": 108,
            "fn": 2,
            "precision": 0.115,
            "recall": 0.875,
            "f1": 0.203
          }
        }
      },
      "clustering": {
        "tp": 0,
        "fp": 0,
        "fn": 369,
        "precision": 0,
        "recall": 0,
        "f1": 0,
        "clusters": 200,
        "purity": 1
      }
    },
    "agent": {
      "classification": {
        "total": 200,
        "correct": 199,
        "accuracy": 0.995,
        "errors": [
          {
            "id": "q198",
            "text": "슬라이드 숫자에 오류가 있는 것 같아요.",
            "truth": "etc",
            "predicted": "material"
          }
        ],
        "perCategory": {
          "sched": {
            "support": 27,
            "tp": 27,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "assess": {
            "support": 32,
            "tp": 32,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "concept": {
            "support": 34,
            "tp": 34,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "case": {
            "support": 28,
            "tp": 28,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "material": {
            "support": 21,
            "tp": 21,
            "fp": 1,
            "fn": 0,
            "precision": 0.955,
            "recall": 1,
            "f1": 0.977
          },
          "career": {
            "support": 22,
            "tp": 22,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "admin": {
            "support": 20,
            "tp": 20,
            "fp": 0,
            "fn": 0,
            "precision": 1,
            "recall": 1,
            "f1": 1
          },
          "etc": {
            "support": 16,
            "tp": 15,
            "fp": 0,
            "fn": 1,
            "precision": 1,
            "recall": 0.938,
            "f1": 0.968
          }
        }
      },
      "clustering": {
        "tp": 233,
        "fp": 64,
        "fn": 136,
        "precision": 0.785,
        "recall": 0.631,
        "f1": 0.7,
        "clusters": 78,
        "purity": 0.92
      }
    }
  },
  "top10": [
    {
      "rank": 1,
      "size": 8,
      "category": "assess",
      "rep": "과제 제출은 어디로 하나요?",
      "truthCluster": "hw_channel",
      "purity": 0.625
    },
    {
      "rank": 2,
      "size": 7,
      "category": "sched",
      "rep": "휴식 시간 언제인가요?",
      "truthCluster": "break_time",
      "purity": 0.571
    },
    {
      "rank": 3,
      "size": 7,
      "category": "assess",
      "rep": "과제 마감이 언제인가요?",
      "truthCluster": "hw_deadline",
      "purity": 0.857
    },
    {
      "rank": 4,
      "size": 7,
      "category": "concept",
      "rep": "시스템 프롬프트가 뭔가요?",
      "truthCluster": "prompt",
      "purity": 0.857
    },
    {
      "rank": 5,
      "size": 6,
      "category": "sched",
      "rep": "다음 강의는 언제인가요?",
      "truthCluster": "next_session",
      "purity": 0.833
    },
    {
      "rank": 6,
      "size": 6,
      "category": "sched",
      "rep": "강의 녹화 어디서 보나요?",
      "truthCluster": "recording",
      "purity": 1
    },
    {
      "rank": 7,
      "size": 6,
      "category": "assess",
      "rep": "시험 범위에 뭐가 나오나요?",
      "truthCluster": "exam_scope",
      "purity": 1
    },
    {
      "rank": 8,
      "size": 6,
      "category": "concept",
      "rep": "RAG가 뭔가요?",
      "truthCluster": "rag",
      "purity": 1
    },
    {
      "rank": 9,
      "size": 6,
      "category": "case",
      "rep": "개인정보가 들어가면 안전한가요?",
      "truthCluster": "privacy",
      "purity": 1
    },
    {
      "rank": 10,
      "size": 5,
      "category": "sched",
      "rep": "질문 시간은 언제 있나요?",
      "truthCluster": "qna_time",
      "purity": 0.6
    }
  ],
  "top10Purity": 0.828,
  "thresholdSweep": [
    {
      "threshold": 0.2,
      "clusters": 65,
      "precision": 0.698,
      "recall": 0.696,
      "f1": 0.697
    },
    {
      "threshold": 0.25,
      "clusters": 78,
      "precision": 0.785,
      "recall": 0.631,
      "f1": 0.7
    },
    {
      "threshold": 0.3,
      "clusters": 100,
      "precision": 0.923,
      "recall": 0.52,
      "f1": 0.666
    },
    {
      "threshold": 0.35,
      "clusters": 122,
      "precision": 0.905,
      "recall": 0.36,
      "f1": 0.516
    },
    {
      "threshold": 0.4,
      "clusters": 134,
      "precision": 0.93,
      "recall": 0.29,
      "f1": 0.442
    },
    {
      "threshold": 0.45,
      "clusters": 154,
      "precision": 0.931,
      "recall": 0.182,
      "f1": 0.304
    }
  ],
  "timing": {
    "coldFirstMs": 120.08,
    "repeat": 30,
    "n": 30,
    "mean": 57.35,
    "sd": 0.725,
    "min": 56.549,
    "median": 57.225,
    "p95": 58.748,
    "max": 60.252,
    "perRun": [
      58.411,
      57.145,
      57.667,
      57.258,
      57.086,
      56.97,
      56.931,
      57.041,
      57.092,
      57.225,
      60.252,
      57.184,
      57.551,
      57.437,
      57.436,
      57.468,
      57.228,
      57.534,
      57.378,
      57.461,
      57.388,
      57.433,
      58.748,
      56.729,
      56.549,
      57.192,
      56.651,
      56.771,
      56.657,
      56.641
    ]
  },
  "timeModel": {
    "manualSecondsPerQuestion": 27,
    "appReviewSecondsPerCluster": 18,
    "manualMinutes": 90,
    "appMinutes": 3,
    "speedup": 30
  },
  "gateChecks": [
    {
      "name": "질문 200개",
      "pass": true
    },
    {
      "name": "정답 묶음 44개 · 갈래 8개",
      "pass": true
    },
    {
      "name": "앱 분류 정확도 ≥ 0.95",
      "pass": true
    },
    {
      "name": "단순 규칙 정확도보다 +0.25 이상",
      "pass": true
    },
    {
      "name": "앱 묶기 쌍별 F1 ≥ 0.65",
      "pass": true
    },
    {
      "name": "단순 규칙 묶기(완전 일치)보다 높음",
      "pass": true
    },
    {
      "name": "상위 10개 합계 ≥ 질문의 25%",
      "pass": true
    },
    {
      "name": "상위 10개 순도 ≥ 0.80",
      "pass": true
    },
    {
      "name": "분석 지연 중앙 < 200ms",
      "pass": true
    },
    {
      "name": "시간 모델 90분 → 3분",
      "pass": true
    }
  ],
  "gate": true,
  "note": "합성 질문 200개(가상 특강 시나리오)로 잰 내부 시나리오 실측입니다. 실사용자 질문 수가 아니며, 시간 모델(질문당 27초/묶음당 18초)은 가정입니다."
};
