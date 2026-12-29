# gyosil-jilmunpan — 위협 모델 (SECURITY.md)

> 위험을 재는 기준. 기능을 더할 때 **신뢰 경계**를 먼저 본다. 상세 감사는 `agent-guardrail-gate` 스킬을 쓴다.
> 최종 갱신: 2026-12-29

## 자산 (Assets)

- **사용자가 붙여넣는 질문** — 강의 질문 목록(화면의 `#questions-input`). 이름이 섞일 수 있어 저장하지 않는다.
- **강사용 답변 메모** — 브라우저 `localStorage`(키 `gyosil-memos-v1`)에만 저장.
- **질문 입력 목록** — 브라우저 `localStorage`(키 `gyosil-ask-v1`)에만 저장. 시연용.
- **공개 데이터** `data/questions.js` — 합성 질문 200개. 개인정보·비밀 없음.
- **로컬 API 호출자** — `127.0.0.1` 에서 `POST /api/analyze` 를 부른다.

## 행위자 (Actors)

- **강사(사용자)** — 자기 브라우저에서 질문을 붙여넣고 메모를 적는다.
- **수강생(시연)** — 같은 브라우저의 질문 입력 화면에 질문을 적는다. 실제 수업에서는 이 화면이 아닌 설문·폼으로 받는다.
- **공개 방문자** — GitHub Pages 의 정적 화면만 본다. 서버·저장소 상태에 닿지 못한다.
- **악의적 입력** — 아주 긴 질문, HTML/스크립트가 섞인 질문, `javascript:` 주소를 QR 입력에 넣는 행위.

## 신뢰 경계 (Trust boundaries)

- **브라우저 안** — GitHub Pages 정적 화면은 분석·QR·메모를 모두 브라우저에서 처리하고 어디로도 보내지 않는다(외부 요청 0).
- **localStorage** — 메모·질문 목록은 이 브라우저에만 남는다. 공용 PC 에서는 남기지 않도록 "질문판으로 보내기"·"목록 비우기" 뒤 스토리지가 남는다는 점을 사용자가 알아야 한다.
- **로컬 HTTP API** — 기본 바인딩 `HOST=127.0.0.1`. 요청 본문 200KB 상한. 상태를 저장하지 않는다.
- **정적 파일 제공** — `server/server.mjs` 는 저장소 밖 경로(`..`)를 정규화해 거부한다. 읽기만 한다.
- **화면 텍스트** — 질문·메모·이름은 모두 `esc()` 를 거쳐 `innerHTML` 템플릿에 들어간다. 검색어·요약 숫자는 `textContent`/템플릿 숫자다.

## 위협 (Threats · STRIDE)

- **정보 유출(Information disclosure)** — 질문·메모가 외부로 나가는 경로가 없다. 외부 스크립트·폰트·분석 도구·LLM 호출 0. QR 은 입력한 주소만 그림으로 그린다.
- **스크립트 주입(XSS)** — `esc()` 가 `& < > " '` 를 이스케이프한다. QR 주소는 캔버스에 그리는 문자열일 뿐 링크(`#qr-link`)의 `href` 로만 쓰이고, 링크는 `target="_blank" rel="noopener noreferrer"` 다. `javascript:` 주소는 브라우저가 막는다.
- **변조(Tampering)** — 서버 API 는 `POST /api/analyze` 하나이며 상태를 쓰지 않는다. 데이터는 저장소 커밋으로만 바뀐다.
- **서비스 거부(DoS)** — 서버 본문 200KB 상한. 분석은 질문 수 × 묶음 수 비교(200개 기준 측정 중앙 57.225ms)로 선형에 가깝다. 붙여넣기 수천 개는 브라우저가 느려질 수 있다.
- **재현성 훼손(Repudiation)** — `reports/benchmark.json` 에 실측 시각·회차별 값·게이트 결과를 남긴다. `scripts/verify_doc_sync.py` 가 문서와 수치를 대조한다.

## 비밀 관리 (Secrets)

- 이 저장소에는 비밀 키·토큰·비밀번호·전화번호·주민등록번호가 없다. 브라우저 저장소에 secrets 가 필요 없다.
- 환경 변수는 `HOST`·`PORT` 뿐이다. `.state/`·`.verify/` 는 gitignore 대상이다.
- 비밀 값이 필요한 기능(외부 LLM 키·수집 서버 토큰 등)은 이 제품 범위 밖이다. 추가한다면 금고(`vault`)를 쓰고 코드·문서에 남기지 않는다.

## 취약점 신고 (Reporting)

- GitHub 비공개 보안 이슈(Security → Report a vulnerability)로 알려 주세요. 공개 이슈에 재현 코드를 올리지 않는다.
- 접수 후 영업일 기준 3일 안에 확인을 답하고, 고위험(주입·유출·경로 이탈)은 수정을 먼저 올린 뒤 공개합니다.
- 지원 범위: 최신 `main` 과 Node 20+ / 최신 Chromium·Safari·Firefox.
