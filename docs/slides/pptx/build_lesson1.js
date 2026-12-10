"use strict";
/**
 * 1차시 슬라이드 (S1-01 ~ S1-17, 부록 S1-A1) → ../deck/lesson1.pptx
 * 내용 기준: ../강의안_기획안.md · 모양 기준: ../DESIGN.md
 * 도해는 만들지 않고 자리 표시(점선 상자)만 둔다.
 *
 *   node build_lesson1.js
 *
 * 2026-12-10 사용자 요청(전 차시 공통): 실행 명령 상자는 화면 맨 아래에 두고 이름표는 "Streamlit 실행"으로 한다. 1차시는 S1-09만 해당(S1-06·07은 설치 명령).
 */
const path = require("path");
const { createDeck } = require("./lib");

const OUT = path.join(__dirname, "..", "deck", "lesson1.pptx");
const MEDIA = "docs/slides/deck/assets/media/lesson1";

const d = createDeck({ title: "AI × Streamlit 1차시: 파이썬 Streamlit 웹 앱 기초", subject: "3차시 AI × Streamlit: 파이썬으로 완성하는 나만의 챗봇 프로젝트" });
const { pres, K, HEX, TINT, M, R, px, PANEL, MONO } = d;

const SEC1 = "1-1 오프닝 및 실습 환경 설정 (25분)";
const SEC2 = "1-2 Streamlit 기본 사용법 (5분)";
const SEC3 = "1-3 반응형 프로그래밍과 세션 상태 관리 (10분)";
const SECA = "부록 · 필요할 때 띄우는 참고 슬라이드";
[SEC1, SEC2, SEC3, SECA].forEach((title) => pres.addSection({ title }));

const T = M.bodyT; // 본문 영역 위
const B = M.bodyB; // 본문 영역 아래
const H = M.bodyH;
const G = 0.25; // 열 사이
const KEY_COPY = { fontSize: 15 };

// ═════════ S1-01 표지 ═════════
{
  const s = d.slide("S1-01", "COVER", SEC1);
  d.badge(s, "3차시 과정 · 차시별 40분", { x: M.L, y: 1.62, tone: "red" });
  s.addText(
    [
      { text: "AI × Streamlit", options: { lineSpacing: 52, breakLine: true } },
      { text: "파이썬으로 완성하는 ", options: { fontSize: 25, lineSpacing: 36, paraSpaceBefore: 8 } },
      { text: "나만의 챗봇", options: { fontSize: 25, color: K.crimson } },
      { text: " 프로젝트", options: { fontSize: 25 } },
    ],
    { placeholder: "title" }
  );
  s.addText("1차시: 파이썬 Streamlit 웹 앱 기초", { placeholder: "lesson" });
  s.addText("화면 한 줄부터 내 감정을 알아주는 AI 에이전트까지", { placeholder: "subtitle" });

  // 시작 전 확인
  const y = 6.02;
  d.txt(s, [{ t: "시작 전 확인", size: 11.5, bold: true, color: HEX.steel }], { x: M.L, y: y - 0.36, w: 3, h: 0.28, valign: "middle", boldColor: HEX.steel });
  let x = M.L;
  ["✓ 윈도우 노트북 전원 연결", "✓ 와이파이 접속 확인"].forEach((label) => {
    const w = d.badge(s, label, { x, y, h: px(38), size: 13.5, fill: HEX.canvas, line: HEX.borderStrong, color: HEX.headingInk });
    x += w + 0.14;
  });

  d.placeholder(s, {
    kind: "image", x: 7.45, y: 1.35, w: M.R - 7.45, h: 4.72,
    title: "표지 그림: 완성 챗봇 실행 화면",
    desc: "기분을 말하면 사이드바 팔레트 색이 바뀌는 ‘내 감정을 알아주는 챗봇’ 화면 한 장",
    note: "녹화 R1의 정지 화면을 써도 됨",
  });
  s.addNotes(
    "[S1-01 표지] 시작 전 확인: 윈도우 노트북 전원 연결, 와이파이 접속.\n" +
      `자리 표시(표지 그림): 완성 챗봇 실행 화면. 이미 있는 파일 ${MEDIA}/r1-demo.png`
  );
}

// ═════════ 구간 오프너 1 ═════════
d.opener(SEC1, 1);

// ═════════ S1-02 전체 로드맵 ═════════
{
  const s = d.slide("S1-02", "CONTENT", SEC1);
  d.header(s, { kicker: "전체 로드맵 · 1차시 ~ 3차시", title: "오늘 우리가 순서대로 만들 4가지" });
  const h1 = 1.72;
  d.placeholder(s, {
    kind: "static", id: "S1", x: M.L, y: T, w: M.W, h: h1,
    title: "4단계 제작 로드맵",
    desc: "[01 카운터: 기억하기] → [02 에코봇: 채팅 화면] → [03·04 제미나이·페르소나: 두뇌와 성격] → [05 감정 챗봇: 도구로 행동하기]",
    note: "현재 위치 표시: 01 카운터",
  });
  const y2 = T + h1 + G;
  const h2 = B - y2;
  const w2 = (h2 * 16) / 9;
  d.placeholder(s, {
    kind: "video", id: "R1", x: M.L, y: y2, w: w2, h: h2,
    title: "완성 챗봇 데모",
    desc: "기분을 말하면 왼쪽 사이드바 팔레트 색이 바뀌는 실행 화면",
  });
  const rx = M.L + w2 + 0.45;
  const rw = M.R - rx;
  d.badge(s, "최종 완성작 미리보기", { x: rx, y: y2 + 0.08, tone: "blue" });
  d.txt(s, "기분을 말하면 왼쪽 사이드바 팔레트 색이 바뀌는 ‘내 감정을 알아주는 챗봇’", { x: rx, y: y2 + 0.5, w: rw, h: 0.68, size: 15, color: K.slate });
  d.txt(
    s,
    [{ t: "파이썬 함수가 ==화면==이 되고," }, { t: "기억이 ==대화==가 되고," }, { t: "도구가 ==행동==이 됩니다." }],
    { x: rx, y: y2 + 1.36, w: rw, h: 1.5, size: 22.5, bold: true, color: K.ink, lh: 1.32 }
  );
  s.addNotes(
    "[S1-02 전체 로드맵] 핵심 문구: 파이썬 함수가 화면이 되고, 기억이 대화가 되고, 도구가 행동이 됩니다.\n" +
      "자리 표시 S1(정적 도해): 4단계 제작 로드맵. 단계별 진행 구조와 현재 차시 위치 표시(현재 구간: 01 카운터: 기억하기). 지금 만드는 코드가 최종 결과물의 어느 부품인지 위치 감각을 준다.\n" +
      `자리 표시 R1(녹화 영상): 완성 챗봇 데모. 이미 있는 파일 ${MEDIA}/r1-demo.mp4`
  );
}

