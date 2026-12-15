"use strict";
/** 2 uv 명령어와 Streamlit 실행 (2-01 ~ 2-05) */
const { T, B, H, G } = require("./area");

const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { K, HEX, M, MONO } = d;

  // ═════════ 2-01 uv 설치 ═════════
  {
    const s = d.slide("2-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 4단계: uv 설치",
      title: "파이썬과 라이브러리를 한 번에 맞춰 주는 `uv`를 설치합니다",
      subtitle: "VS Code 하단 터미널에 아래 명령을 입력합니다.",
      checkpoint: "②",
    });
    const h1 = 1.2;
    d.terminal(s, { x: M.L, y: T, w: M.W, h: h1, label: "4단계 · uv 설치", makes: "uv", cmds: ['powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"'] });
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
      note: "명령 하나에 준비물 하나가 생깁니다 · 2-02까지 이어서 사용",
    });
    s.addNotes(
      "[2-01 환경 설정 4단계] 체크포인트 ②: uv 버전 번호가 출력되는지 전원 확인. 설치 뒤 VS Code 창을 완전히 닫았다가 다시 켜야 한다(새 터미널만 열면 uv를 찾지 못함).\n" +
        "자리 표시 M5(모션 도해 setup-terminal): 요소 = VS Code 터미널, 차례로 입력하는 명령(uv 설치 → uv --version → uv python install → uv sync → uv run streamlit run app.py), 명령마다 생기는 것(uv, 파이썬 3.12, .venv, 브라우저 화면). 동작 = 명령을 하나 입력할 때마다 그 명령이 만든 것이 하나씩 쌓인다. uv 설치와 uv --version 사이에 ‘VS Code를 완전히 껐다 켜기’가 끼어든다. 핵심 문구 = 명령 하나에 준비물 하나가 생깁니다.\n" +
        `이미 있는 파일 ${MEDIA}/setup-terminal-a.mp4 (전체: setup-terminal.mp4)`
    );
  }

  // ═════════ 2-02 파이썬 3.12 설치와 의존성 설치 ═════════
  {
    const s = d.slide("2-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 4단계(이어서)·5단계: 파이썬 3.12 설치와 의존성 설치",
      title: "명령어 두 줄로 모두의 노트북을 똑같은 환경으로 맞춥니다",
      subtitle: "명령 하나에 준비물 하나가 생깁니다.",
      checkpoint: "③·④",
    });
    const lw = 6.7;
    const gap = 0.18;
    const ht = 1.25;
    d.terminal(s, { x: M.L, y: T, w: lw, h: ht, label: "4단계(이어서) · 파이썬 설치", makes: "파이썬 3.12", cmds: ["uv python install"] });
    d.terminal(s, { x: M.L, y: T + ht + gap, w: lw, h: ht, label: "5단계 · 의존성 설치", makes: ".venv", cmds: ["uv sync"] });
    const y3 = T + (ht + gap) * 2;
    d.callout(s, {
      tone: "orange", label: "즉시 대처", stack: true, x: M.L, y: y3, w: lw, h: B - y3, gap: 8,
      body: [
        "`No pyproject.toml found` → 프로젝트 폴더를 열지 않은 상태입니다. `C:\\projects\\streamlit-chatbot` 폴더를 여세요.",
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
      "[2-02 환경 설정 4단계(이어서)·5단계] 체크포인트 ③·④: Installed Python 3.12.x 확인 후 uv sync가 오류 없이 끝났는지 전원 확인.\n" +
        "즉시 대처: No pyproject.toml found → 프로젝트 폴더를 열지 않은 상태. C:\\projects\\streamlit-chatbot 폴더를 연다. / 인증서(certificate) 오류 → uv sync --system-certs.\n" +
        "그 밖의 오류는 부록 B-01 표를 띄운다.\n" +
        `자리 표시 M5(모션 도해 setup-terminal, 이어서): uv python install → 파이썬 3.12, uv sync → .venv. 이미 있는 파일 ${MEDIA}/setup-terminal-b.mp4`
    );
  }

  // ═════════ 2-03 개념 브리지 ═════════
  {
    const s = d.slide("2-03", "CONTENT", SEC);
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
    // 화면 아래 명령 띠: 2-02의 명령 두 줄과 대처 두 줄
    const y4 = y3 + h3 + gap;
    d.box(s, { x: M.L, y: y4, w: M.W, h: h4, fill: HEX.darkCanvas, line: HEX.darkRing });
    const dx = M.L + 0.28;
    d.txt(s, [{ t: [{ text: "설치 명령", options: { fontSize: 11.5, bold: true, color: HEX.onDarkMuted } }] }], { x: dx, y: y4, w: 0.9, h: h4, valign: "middle" });
    d.txt(s, [{ t: [{ text: "uv python install", options: { fontSize: 13.5, fontFace: MONO, color: HEX.synCli } }] }, { t: [{ text: "uv sync", options: { fontSize: 13.5, fontFace: MONO, color: HEX.synCli } }] }], { x: dx + 0.95, y: y4, w: 2.2, h: h4, valign: "middle", lh: 1.45, wrap: false });
    const mx = dx + 0.95 + 2.2 + 0.25;
    d.txt(s, [{ t: [{ text: "막히면", options: { fontSize: 11.5, bold: true, color: HEX.kickerRose } }] }], { x: mx, y: y4, w: 0.7, h: h4, valign: "middle" });
    d.txt(
      s,
      ["`No pyproject.toml found` → `C:\\projects\\streamlit-chatbot` 폴더 열기", "인증서(`certificate`) 오류 → `uv sync --system-certs` 입력"],
      { x: mx + 0.75, y: y4, w: M.R - 0.28 - mx - 0.75, h: h4, size: 13.5, color: HEX.onDark, codeBg: null, codeColor: HEX.synCli, valign: "middle", lh: 1.45 }
    );
    s.addNotes(
      "[2-03 개념 브리지] 설치가 덜 끝난 수강생이 명령을 놓치지 않도록, 아래 띠에 2-02의 명령 두 줄과 대처 두 줄을 계속 띄워 둔다.\n" +
        "자리 표시 S2(전체, 정적 도해): 프로젝트 폴더 위치와 uv 가상환경 구조. 프로젝트 설정(pyproject.toml, uv.lock) → 가상환경(.venv 파이썬 3.12 + 패키지) → uv run 실행의 연결 관계. 바탕화면을 피하는 이유와 모든 명령 앞에 uv run을 붙이는 이유를 한눈에 이해시킨다."
    );
  }

  // ═════════ 2-04 첫 Streamlit 앱 실행 확인 ═════════
  {
    const s = d.slide("2-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 5단계(이어서): 첫 Streamlit 앱 실행 확인",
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
      "[2-04 환경 설정 5단계(이어서)] 체크포인트 ⑤: 브라우저에 화면이 뜨고 버튼을 누르면 풍선이 날아가는지 전원 확인.\n" +
        `자리 표시 R2(녹화 영상): app.py에서 버튼을 누르면 풍선이 날아가는 화면. 이미 있는 파일 ${MEDIA}/r2-balloons.mp4`
    );
  }

  // ═════════ 2-05 Always rerun 켜기 ═════════
  {
    const s = d.slide("2-05", "CONTENT", SEC);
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
    d.keyStrip(s, { x: M.L, y: y2, w: M.W, h: h2, body: "이제 에코봇까지는 **터미널을 건드리지 않고**, `app.py`만 고쳐 저장(`Ctrl + S`)하며 바로 결과를 확인합니다!" });
    d.callout(s, {
      tone: "orange", label: "주의", x: M.L, y: y2 + h2 + gap, w: M.W, h: h3, size: 13.5,
      body: "`Always rerun`은 지금 열린 탭에만 적용됩니다. 저장했는데 화면이 그대로면 브라우저 오른쪽 위에서 `Always rerun`을 다시 누릅니다 (새로고침·새 탭·서버 재시작 뒤).",
    });
    s.addNotes(
      "[2-05 Always rerun 켜기] 이후 에코봇까지는 서버 재시작 없이 app.py 하나를 계속 고쳐 쓴다. Always rerun은 지금 열린 탭에만 적용되므로 새로고침(F5)·새 탭·서버 재시작 뒤에는 다시 눌러야 한다.\n" +
        `자리 표시(화면 캡처): Always rerun 확대 화면. 이미 있는 파일 ${MEDIA}/always-rerun.png`
    );
  }
};
