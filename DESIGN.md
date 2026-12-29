# gyosil-jilmunpan — 디자인 규칙 (DESIGN.md)

> 화면의 색 · 글꼴 · 간격 · 컴포넌트를 이 문서의 토큰만으로 정한다. 토큰은 `app/styles.css` 의 `:root` 에 있다.
> 최종 갱신: 2026-12-29

## 색 (Color)

- 칠판 초록 상단 바와 옅은 회녹색 바탕: `--bg #eef2ee` · 표면 `--surface #ffffff` · `--surface-2 #e3ebe6`, 잉크 `--ink #14201c`, 보조 `--ink-2 #33463f`, 흐린 글자 `--muted #5b6e66`, 헤어라인 `--line #cfdcd4` · `--line-strong #a5bdb0`.
- 강조는 칠판 초록 하나: `--accent #1f6f5c` · 강조 글자 `--accent-ink #175547` · 옅은 바탕 `--accent-soft #dcefe8`.
- 유형 칩 색(의미별): 일정·진행 `--quiet #2f5b73`(`--quiet-soft #e1ecf2`), 과제·평가 `--warn #7c5310`(`--warn-soft #f6e7c8`), 개념·이론은 강조 초록(`--accent-soft`), 사례·적용 `--ok #2f6b4c`(`--ok-soft #e1efe5`), 나머지는 중립(`--surface-2`).
- 상단 바 `--header-bg #14312c` · 크림 글자 `--header-ink #f3f8f5` · `--header-muted #a9c4ba`. 그라데이션·그림자·유리 효과는 쓰지 않는다.

## 글꼴 (Font)

- 제목: `--serif` (Noto Serif KR → Nanum Myeongjo → Apple SD Gothic Neo → Georgia). 굵기 600, 자간 −0.01em, `word-break: keep-all`.
- 본문: `--sans` (Apple SD Gothic Neo → Malgun Gothic → Noto Sans KR → system). 15px / 줄 높이 1.6 / 굵기 400.
- 숫자·크기 배지·주소: `--mono` (ui-monospace 계열). 12–13px.
- 크기 단계: h1 `clamp(28px, 4.2vw, 46px)`, 화면 제목 34px(좁은 화면 26px), 섹션 22px, 카드 대표 질문 19px, 본문 15px, 보조 13px, 라벨 12px. 굵기 800/900·자간 넓은 대문자·이탤릭은 쓰지 않는다.

## 간격 (Spacing)

- 4px 눈금: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64px. 카드 안 여백 16–24px, 카드 사이 12–20px, 섹션 사이 20–32px.
- 본문 폭 최대 1240px, 좌우 여백 24px(640px 이하 16px). 960px 이하에서 두 단 → 한 단, 390px 에서 가로 넘침 0.
- 모서리: 작은 요소 8px, 카드 12px, 패널 16px. 알약(999px) 반지름은 쓰지 않는다.

## 컴포넌트 (Component)

- **버튼** `.btn` — 최소 높이 44px, 10px 모서리, 1px 헤어라인. 변형: `accent`(칠판 초록 — 질문 분석·QR·질문 추가), 기본(흰 바탕), `ghost`(테두리 없음). 호버는 색·테두리만 바뀐다(0.16s).
- **페르소나 상자** `.persona` — 왼쪽 4px 강조 띠, 3줄 소개 + "가상의 인물 · 합성 질문 시나리오" 표시.
- **질문 입력창** `#questions-input` — 10줄, 모노가 아닌 본문 글꼴, 한 줄에 질문 하나. 오른쪽 위에 줄 수(`200줄`).
- **요약 띠** `.result-summary` — 옅은 초록 바탕 + 1px 강조 테두리, 숫자는 굵게. 아래 `.cat-bars` 유형별 막대 8줄(라벨 120px + 트랙 + 개수).
- **묶음 카드** `.qcard` — 순위 배지(`.rank`, 세리프 20px) · 건수 배지(`.size`, 모노 흰 글씨 on 초록) · 유형 칩 · 대표 질문(세리프 19px) · 접기 목록(`details`, 같이 묶인 질문) · 답변 메모(`textarea.memo`) · 답변 방향 힌트.
- **QR 패널** — 흰/먹 두 색 canvas(최대 260px, `aspect-ratio: 1/1`), QR 주소 입력과 `QR 다시 만들기`, `주소 열어 보기` 링크.
- **질문 목록** `.ask-list` — 이름(작게)·질문·삭제 버튼 3열 그리드.
- **표** — 헤어라인만, 숫자 칸은 모노 오른쪽 정렬, 가장 좋은 행(after·앱)은 `--ok-soft` 바탕.

## 접근성 (Accessibility)

- 본문 대비 4.5:1 이상(`--ink #14201c` on `--surface #ffffff` 약 16:1, `--muted #5b6e66` on 백색 약 5.3:1, `--accent-ink #175547` on `--accent-soft #dcefe8` 약 7.1:1, 흰 글자 on `--accent #1f6f5c` 약 6.0:1).
- 키보드 초점 표시 `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`, 본문 건너뛰기 링크, 모든 입력에 라벨(`sr-only` 포함), `aria-live="polite"`(결과 요약·메모 저장 상태), `aria-label`(QR canvas).
- `<h1>` 은 화면에 하나. 바깥 링크는 `target="_blank" rel="noopener noreferrer"`.
- `prefers-reduced-motion: reduce` 에서 모든 전환·스크롤 애니메이션을 끈다. 터치 요소 `touch-action: manipulation`, 최소 높이 36–44px. `<img>` 없음(alt 이슈 없음).