// ═════════ S1-03 VS Code 설치 ═════════
{
  const s = d.slide("S1-03", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 1단계: VS Code 설치와 한국어 설정",
    title: "코드를 쓰고 터미널을 여는 작업대, VS Code를 설치합니다",
    subtitle: "기본 선택 사항 그대로 끝까지 설치합니다. 관리자 권한은 필요 없습니다.",
  });
  const h1 = 0.95;
  d.box(s, { x: M.L, y: T, w: M.W, h: h1, fill: K.surface });
  const bw = d.badge(s, "다운로드 주소", { x: M.L + 0.28, y: T + (h1 - px(28)) / 2, tone: "blue" });
  d.txt(s, [{ t: [{ text: "https://code.visualstudio.com/", options: { fontSize: 25, fontFace: MONO, bold: true, color: K.ink } }] }], { x: M.L + 0.28 + bw + 0.3, y: T, w: 8.5, h: h1, valign: "middle", wrap: false });

  const y2 = T + h1 + 0.22;
  const lw = 6.4;
  const gap = 0.16;
  d.step(s, { no: 1, x: M.L, y: y2, w: lw, h: 1.05, main: "위 주소에서 설치 파일을 받아 **기본 선택 사항 그대로 끝까지 설치**", sub: "관리자 권한 불필요" });
  d.step(s, { no: 2, x: M.L, y: y2 + 1.05 + gap, w: lw, h: 1.3, main: "**한국어 언어 팩** 알림 클릭 후 재시작", sub: ["알림이 안 뜨면 `Ctrl + Shift + P` →", "`Configure Display Language` → `한국어(ko)` 선택"] });
  const y3 = y2 + 1.05 + 1.3 + gap * 2;
  d.callout(s, { tone: "yellow", label: "안내", x: M.L, y: y3, w: lw, h: B - y3, size: 13.5, gap: 2, body: ["영어 메뉴 그대로 따라와도 기능은 똑같습니다.", "(`File` → `Open Folder`, `Terminal` → `New Terminal`)"] });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "video", id: "R3", x: rx, y: y2, w: M.R - rx, h: B - y2,
    title: "윈도우 실제 화면: VS Code 설치",
    desc: "설치 파일 실행부터 한국어 언어 팩 알림까지",
    note: "윈도우 리허설 때 촬영 · S1-05까지 이어서 사용",
  });
  s.addNotes(
    "[S1-03 환경 설정 1단계] 설치 단계 번호는 README ‘개발 환경 설정’의 1~4단계와 같다.\n" +
      "자리 표시 R3(녹화 영상): 환경 설정 1~2단계 윈도우 실제 화면(VS Code 설치, ZIP 압축 풀기, 폴더 열기). 윈도우 리허설 때 직접 촬영. S1-05까지 이어서 쓴다."
  );
}

// ═════════ S1-04 ZIP 받아 압축 풀기 ═════════
{
  const s = d.slide("S1-04", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 2단계: 프로젝트 내려받기 — ZIP 받아 압축 풀기",
    title: "수업 프로젝트 파일을 projects 폴더에 풀어 둡니다",
    subtitle: "깃허브에서 ZIP으로 받아 `C:\\projects`에 풉니다.",
  });
  const h1 = 0.8;
  d.step(s, { no: 1, x: M.L, y: T, w: M.W, h: h1, main: "저장소 접속: `https://github.com/safecorners/streamlit-chatbot` → 초록색 **Code** → **Download ZIP**" });
  const y2 = T + h1 + 0.18;
  const lw = 6.55;
  const gap = 0.18;
  const hA = 1.08, hB = 1.12;
  d.step(s, { no: 2, x: M.L, y: y2, w: lw, h: hA, main: ["`streamlit-chatbot-main.zip` 우클릭 → **모두 압축 풀기** →", "경로를 반드시 `C:\\projects`로 바꾸어 압축 해제"] });
  d.callout(s, {
    tone: "orange", label: "주의", x: M.L, y: y2 + hA + gap, w: lw, h: hB, gap: 2,
    body: [{ t: "**바탕화면·문서 폴더에는 두지 마세요!**", size: 15 }, { t: "OneDrive가 가상환경 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있습니다", size: 13.5, color: K.slate }],
  });
  const y3 = y2 + hA + hB + gap * 2;
  d.placeholder(s, {
    kind: "static", id: "S2(일부)", x: M.L, y: y3, w: lw, h: B - y3,
    title: "피해야 할 경로 vs 권장 경로",
    desc: ["피할 곳: 바탕화면·문서 (OneDrive 동기화)", "권장: `C:\\projects\\streamlit-chatbot-main`"],
  });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "motion", id: "M6", x: rx, y: y2, w: M.R - rx, h: B - y2,
    title: "ZIP 폴더 한 겹과 두 겹",
    name: "`unzip-folders`",
    desc: ["대상 폴더를 `C:\\projects`로 바꾸고 풀면 한 겹,", "그대로 풀면 두 겹"],
    note: "녹화 R3(압축 풀기 윈도우 화면)도 이 자리에 함께 씀",
  });
  s.addNotes(
    "[S1-04 환경 설정 2단계]\n" +
      "말로: C:\\Users\\내이름 대신 C:\\projects에 푸는 까닭 = 사용자 이름이 한글이거나 공백이 있으면 경로를 제대로 읽지 못하는 도구가 있음. 압축 풀기 창에 경로를 적으면 projects 폴더가 저절로 생김(윈도우 리허설에서 확인).\n" +
      "자리 표시 M6(모션 도해 unzip-folders): 요소 = streamlit-chatbot-main.zip, 압축 풀기 창의 대상 폴더, 풀린 폴더 구조, VS Code 탐색기. 동작 = 대상 폴더를 C:\\projects로 바꾸고 풀면 한 겹(streamlit-chatbot-main 안에 바로 README.md·pyproject.toml), 바꾸지 않고 풀면 같은 이름의 폴더가 두 겹. 핵심 문구 = README.md와 pyproject.toml이 바로 보이는 폴더를 엽니다.\n" +
      `이미 있는 파일 ${MEDIA}/unzip-folders-a.mp4 (전체: unzip-folders.mp4)\n` +
      "자리 표시 S2(일부, 정적 도해): 피해야 할 경로(바탕화면·문서의 OneDrive 동기화 충돌) vs 권장 경로(C:\\projects\\streamlit-chatbot-main).\n" +
      "녹화 R3(압축 풀기 화면)은 윈도우 리허설 때 촬영."
  );
}

