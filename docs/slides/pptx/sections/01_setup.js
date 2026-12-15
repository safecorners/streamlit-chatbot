"use strict";
/** 1 개발 환경 설정 (1-01 ~ 1-03) */
const { T, B, H, G } = require("./area");

module.exports = (d, SEC) => {
  const { K, M, px, MONO } = d;

  // ═════════ 1-01 VS Code 설치 ═════════
  {
    const s = d.slide("1-01", "CONTENT", SEC);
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
      note: "윈도우 리허설 때 촬영 · 1-03까지 이어서 사용",
    });
    s.addNotes(
      "[1-01 환경 설정 1단계] 설치 단계 번호는 README ‘개발 환경 설정’의 1~5단계와 같다. 설치 과정은 한 가지로만 안내한다(2026-12-15 사용자 결정): 1. VS Code 설치 → 2. Git 설치(git-scm.com) → 3. VS Code에서 원본 저장소 복제.\n" +
        "자리 표시 R3(녹화 영상): 환경 설정 1~3단계 윈도우 실제 화면(VS Code 설치, Git 설치, 프로젝트 복제). 윈도우 리허설 때 직접 촬영. 1-03까지 이어서 쓴다."
    );
  }

  // ═════════ 1-02 Git 설치 ═════════
  // 2026-12-15 사용자 결정: 설치 과정 일원화. Git은 git-scm.com 한 곳에서만 받는다(옛 '경로 2 · VS Code'와 ZIP 대안은 뺌).
  {
    const s = d.slide("1-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 2단계: Git 설치",
      title: "Git 설치하기",
      subtitle: "Git 공식 웹사이트에서 받아, 기본 선택 사항 그대로 끝까지 설치합니다.",
    });
    const h1 = 0.95;
    d.box(s, { x: M.L, y: T, w: M.W, h: h1, fill: K.surface });
    const bw = d.badge(s, "다운로드 주소", { x: M.L + 0.28, y: T + (h1 - px(28)) / 2, tone: "blue" });
    d.txt(s, [{ t: [{ text: "https://git-scm.com/install/windows", options: { fontSize: 25, fontFace: MONO, bold: true, color: K.ink } }] }], { x: M.L + 0.28 + bw + 0.3, y: T, w: 8.5, h: h1, valign: "middle", wrap: false });

    const gap = 0.2;
    const hc = 1.15;
    const y2 = T + h1 + gap;
    const sh = (B - hc - gap - y2 - gap) / 2;
    d.step(s, { no: 1, x: M.L, y: y2, w: M.W, h: sh, size: 18, main: "위 주소에서 **Git for Windows/x64 Setup** 클릭" });
    d.step(s, { no: 2, x: M.L, y: y2 + sh + gap, w: M.W, h: sh, size: 18, main: "내려받은 설치 파일 실행 → **기본 선택 사항 그대로 끝까지 설치**" });
    d.callout(s, {
      tone: "red", label: "필수", x: M.L, y: B - hc, w: M.W, h: hc, gap: 3,
      body: [{ t: "설치가 끝나면 **VS Code 창을 완전히 닫았다가(X) 다시 켭니다!**", size: 17 }, { t: "왼쪽 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 보이면 준비 끝", size: 14, color: K.slate }],
    });
    s.addNotes(
      "[1-02 환경 설정 2단계] Git은 git-scm.com에서 받아 설치한다(2026-12-15 사용자 결정: 설치 과정 일원화).\n" +
        "말로: 이미 Git이 설치된 PC는 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 바로 보인다. 이때는 설치를 건너뛰고 다음 장으로 간다. 폴더를 열지 않은 VS Code에서 본다. 이미 다른 폴더를 열어 두었다면 [파일(File)] → [폴더 닫기(Close Folder)]를 먼저 한다.\n" +
        "ARM 노트북이면 x64 대신 Git for Windows/ARM64 Setup을 받는다.\n" +
        "윈도우 리허설에서 확인: 관리자 권한 창이 뜨는지, Git 설치에 걸리는 시간. 녹화 R3(Git 설치)도 이때 촬영."
    );
  }

  // ═════════ 1-03 프로젝트 복제와 터미널 켜기 ═════════
  {
    const s = d.slide("1-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 3단계: 프로젝트 복제",
      title: "프로젝트 복제하고 터미널 켜기",
      subtitle: "`C:\\projects`에 복제하면 그 안에 `streamlit-chatbot` 폴더가 생깁니다.",
      checkpoint: "①",
    });
    const lw = 7.2;
    const gap = 0.1;
    const items = [
      { h: 1.08, main: "왼쪽 **[소스 제어]** → **[리포지토리 복제(Clone Repository)]** 클릭", sub: ["위쪽 입력창에 아래 주소를 넣고 Enter", "`https://github.com/safecorners/streamlit-chatbot.git`"] },
      { h: 1.14, main: ["`C:\\projects` 폴더를 만들어 고르고 →", "**[리포지토리 대상으로 선택]** 클릭"], sub: "바탕화면·문서 폴더는 OneDrive 동기화 때문에 피합니다" },
      { h: 0.84, main: "**[열기(Open)]** → **신뢰한다(Yes, I trust the authors)** 선택", sub: "위쪽에 제한 모드 띠가 보이면 신뢰로 변경" },
      { h: 0.62, main: "권장 확장 설치 알림 → **설치(Install)** 클릭" },
    ];
    items.push({ h: H - items.reduce((a, it) => a + it.h + gap, 0), main: ["터미널 열기: `Ctrl + ¬`", "또는 **[터미널(Terminal)]** → **[새 터미널(New Terminal)]**"] });
    let y = T;
    items.forEach((it, i) => {
      d.step(s, { no: i + 1, x: M.L, y, w: lw, ...it });
      y += it.h + gap;
    });
    const rx = M.L + lw + G;
    const rw = M.R - rx;
    const hc = 1.4;
    d.placeholder(s, {
      kind: "video", id: "R3", x: rx, y: T, w: rw, h: H - hc - 0.2,
      title: "윈도우 실제 화면: 프로젝트 복제",
      desc: ["[소스 제어] → [리포지토리 복제]부터", "탐색기에 파일이 보일 때까지"],
      note: "윈도우 리허설 때 촬영",
    });
    d.callout(s, { tone: "green", label: "전원 확인 ①", stack: true, x: rx, y: B - hc, w: rw, h: hc, body: "왼쪽 탐색기(Explorer)에 `README.md`와 `pyproject.toml`이 바로 보이나요?" });
    s.addNotes(
      "[1-03 환경 설정 3단계] 체크포인트 ①: 왼쪽 탐색기(Explorer)에 README.md와 pyproject.toml이 바로 보이는지 전원 확인.\n" +
        "말로: 원본 저장소를 그대로 복제한다. 포크는 하지 않으므로 GitHub 계정이나 로그인이 필요 없다.\n" +
        "말로: C:\\Users\\내이름 대신 C:\\projects에 두는 까닭 = 사용자 이름이 한글이거나 공백이 있으면 경로를 제대로 읽지 못하는 도구가 있음. 바탕화면·문서 폴더는 OneDrive가 가상환경 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있음.\n" +
        "말로: 위치를 고르는 창에서 C:\\로 간 뒤 projects 폴더를 새로 만들어 고른다. 영어 화면의 단추 이름은 Select as Repository Destination. 권장 확장은 Python 확장이다.\n" +
        "[열기]를 묻는 알림을 놓쳤으면 [파일(File)] → [폴더 열기(Open Folder)]로 C:\\projects\\streamlit-chatbot을 연다.\n" +
        "자리 표시 R3(녹화 영상): 복제 → 위치 고르기 → 열기 → 신뢰 → 확장 설치 → 터미널. 윈도우 리허설 때 촬영."
    );
  }
};