// ═════════ S1-05 폴더 열기와 터미널 켜기 ═════════
{
  const s = d.slide("S1-05", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 2단계(이어서)",
    title: "VS Code로 폴더 열기와 터미널 켜기",
    subtitle: "`README.md`와 `pyproject.toml`이 바로 보이는 폴더를 엽니다.",
    checkpoint: "①",
  });
  const lw = 6.95;
  const gap = 0.105;
  const hs = [1.46, 1.06, 1.06, 0.98];
  const items = [
    { main: ["**[파일(File)]** → **[폴더 열기(Open Folder)]** →", "`streamlit-chatbot-main` 선택"], sub: ["폴더가 두 겹이면 `README.md`와 `pyproject.toml`이", "바로 보이는 안쪽 폴더 선택"] },
    { main: "폴더 작성자 신뢰 창 → **신뢰한다(Yes, I trust the authors)** 선택", sub: "위쪽에 제한 모드 띠가 보이면 신뢰로 변경" },
    { main: "권장 확장 설치 알림 → **설치(Install)** 클릭", sub: "Python 확장 등 자동 설치" },
    { main: ["터미널 열기: `Ctrl + ¬`", "또는 **[터미널(Terminal)]** → **[새 터미널(New Terminal)]**"] },
  ];
  let y = T;
  items.forEach((it, i) => {
    d.step(s, { no: i + 1, x: M.L, y, w: lw, h: hs[i], ...it });
    y += hs[i] + gap;
  });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  const hc = 1.4;
  d.placeholder(s, {
    kind: "motion", id: "M6", x: rx, y: T, w: rw, h: H - hc - 0.2,
    title: "폴더가 두 겹일 때 여는 곳",
    name: "`unzip-folders` · 이어서",
    desc: "`README.md`가 보이는 안쪽 폴더 열기",
    note: "녹화 R3(폴더 열기 윈도우 화면)도 이 자리에 함께 씀",
  });
  d.callout(s, { tone: "green", label: "전원 확인 ①", stack: true, x: rx, y: B - hc, w: rw, h: hc, body: "왼쪽 탐색기(Explorer)에 `README.md`와 `pyproject.toml`이 바로 보이나요?" });
  s.addNotes(
    "[S1-05 환경 설정 2단계(이어서)] 체크포인트 ①: 왼쪽 탐색기(Explorer)에 README.md와 pyproject.toml이 바로 보이는지 전원 확인.\n" +
      "자리 표시 M6(모션 도해 unzip-folders, 이어서): 폴더가 두 겹일 때 README.md가 보이는 안쪽 폴더를 여는 장면. 핵심 문구 = README.md와 pyproject.toml이 바로 보이는 폴더를 엽니다.\n" +
      `이미 있는 파일 ${MEDIA}/unzip-folders-b.mp4\n` +
      "녹화 R3(폴더 열기 화면)은 윈도우 리허설 때 촬영."
  );
}

// ═════════ S1-06 uv 설치 ═════════
{
  const s = d.slide("S1-06", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 3단계: uv 설치",
    title: "파이썬과 라이브러리를 한 번에 맞춰 주는 `uv`를 설치합니다",
    subtitle: "VS Code 하단 터미널에 아래 명령을 입력합니다.",
    checkpoint: "②",
  });
  const h1 = 1.2;
  d.terminal(s, { x: M.L, y: T, w: M.W, h: h1, label: "3단계 · uv 설치", makes: "uv", cmds: ['powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"'] });
  const y2 = T + h1 + 0.2;
  const lw = 6.45;
  const gap = 0.18;
  const hA = 1.0, hB = 1.05;
  d.callout(s, {
    tone: "red", label: "필수", x: M.L, y: y2, w: lw, h: hA, gap: 2,
    body: [{ t: "설치가 끝나면 **VS Code 창을 완전히 닫았다가(X) 다시 켭니다!**", size: 15 }, { t: "새 터미널만 열면 `uv`를 찾지 못합니다", size: 13.5, color: K.slate }],
  });
  d.terminal(s, { x: M.L, y: y2 + hA + gap, w: lw, h: hB, label: "다시 켠 뒤 확인", makesLabel: "성공하면", makes: "버전 번호 출력", cmds: ["uv --version"] });
  const y3 = y2 + hA + hB + gap * 2;
  d.callout(s, { tone: "green", label: "전원 확인 ②", x: M.L, y: y3, w: lw, h: B - y3, body: "`uv` 버전 번호가 출력되나요?" });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "motion", id: "M5", x: rx, y: y2, w: M.R - rx, h: B - y2,
    title: "터미널 명령 흐름 (앞부분)",
    name: "`setup-terminal`",
    desc: ["uv 설치 → VS Code를 완전히 껐다 켜기", "→ `uv --version`"],
    note: "명령 하나에 준비물 하나가 생깁니다 · S1-07까지 이어서 사용",
  });
  s.addNotes(
    "[S1-06 환경 설정 3단계] 체크포인트 ②: uv 버전 번호가 출력되는지 전원 확인. 설치 뒤 VS Code 창을 완전히 닫았다가 다시 켜야 한다(새 터미널만 열면 uv를 찾지 못함).\n" +
      "자리 표시 M5(모션 도해 setup-terminal): 요소 = VS Code 터미널, 차례로 입력하는 명령(uv 설치 → uv --version → uv python install → uv sync → uv run streamlit run app.py), 명령마다 생기는 것(uv, 파이썬 3.12, .venv, 브라우저 화면). 동작 = 명령을 하나 입력할 때마다 그 명령이 만든 것이 하나씩 쌓인다. uv 설치와 uv --version 사이에 ‘VS Code를 완전히 껐다 켜기’가 끼어든다. 핵심 문구 = 명령 하나에 준비물 하나가 생깁니다.\n" +
      `이미 있는 파일 ${MEDIA}/setup-terminal-a.mp4 (전체: setup-terminal.mp4)`
  );
}

// ═════════ S1-07 파이썬 3.12 설치와 의존성 설치 ═════════
{
  const s = d.slide("S1-07", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 3단계(이어서)·4단계: 파이썬 3.12 설치와 의존성 설치",
    title: "명령어 두 줄로 모두의 노트북을 똑같은 환경으로 맞춥니다",
    subtitle: "명령 하나에 준비물 하나가 생깁니다.",
    checkpoint: "③·④",
  });
  const lw = 6.7;
  const gap = 0.18;
  const ht = 1.25;
  d.terminal(s, { x: M.L, y: T, w: lw, h: ht, label: "3단계(이어서) · 파이썬 설치", makes: "파이썬 3.12", cmds: ["uv python install"] });
  d.terminal(s, { x: M.L, y: T + ht + gap, w: lw, h: ht, label: "4단계 · 의존성 설치", makes: ".venv", cmds: ["uv sync"] });
  const y3 = T + (ht + gap) * 2;
  d.callout(s, {
    tone: "orange", label: "즉시 대처", stack: true, x: M.L, y: y3, w: lw, h: B - y3, gap: 8,
    body: [
      "`No pyproject.toml found` → 바깥 폴더를 연 상태입니다. `README.md`가 보이는 안쪽 폴더를 다시 여세요.",
      "인증서(`certificate`) 오류 → `uv sync --system-certs` 입력",
    ],
  });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  const hc = 1.5;
  d.placeholder(s, {
    kind: "motion", id: "M5", x: rx, y: T, w: rw, h: H - hc - 0.2,
    title: "터미널 명령 흐름 (뒷부분)",
    name: "`setup-terminal` · 이어서",
    desc: ["`uv python install` → 파이썬 3.12", "`uv sync` → `.venv`"],
  });
  d.callout(s, { tone: "green", label: "전원 확인 ③·④", stack: true, x: rx, y: B - hc, w: rw, h: hc, body: "`Installed Python 3.12.x` 확인 후 `uv sync`가 오류 없이 끝났나요?" });
  s.addNotes(
    "[S1-07 환경 설정 3단계(이어서)·4단계] 체크포인트 ③·④: Installed Python 3.12.x 확인 후 uv sync가 오류 없이 끝났는지 전원 확인.\n" +
      "즉시 대처: No pyproject.toml found → 바깥 폴더를 연 상태. README.md가 보이는 안쪽 폴더를 다시 연다. / 인증서(certificate) 오류 → uv sync --system-certs.\n" +
      "그 밖의 오류는 부록 S1-A1 표를 띄운다.\n" +
      `자리 표시 M5(모션 도해 setup-terminal, 이어서): uv python install → 파이썬 3.12, uv sync → .venv. 이미 있는 파일 ${MEDIA}/setup-terminal-b.mp4`
  );
}

// ═════════ S1-08 개념 브리지 ═════════
{
  const s = d.slide("S1-08", "CONTENT", SEC1);
  d.header(s, {
    kicker: "개념 브리지 · 설치를 기다리는 동안",
    title: "Streamlit과 `uv`는 어떻게 동작할까?",
    subtitle: "설치가 끝나기를 기다리는 동안 살펴봅니다.",
  });
  const gap = 0.17;
  const h1 = 1.55, h2 = 1.32, h3 = 0.6;
  const h4 = H - h1 - h2 - h3 - gap * 3;
  d.placeholder(s, {
    kind: "static", id: "S2(전체)", x: M.L, y: T, w: M.W, h: h1,
    title: "프로젝트 폴더 위치와 `uv` 가상환경 구조",
    desc: "프로젝트 설정(`pyproject.toml`, `uv.lock`) → 가상환경(`.venv`: 파이썬 3.12 + 패키지) → `uv run` 실행",
  });
  const y2 = T + h1 + gap;
  const cw = (M.W - G) / 2;
  const defs = [
    { label: "Streamlit", mono: false, body: "HTML·CSS·자바스크립트 없이 파이썬 코드만으로 대화형 웹 앱을 만드는 프레임워크" },
    { label: "uv", mono: true, body: "프로젝트 폴더 안에 독립된 `.venv` 환경을 만들고, `uv run`을 붙이면 별도 가상환경 활성화 없이 바로 그 파이썬으로 실행" },
  ];
  defs.forEach((df, i) => {
    const x = M.L + i * (cw + G);
    d.box(s, { x, y: y2, w: cw, h: h2 });
    const lw = df.mono ? 0.8 : 1.45;
    d.txt(s, [{ t: [{ text: df.label, options: { fontSize: 18, bold: true, color: K.ink, ...(df.mono ? { fontFace: MONO } : {}) } }] }], { x: x + 0.25, y: y2, w: lw, h: h2, valign: "middle" });
    d.txt(s, df.body, { x: x + 0.25 + lw, y: y2 + 0.06, w: cw - 0.5 - lw, h: h2 - 0.12, size: 15, valign: "middle", lh: 1.42 });
  });
  const y3 = y2 + h2 + gap;
  d.keyStrip(s, { x: M.L, y: y3, w: M.W, h: h3, label: "핵심", body: "누구의 노트북에서든 **똑같은 파이썬 환경**을 명령어 몇 줄로 맞춥니다." });
  // 화면 아래 명령 띠: S1-07의 명령 두 줄과 대처 두 줄
  const y4 = y3 + h3 + gap;
  d.box(s, { x: M.L, y: y4, w: M.W, h: h4, fill: HEX.darkCanvas, line: HEX.darkRing });
  const dx = M.L + 0.28;
  d.txt(s, [{ t: [{ text: "설치 명령", options: { fontSize: 11.5, bold: true, color: HEX.onDarkMuted } }] }], { x: dx, y: y4, w: 0.9, h: h4, valign: "middle" });
  d.txt(s, [{ t: [{ text: "uv python install", options: { fontSize: 13.5, fontFace: MONO, color: HEX.synCli } }] }, { t: [{ text: "uv sync", options: { fontSize: 13.5, fontFace: MONO, color: HEX.synCli } }] }], { x: dx + 0.95, y: y4, w: 2.2, h: h4, valign: "middle", lh: 1.45, wrap: false });
  const mx = dx + 0.95 + 2.2 + 0.25;
  d.txt(s, [{ t: [{ text: "막히면", options: { fontSize: 11.5, bold: true, color: HEX.kickerRose } }] }], { x: mx, y: y4, w: 0.7, h: h4, valign: "middle" });
  d.txt(
    s,
    ["`No pyproject.toml found` → `README.md`가 보이는 안쪽 폴더를 다시 열기", "인증서(`certificate`) 오류 → `uv sync --system-certs` 입력"],
    { x: mx + 0.75, y: y4, w: M.R - 0.28 - mx - 0.75, h: h4, size: 13.5, color: HEX.onDark, codeBg: null, codeColor: HEX.synCli, valign: "middle", lh: 1.45 }
  );
  s.addNotes(
    "[S1-08 개념 브리지] 설치가 덜 끝난 수강생이 명령을 놓치지 않도록, 아래 띠에 S1-07의 명령 두 줄과 대처 두 줄을 계속 띄워 둔다.\n" +
      "자리 표시 S2(전체, 정적 도해): 프로젝트 폴더 위치와 uv 가상환경 구조. 프로젝트 설정(pyproject.toml, uv.lock) → 가상환경(.venv 파이썬 3.12 + 패키지) → uv run 실행의 연결 관계. 바탕화면을 피하는 이유와 모든 명령 앞에 uv run을 붙이는 이유를 한눈에 이해시킨다."
  );
}

// ═════════ S1-09 첫 Streamlit 앱 실행 확인 ═════════
{
  const s = d.slide("S1-09", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 4단계(이어서): 첫 Streamlit 앱 실행 확인",
    title: "첫 웹 앱을 띄우고 풍선을 날려 봅시다!",
    subtitle: "명령 앞에 반드시 `uv run`을 붙입니다.",
    checkpoint: "⑤",
  });
  const lw = 6.7;
  const ht = 1.1;
  // 2026-12-10 사용자 요청: 실행 명령 상자는 맨 아래, 이름표는 "Streamlit 실행"(옛 이름표 "4단계(이어서) · 앱 실행", 단계 번호는 킥커에 있음)
  const gap = 0.15;
  const hs = [1.0, 1.0];
  const items = [
    { main: "첫 실행 시 터미널의 `Email:` 입력 안내 → **빈칸 그대로** **`Enter`**" },
    { main: "윈도우 방화벽 허용 창 → **허용**" },
    { main: ["브라우저가 자동으로 열리지 않으면 `http://localhost:8501`", "직접 접속 → `\"저를 눌러주세요!\"` 버튼 클릭"] },
  ];
  let y = T;
  items.forEach((it, i) => {
    const h = i < 2 ? hs[i] : B - ht - 0.2 - y;
    d.step(s, { no: i + 1, x: M.L, y, w: lw, h, ...it });
    y += h + gap;
  });
  d.terminal(s, { x: M.L, y: B - ht, w: lw, h: ht, label: "Streamlit 실행", makes: "브라우저 화면", cmds: ["uv run streamlit run app.py"] });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  const hc = 1.4;
  d.placeholder(s, {
    kind: "video", id: "R2", x: rx, y: T, w: rw, h: H - hc - 0.2,
    title: "실행 확인: 풍선이 날아가는 화면",
    desc: "`app.py`에서 `\"저를 눌러주세요!\"` 버튼을 누르면 풍선이 날아가는 화면",
  });
  d.callout(s, { tone: "green", label: "전원 확인 ⑤", stack: true, x: rx, y: B - hc, w: rw, h: hc, body: "브라우저에 화면이 뜨고 버튼을 누르면 풍선이 날아가나요?" });
  s.addNotes(
    "[S1-09 환경 설정 4단계(이어서)] 체크포인트 ⑤: 브라우저에 화면이 뜨고 버튼을 누르면 풍선이 날아가는지 전원 확인.\n" +
      `자리 표시 R2(녹화 영상): app.py에서 버튼을 누르면 풍선이 날아가는 화면. 이미 있는 파일 ${MEDIA}/r2-balloons.mp4`
  );
}

// ═════════ S1-10 Always rerun 켜기 ═════════
{
  const s = d.slide("S1-10", "CONTENT", SEC1);
  d.header(s, {
    kicker: "환경 설정 · 서버를 끄지 않고 실습하는 준비",
    title: "코드를 저장할 때마다 화면이 자동으로 바뀌게 만듭니다",
    subtitle: "서버를 켜 둔 채 `Always rerun`을 켭니다.",
  });
  const gap = 0.17;
  const h3 = 0.88, h2 = 0.62;
  const h1 = H - h2 - h3 - gap * 2;
  const lw = 7.45;
  const sg = 0.1;
  const hA = 1.5;
  const hB = (h1 - hA - sg * 2) / 2;
  d.step(s, { no: 1, x: M.L, y: T, w: lw, h: hA, main: ["왼쪽 탐색기에서 `app.py` 클릭 →", "오른쪽 아래 상태 표시줄에 `('.venv': venv)`가 보이는지 확인"], sub: ["안 보이면 `Ctrl + Shift + P` →", "`Python: Select Interpreter` → `.venv` 선택"] });
  d.step(s, { no: 2, x: M.L, y: T + hA + sg, w: lw, h: hB, main: "`app.py`의 `\"안녕하세요.\"` 글자를 고치고 `Ctrl + S` 저장" });
  d.step(s, { no: 3, x: M.L, y: T + hA + hB + sg * 2, w: lw, h: hB, main: "브라우저 오른쪽 위에 나타난 **`Always rerun`** 클릭" });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "capture", x: rx, y: T, w: M.R - rx, h: h1,
    title: "`Always rerun` 확대 화면",
    desc: ["저장한 뒤 브라우저 오른쪽 위에 나타나는", "Rerun · Always rerun 단추"],
  });
  const y2 = T + h1 + gap;
  d.keyStrip(s, { x: M.L, y: y2, w: M.W, h: h2, body: "이제 2차시 에코봇까지는 **터미널을 건드리지 않고**, `app.py`만 고쳐 저장(`Ctrl + S`)하며 바로 결과를 확인합니다!" });
  d.callout(s, {
    tone: "orange", label: "주의", x: M.L, y: y2 + h2 + gap, w: M.W, h: h3, size: 13.5,
    body: "`Always rerun`은 지금 열린 탭에만 적용됩니다. 저장했는데 화면이 그대로면 브라우저 오른쪽 위에서 `Always rerun`을 다시 누릅니다 (새로고침·새 탭·서버 재시작 뒤).",
  });
  s.addNotes(
    "[S1-10 Always rerun 켜기] 이후 2차시 에코봇까지는 서버 재시작 없이 app.py 하나를 계속 고쳐 쓴다. Always rerun은 지금 열린 탭에만 적용되므로 새로고침(F5)·새 탭·서버 재시작 뒤에는 다시 눌러야 한다.\n" +
      `자리 표시(화면 캡처): Always rerun 확대 화면. 이미 있는 파일 ${MEDIA}/always-rerun.png`
  );
}

// ═════════ 구간 오프너 2 ═════════
d.opener(SEC2, 2);

// ═════════ S1-11 파이썬 함수가 곧 웹 화면 부품 ═════════
const APP_PY = ["import streamlit as st", "", 'st.title("Streamlit")', "", 'st.text("안녕하세요.")', "", 'if st.button("저를 눌러주세요!"):', "    st.balloons()"];
{
  const s = d.slide("S1-11", "CONTENT", SEC2);
  d.header(s, { kicker: "직접 작성: app.py · Streamlit 기본 사용법", title: "파이썬 함수가 곧 웹 화면 부품입니다" });
  const h2 = 0.66;
  const h1 = H - h2 - 0.22;
  const lw = 5.75;
  d.code(s, { x: M.L, y: T, w: lw, h: h1, file: "app.py", lines: APP_PY, size: 16.5, name: "코드 app.py" });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "static", id: "S3", x: rx, y: T, w: M.R - rx, h: h1,
    title: "파이썬 함수 ↔ 웹 화면 1:1 대응도",
    desc: "`st.title` · `st.text` · `st.button` · `st.balloons` 호출과 브라우저에 그려진 화면 요소를 하나씩 잇기",
    note: "위에서 아래로 적은 함수 호출이 곧 화면 구성",
  });
  d.keyStrip(s, { x: M.L, y: B - h2, w: M.W, h: h2, label: "핵심", body: "HTML 없이 파이썬 함수를 **위에서 아래로 부른 순서 그대로** 웹 화면이 됩니다." });
  s.addNotes(
    "[S1-11 직접 작성: app.py] 서버를 켜 둔 채(Always rerun) app.py를 직접 고쳐 타이핑하는 구간의 시작.\n" +
      "자리 표시 S3(정적 도해): 파이썬 함수 ↔ 웹 화면 1:1 대응도. app.py의 함수 호출(st.title, st.text, st.button, st.balloons)과 실제 브라우저에 그려진 각 화면 요소 사이의 1:1 대응 관계. 위에서 아래로 적은 파이썬 함수 호출이 곧 화면 구성임을 보여 준다."
  );
}

// ═════════ S1-12 미션 ═════════
{
  const s = d.slide("S1-12", "CONTENT", SEC2);
  d.header(s, {
    kicker: "직접 작성: app.py · 미션",
    title: "제목과 인사말을 내 이름으로 바꿔 보세요",
    subtitle: "문자열을 바꾸고 `Ctrl + S`로 저장하면 화면에 바로 반영됩니다.",
  });
  const h2 = 1.25;
  const h1 = H - h2 - 0.24;
  const lw = 6.3;
  d.code(s, { x: M.L, y: T, w: lw, h: h1, file: "app.py", lines: APP_PY, focus: [3, 5, 7], size: 15, name: "코드 app.py" });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  d.box(s, { x: rx, y: T, w: rw, h: h1, fill: TINT.green.bg, line: null, radius: R.xl });
  d.badge(s, "미션", { x: rx + 0.3, y: T + 0.3, tone: "green", fill: HEX.canvas });
  d.txt(
    s,
    [
      { t: "문자열을 자유롭게 바꾸고 `Ctrl + S`로 자동 반영 확인", size: 16.5, bold: true, color: K.ink },
      { t: "`st.title(...)`  제목", size: 15, gap: 12 },
      { t: "`st.text(...)`  인사말", size: 15, gap: 5 },
      { t: "`st.button(...)`  버튼 글자", size: 15, gap: 5 },
    ],
    { x: rx + 0.3, y: T + 0.3 + px(28) + 0.2, w: rw - 0.6, h: h1 - 0.3 - px(28) - 0.4, codeBg: HEX.canvas, lh: 1.45 }
  );
  d.callout(s, {
    tone: "blue", label: "다음 단계", x: M.L, y: B - h2, w: M.W, h: h2, size: 16.5,
    body: "버튼을 누를 때만 왜 `if st.button(...):` 안쪽의 풍선이 날아갈까요? 이제 숫자를 세는 카운터를 만들어 보겠습니다.",
  });
  s.addNotes("[S1-12 미션] st.title(...), st.text(...), st.button(...) 안의 문자열을 자유롭게 바꾸고 Ctrl + S로 자동 반영을 확인한다. 다음 단계 연결 질문으로 카운터로 넘어간다.");
}

// ═════════ 구간 오프너 3 ═════════
d.opener(SEC3, 3);

// ═════════ S1-13 라이브코딩 1: 카운터 ═════════
{
  const s = d.slide("S1-13", "CONTENT", SEC3);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 1",
    title: "`app.py`를 고쳐 버튼 카운터를 직접 작성해 봅시다",
    subtitle: "버튼을 누르면 숫자가 올라가는 카운터?",
  });
  const h2 = 0.56;
  const h1 = H - h2 - 0.2;
  const lw = 6.75;
  d.code(s, {
    x: M.L, y: T, w: lw, h: h1, file: "app.py", size: 16.5, name: "코드 app.py",
    lines: ["import streamlit as st", "", "count = 0", "", 'if st.button("더하기"):', "    count += 1", "", 'st.write("카운트:", count)'],
  });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  d.box(s, { x: rx, y: T, w: rw, h: h1 });
  d.badge(s, "실행 확인", { x: rx + 0.3, y: T + 0.3, tone: "blue" });
  d.txt(s, "브라우저에서 `\"더하기\"` 버튼을 여러 번 눌러 보기", { x: rx + 0.3, y: T + 0.78, w: rw - 0.6, h: 0.7, size: 15 });
  d.txt(s, [{ t: [{ text: "카운트: ", options: { fontSize: 24, bold: true, color: K.slate } }, { text: "1", options: { fontSize: 54, bold: true, color: K.crimson } }], lh: 1.2 }], { x: rx + 0.3, y: T + 1.5, w: rw - 0.6, h: 1.2, valign: "middle" });
  const sh = 0.78;
  d.box(s, { x: rx + 0.3, y: T + h1 - 0.3 - sh, w: rw - 0.6, h: sh, fill: TINT.red.bg, line: null, radius: R.lg });
  d.txt(s, "아무리 눌러도 카운트가 `1`에서 멈춤!", { x: rx + 0.5, y: T + h1 - 0.3 - sh, w: rw - 1.0, h: sh, size: 16.5, bold: true, color: HEX.kickerRed, boldColor: HEX.kickerRed, codeBg: HEX.canvas, valign: "middle" });
  d.box(s, { x: M.L, y: B - h2, w: M.W, h: h2, fill: K.surface, radius: R.lg });
  d.txt(s, "`app.py` 덮어쓰기 후 `Ctrl + S`  ·  참고 정답: `examples/01_counter/inmemory_counter.py`", { x: M.L + 0.25, y: B - h2, w: M.W - 0.5, h: h2, size: 13.5, color: K.slate, codeBg: HEX.canvas, valign: "middle" });
  s.addNotes("[S1-13 라이브코딩 1] app.py를 덮어쓰고 Ctrl + S. 참고 정답: examples/01_counter/inmemory_counter.py. 실행 확인: “더하기” 버튼을 여러 번 눌러도 카운트가 1에서 멈춘다.");
}

// ═════════ S1-14 원리 해부: 스크립트 전체 재실행 ═════════
{
  const s = d.slide("S1-14", "CONTENT", SEC3);
  d.header(s, {
    kicker: "원리 해부 · 반응형 프로그래밍",
    title: "왜 숫자가 1에서 멈출까? — 스크립트 전체 재실행",
    subtitle: "버튼을 누르면 스크립트를 첫 줄부터 다시 읽습니다. 일반 변수는 매번 0으로 돌아갑니다.",
  });
  const h1 = H;
  const lw = 5.95;
  d.placeholder(s, {
    kind: "motion", id: "M1 1막", x: M.L, y: T, w: lw, h: h1,
    title: "왜 카운트가 1에서 멈출까?",
    name: "`rerun-variable`",
    desc: ["버튼을 누를 때마다 실행 흐름이 첫 줄 `count = 0`을", "다시 지나며 `0 → 1`이 되풀이됨"],
    note: "핵심 문구: 버튼을 누르면 첫 줄부터 다시 실행되어 일반 변수는 0으로 돌아갑니다.",
  });
  const rx = M.L + lw + G;
  const rw = M.R - rx;
  const sg = 0.1;
  const sh = (h1 - sg * 3) / 4;
  [
    ["버튼을 누르면 Streamlit은 스크립트", "**전체를 맨 위 첫 줄부터** 다시 실행합니다."],
    "`count = 0`이 다시 실행되어 숫자가 매번 `0`으로 돌아갑니다.",
    ["방금 눌린 실행에서만 `st.button(\"더하기\")`가", "`True`가 되어 `1`이 더해집니다."],
    "다시 눌러도 똑같이 `0 → 1`이 반복됩니다.",
  ].forEach((main, i) => d.step(s, { no: i + 1, x: rx, y: T + i * (sh + sg), w: rw, h: sh, main, size: 16 }));
  s.addNotes(
    "[S1-14 원리 해부]\n" +
      "자리 표시 M1 1막(모션 도해 rerun-variable): 요소 = 카운터 코드 4줄(실행 위치 표시), 일반 변수 count, ‘더하기’ 버튼과 출력 숫자. 동작 = 버튼을 두 번 누를 때마다 실행 흐름이 첫 줄 count = 0을 다시 지나며 숫자가 1 → 0 → 1로 초기화된다. 핵심 문구 = 버튼을 누르면 첫 줄부터 다시 실행되어 일반 변수는 0으로 돌아갑니다.\n" +
      `이미 있는 파일 ${MEDIA}/rerun-variable.mp4`
  );
}

// ═════════ S1-15 라이브코딩 2: st.session_state ═════════
{
  const s = d.slide("S1-15", "CONTENT", SEC3);
  d.header(s, {
    kicker: "직접 작성: app.py · 라이브코딩 2",
    title: "재실행을 버티는 저장소, `st.session_state`",
    subtitle: "처음 한 번만 만들어 `st.session_state`에 두면, 재실행해도 값이 남아 있습니다.",
  });
  const hRef = 0.3;
  const h1 = H - hRef - 0.1;
  const lw = 8.2;
  d.code(s, {
    x: M.L, y: T, w: lw, h: h1, file: "app.py", right: "바뀌는 줄을 노랗게 표시", focus: [3, 4, 5, 8, 10], size: 13.5, lh: 2, name: "코드 app.py",
    lines: [
      "import streamlit as st",
      "",
      "# 변경 ①: 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기",
      'if "count" not in st.session_state:',
      "    st.session_state.count = 0",
      "",
      'if st.button("더하기"):',
      "    st.session_state.count += 1  # 변경 ②: 저장소 값 1 증가",
      "",
      'st.write("카운트:", st.session_state.count)  # 변경 ③: 저장소 값 출력',
    ],
  });
  d.txt(s, "참고 정답: `examples/01_counter/session_counter.py`", { x: M.L, y: T + h1 + 0.1, w: lw, h: hRef, size: 13.5, color: K.slate, valign: "middle" });
  const rx = M.L + lw + G;
  d.placeholder(s, {
    kind: "motion", id: "M1 2막", x: rx, y: T, w: M.R - rx, h: h1 + 0.1 + hRef,
    title: "재실행해도 남는 값",
    name: "`rerun-session-state`",
    desc: "두 번째 실행부터 초기화 줄을 건너뛰어 `1 → 2 → 3`으로 쌓임",
  });
  s.addNotes(
    "(말로) 카운터 코드에서 세 군데만 바꿉니다.\n" +
    "[S1-15 라이브코딩 2] 바뀌는 3곳: ① 아직 저장소에 없을 때(맨 처음 한 번만) 0으로 만들기 ② 저장소 값 1 증가 ③ 저장소 값 출력. 참고 정답: examples/01_counter/session_counter.py\n" +
      "자리 표시 M1 2막(모션 도해 rerun-session-state): if \"count\" not in st.session_state: 조건 덕분에 두 번째 실행부터 초기화 줄을 건너뛰고 숫자가 1 → 2 → 3으로 누적된다. 핵심 문구 = st.session_state에 둔 값은 재실행해도 사라지지 않습니다.\n" +
      `이미 있는 파일 ${MEDIA}/rerun-session-state.mp4`
  );
}

// ═════════ S1-16 실험과 확인 ═════════
{
  const s = d.slide("S1-16", "CONTENT", SEC3);
  d.header(s, {
    kicker: "실험과 확인 · 직접 확인 2가지",
    title: "언제까지 기억하고 언제 지워질까?",
    subtitle: "카운터를 몇 번 올려 둔 뒤 두 가지를 직접 해 봅니다.",
  });
  const gap = 0.22;
  const h2 = 0.7, h3 = 1.08;
  const h1 = H - h2 - h3 - gap * 2;
  const cw = (M.W - G) / 2;
  const cards = [
    { no: 1, title: "브라우저 새로고침(`F5`)", body: "새 세션이 시작되므로 카운트가 `0`으로 돌아감", result: "카운트 → 0", tone: "red" },
    { no: 2, title: "새 탭에서 `http://localhost:8501` 열기", body: "먼저 열어 둔 탭 숫자는 그대로 남고, 새 탭은 `0`부터 따로 셈", result: "탭마다 따로", tone: "blue" },
  ];
  cards.forEach((c, i) => {
    const x = M.L + i * (cw + G);
    d.box(s, { x, y: T, w: cw, h: h1 });
    const bs = px(44);
    s.addText([{ text: String(c.no), options: { fontSize: 18, bold: true, color: TINT.blue.fg } }], { shape: d.shapes.round, rectRadius: R.lg, x: x + 0.3, y: T + 0.3, w: bs, h: bs, fill: { color: TINT.blue.bg }, line: { type: "none" }, margin: 0, align: "center", valign: "middle" });
    d.badge(s, c.result, { right: x + cw - 0.3, y: T + 0.3 + (bs - px(28)) / 2, tone: c.tone });
    d.txt(s, [{ t: c.title, size: 18, bold: true, color: K.ink }, { t: c.body, size: 15, gap: 8 }], { x: x + 0.3, y: T + 0.3 + bs + 0.2, w: cw - 0.6, h: h1 - 0.3 - bs - 0.2 - 0.2, lh: 1.42 });
  });
  const y2 = T + h1 + gap;
  d.keyStrip(s, { x: M.L, y: y2, w: M.W, h: h2, label: "세션(Session)", body: "브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위" });
  d.callout(s, {
    tone: "orange", label: "실험 뒤 할 일", x: M.L, y: y2 + h2 + gap, w: M.W, h: h3,
    body: "새 탭은 닫고 원래 탭으로 돌아옵니다. 새로고침으로 `Always rerun`도 풀렸으므로, 다음에 저장했을 때 화면이 그대로면 오른쪽 위 `Always rerun`을 다시 누릅니다.",
  });
  s.addNotes("[S1-16 실험과 확인] 수강생 직접 확인 2가지: ① 새로고침(F5) → 새 세션이 시작되어 카운트가 0 ② 새 탭 → 먼저 열어 둔 탭 숫자는 그대로, 새 탭은 0부터 따로. 세션(Session) = 브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위. 실험 뒤에는 새 탭을 닫고 원래 탭으로 돌아오며, Always rerun이 풀렸는지 확인한다.");
}

// ═════════ S1-17 1차시 핵심 요약 ═════════
{
  const s = d.slide("S1-17", "DARK", SEC3);
  s.addText("정리 · 1차시 핵심 요약", { placeholder: "kicker" });
  s.addText(
    [
      { text: "Streamlit은 매번 ", options: { lineSpacing: 42 } },
      { text: "처음부터 다시", options: { color: HEX.kickerRose } },
      { text: " 그립니다.", options: { breakLine: true } },
      { text: "남겨 둘 값만 ", options: { lineSpacing: 42 } },
      { text: "st.session_state", options: { fontFace: MONO, color: HEX.synCli } },
      { text: "에 담습니다." },
    ],
    { placeholder: "title" }
  );
  const x0 = PANEL.x + PANEL.padX;
  const w0 = PANEL.w - PANEL.padX * 2;
  const yc = 2.95;
  const hc = 1.72;
  const cw = 7.3;
  d.code(s, { x: x0, y: yc, w: cw, h: hc, file: "기억할 핵심 패턴 두 줄", numbers: false, size: 20, border: true, lines: ['if "이름" not in st.session_state:', "    st.session_state.이름 = 초기값"], name: "코드 핵심 패턴" });
  // 초기값: 1차시 0 → 2차시 []
  const ax = x0 + cw + 0.3;
  const aw = (w0 - cw - 0.3 - 0.5) / 2;
  [
    { label: "1차시 · 카운터", value: "0", sub: "초기값에 숫자" },
    { label: "2차시 · 대화 기록", value: "[]", sub: "초기값에 빈 리스트" },
  ].forEach((c, i) => {
    const x = ax + i * (aw + 0.5);
    d.box(s, { x, y: yc, w: aw, h: hc, fill: HEX.codeBg, line: HEX.darkRing });
    d.txt(s, [{ t: [{ text: c.label, options: { fontSize: 11.5, bold: true, color: HEX.onDarkMuted } }], align: "center" }], { x, y: yc + 0.18, w: aw, h: 0.26, valign: "middle" });
    d.txt(s, [{ t: [{ text: c.value, options: { fontSize: 36, bold: true, fontFace: MONO, color: i === 0 ? HEX.onDark : HEX.synLit } }], align: "center", lh: 1.15 }], { x, y: yc + 0.46, w: aw, h: 0.72, valign: "middle" });
    d.txt(s, [{ t: [{ text: c.sub, options: { fontSize: 13.5, color: HEX.onDarkMuted } }], align: "center" }], { x, y: yc + 1.2, w: aw, h: 0.32, valign: "middle" });
  });
  d.txt(s, [{ t: [{ text: "→", options: { fontSize: 22.5, bold: true, color: HEX.steel } }], align: "center" }], { x: ax + aw, y: yc, w: 0.5, h: hc, valign: "middle" });
  // 2차시 예고
  const yp = yc + hc + 0.5;
  const bw = d.badge(s, "2차시 예고", { x: x0, y: yp + 0.03, fill: HEX.codeBg, color: HEX.kickerRose, line: HEX.darkRing });
  d.txt(s, "숫자(`0`) 대신 빈 리스트(`[]`)를 넣어 두면 지금까지 나눈 대화를 차곡차곡 담아 둘 수 있습니다!", { x: x0 + bw + 0.2, y: yp - 0.08, w: w0 - bw - 0.2, h: 0.55, size: 16.5, color: HEX.onDark, codeBg: null, codeColor: HEX.synCli, valign: "middle" });
  s.addNotes("[S1-17 1차시 핵심 요약] 기억할 핵심 패턴 두 줄: if \"이름\" not in st.session_state: / st.session_state.이름 = 초기값. 2차시 예고: 숫자(0) 대신 빈 리스트([])를 넣어 두면 지금까지 나눈 대화를 차곡차곡 담아 둘 수 있다.");
}

// ═════════ S1-A1 부록: 오류 빠른 해결 ═════════
{
  const s = d.slide("S1-A1", "CONTENT", SECA);
  d.header(s, { kicker: "부록 · 필요할 때 띄우는 참고 표", title: "환경 설정 중 자주 나는 오류 빠른 해결" });
  const rows = [
    ["VS Code 메뉴가 영어로 나옴", "`Ctrl + Shift + P` → `Configure Display Language` → 한국어 고르기 (영어 화면 그대로 써도 됨)"],
    ["터미널이 열리지 않거나 창 위쪽에 제한 모드(`Restricted Mode`) 띠가 보임", "띠에서 폴더를 신뢰하도록 바꾸기"],
    ["`uv`를 찾을 수 없음", "VS Code를 완전히 껐다 다시 켜기"],
    ["uv 설치 명령이 막히거나 다운로드 오류가 남", "강사에게 알리기 (강사는 README 참고 링크의 윈도우 uv 설치 안내에서 \"Fix a failed install\" 보기)"],
    ["`No pyproject.toml found`", "`README.md`와 `pyproject.toml`이 보이는 안쪽 폴더를 다시 열고 그 터미널에서 실행"],
    ["`uv sync` 인증서(`certificate`) 오류", "`uv sync --system-certs`"],
    ["`streamlit`을 찾을 수 없음", "명령어 맨 앞에 `uv run` 붙이기"],
    ["첫 실행 때 터미널이 이메일을 물어봄", "빈칸 그대로 `Enter`"],
    ["방화벽 허용 창이 뜸", "허용"],
    ["브라우저가 자동으로 열리지 않음", "터미널에 나온 `http://localhost:8501`을 직접 열기"],
  ];
  const SIZE = 13.5;
  const cell = (str, fill, extra = {}) => ({
    text: d.inline(str, { fontSize: SIZE, color: HEX.headingInk, bold: !!extra.bold }, { codeBg: fill === HEX.canvas ? HEX.surfaceSoft : HEX.canvas }),
    options: { fill: { color: fill }, valign: "middle", margin: [5, 12, 5, 12] },
  });
  const table = [[cell("증상", HEX.appChrome, { bold: true }), cell("해결", HEX.appChrome, { bold: true })]];
  rows.forEach((r, i) => {
    const fill = i % 2 === 1 ? HEX.surface : HEX.canvas;
    table.push([cell(r[0], fill), cell(r[1], fill)]);
  });
  const colW = [4.75, M.W - 4.75];
  const y = px(152);
  // 표 높이 어림 (칸 안쪽 여백 좌우 12pt, 위아래 5pt)
  let est = 0.4;
  rows.forEach((r) => {
    const lines = Math.max(...r.map((str, c) => d.estLines(d.inline(str, { fontSize: SIZE, color: HEX.headingInk }, {}), colW[c] - 24 / 72 - 0.02)));
    est += Math.max(0.39, (lines * SIZE * 1.2 + 10) / 72);
  });
  if (y + est > M.bodyB + 0.02) d.warn(`표가 본문 영역을 넘음: 끝 ${(y + est).toFixed(2)} > ${M.bodyB.toFixed(2)}in`);
  s.addTable(table, { x: M.L, y, w: M.W, colW, rowH: 0.39, border: { type: "solid", pt: 0.75, color: HEX.hairline }, objectName: "표 · 오류 빠른 해결" });
  s.addNotes("[S1-A1 부록] 본편 순서에는 넣지 않는다. 1차시 설치 중 오류가 났을 때 해당 줄을 띄운다. README ‘자주 나는 오류’ 표와 같은 내용이고, ‘방화벽 허용 창’ 줄만 더했다. README 표를 고치면 여기도 같이 고친다.");
}

d.save(OUT).then((warnings) => {
  console.log(`저장: ${OUT}`);
  if (warnings.length) {
    console.log(`\n어림 계산 경고 ${warnings.length}건:`);
    warnings.forEach((w) => console.log("  " + w));
  }
}).catch((e) => { console.error(e); process.exit(1); });
