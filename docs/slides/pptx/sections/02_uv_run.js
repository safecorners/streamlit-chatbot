"use strict";
/** 2 uv 명령어와 Streamlit 실행 (2-01 ~ 2-09) */
const { T, B, H, G } = require("./area");
const { SANS } = require("../lib");
const { makeSiteShot } = require("./shot");

const MEDIA = "docs/slides/deck/assets/media/lesson1";
const UV_URL = "https://docs.astral.sh/uv/getting-started/installation/";

module.exports = (d, SEC) => {
  const { K, HEX, M, MONO, TINT, R, px } = d;
  const siteShot = makeSiteShot(d);

  // ═════════ 2-01 uv 설치 ═════════
  // 2026-12-19 사용자 요청: 슬라이드의 명령을 복사해 붙여 넣는 방식은 pptx를 받지 않은 수강생이 따라 할 수 없다.
  // uv 설치 문서에 들어가 명령을 복사하는 방향으로, 1-01 ~ 1-09와 같은 짜임(사이트 캡처 + 회색 캡션)으로 바꿨다.
  // 설치 명령 상자·M5 자리는 노트(말로)로 옮겼다. VS Code 재시작·uv --version 확인·전원 확인는 2-02(설치 확인)로 옮겼다(같은 날 사용자 요청).
  {
    const s = d.slide("2-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 4단계: uv 설치",
      title: "uv 설치",
      subtitle: "설치 스크립트를 복사합니다.", // 2026-12-19 사용자 요청: 문서 주소에서 바꿈. 주소는 아래 회색 캡션에 남는다.
    });
    // 2026-12-22 사용자 요청: 왼쪽 메뉴의 Installation과 복사할 명령 블록에 빨간 테두리(1-04와 같은 모양). 2-01.png(2520×920)에서 잰 값
    siteShot(s, "2-01.png", UV_URL, undefined, [
      [52 / 2520, 274 / 920, 192 / 2520, 52 / 920],
      [560 / 2520, 490 / 920, 1400 / 2520, 100 / 920],
    ]);
    s.addNotes(
      "[2-01 환경 설정 4단계] 핵심(말로, 화면에는 없음): 파이썬과 라이브러리를 한 번에 맞춰 주는 uv를 설치합니다(옛 헤드라인).\n" +
        "말로(2026-12-19 화면에서 뺀 단계): ① 브라우저에서 uv 설치 문서를 연다(검색창에 'uv installation'을 쳐서 docs.astral.sh 문서로 들어가도 된다). ② Standalone installer에서 Windows 탭을 누른다. ③ 명령 오른쪽의 복사 단추를 눌러 복사한다. ④ VS Code 아래 터미널에 붙여 넣고 Enter.\n" +
        "명령(문서와 같음): powershell -ExecutionPolicy ByPass -c \"irm https://astral.sh/uv/install.ps1 | iex\"\n" +
        "설치가 끝난 뒤 VS Code 재시작과 uv --version 확인(전원 확인)은 다음 장(2-02 설치 확인)에서 한다.\n" +
        "화면 캡처: assets/captures/2-01.png. docs.astral.sh 설치 문서의 Standalone installer, Windows 탭을 누른 화면(윈도우 브라우저로 보이게 찍음, 2026-12-19, uv 0.14.0). 빨간 테두리(왼쪽 메뉴 Installation, 복사할 명령 블록)는 슬라이드에서 그린 도형. 아래 버전 지정 명령은 쓰지 않는다.\n" +
        "자리 표시 M5(모션 도해 setup-terminal)의 앞부분 자리는 2026-12-19에 이 장에서 뺐다. 요소 = VS Code 터미널, 차례로 입력하는 명령(uv 설치 → uv --version → uv python install → uv sync → uv run streamlit run app.py), 명령마다 생기는 것(uv, 파이썬 3.12, .venv, 브라우저 화면). 핵심 문구 = 명령 하나에 준비물 하나가 생깁니다.\n" +
        `이미 있는 파일 ${MEDIA}/setup-terminal-a.mp4 (전체: setup-terminal.mp4)`
    );
  }

  // ═════════ 2-02 uv 설치 확인 ═════════
  // 2026-12-19 사용자 요청: 2-01 뒤에 설치 확인 장을 넣음(1. 명령어 복사 및 실행 → 2. VS Code 재시작 → 3. uv --version 입력).
  // 옛 2-01의 빨간 필수 상자(VS Code 다시 켜기)와 전원 확인이 이 장으로 왔다. 뒤 장은 한 장씩 밀림.
  {
    const s = d.slide("2-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 4단계: uv 설치 확인",
      title: "uv 설치 확인",
      subtitle: "설치 명령을 실행한 뒤, 아래 순서대로 확인합니다.",
      // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(다섯 장 모두). 확인은 '전원 확인'(말로·상자)으로만.
    });
    const gap = 0.2;
    const sh = (H - gap * 2) / 3;
    const rows = [
      { main: "**명령어 복사 및 실행**", sub: "설치 문서 **Windows** 탭의 복사 단추 → VS Code 터미널에 붙여 넣고 Enter" },
      { main: "**VS Code 재시작**", sub: "설치가 끝나면 창을 **완전히 닫았다가(X) 다시 켭니다**. 새 터미널만 열면 `uv`를 찾지 못합니다" },
      { main: "`uv --version` **입력**", sub: "버전 번호(예: `uv 0.14.0`)가 나오면 성공" },
    ];
    rows.forEach((r, i) => d.step(s, { no: i + 1, x: M.L, y: T + i * (sh + gap), w: M.W, h: sh, size: 22, ...r }));
    s.addNotes(
      "[2-02 환경 설정 4단계: uv 설치 확인] (2026-12-19 사용자 요청으로 새로 넣은 장) 전원 확인: uv --version에 버전 번호가 출력되는지 전원 확인.\n" +
        "말로: 1번은 앞 장(2-01) 문서에서 한 일이다. 설치 명령이 끝날 때까지 기다린다.\n" +
        "말로(필수): 설치가 끝나면 VS Code 창을 완전히 닫았다가(X) 다시 켠다. 새 터미널만 열면 uv를 찾지 못한다(설치가 PATH를 바꾸는데, 이미 켜져 있던 VS Code는 바뀐 PATH를 모른다).\n" +
        "말로: 버전 번호는 설치한 날에 따라 다르다. 'uv'을(를) 찾을 수 없다는 오류가 나면 VS Code를 다시 껐다 켰는지 먼저 본다. 그래도 안 되면 부록 B 설치 오류 표."
    );
  }

  // ═════════ 2-03 · 2-04 파이썬 3.12 설치 / 가상환경 생성 및 의존성 설치 ═════════
  // 2026-12-19 사용자 요청: 옛 2-03(명령 두 줄 한 장)을 명령마다 한 장으로 나눔. uv sync가 파이썬도 받지만 따로 둔다(사용자 결정):
  // 전원 확인으로 파이썬 설치를 눈으로 확인하고, 실패하면 파이썬 문제인지 라이브러리 문제인지 바로 나뉜다.
  // 같은 날 사용자 요청: M5 자리를 빼고 명령 → 확인(→ 대처) 상자를 화면 가득 키움. 명령 상자의 '생기는 것'이 M5가 보여 주려던 것을 이미 담는다.
  // 옛 헤드라인·부제는 2-04 노트 핵심으로.
  {
    const s = d.slide("2-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 4단계(이어서): 파이썬 설치",
      title: "파이썬 3.12 설치",
      subtitle: "프로젝트가 정한 파이썬 버전(`.python-version`)을 설치합니다.", // 2026-12-19 사용자 요청(2-04 부제와 같은 '낱말(파일 이름)' 꼴. 바로 전 안 ".python-version에 적힌 파이썬(3.12)을 받습니다.", 옛 부제 "`uv python install` 한 줄로 프로젝트에 맞는 파이썬을 받습니다."). uv python install은 .python-version만 보고 pyproject.toml은 보지 않음(uv 0.11.32에서 확인)
      // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(다섯 장 모두). 확인은 '전원 확인'(말로·상자)으로만.
    });
    // 2026-12-19 사용자 지적(터미널이 덱 톤과 안 맞음): 40pt 명령만 있던 큰 검은 판 → 프롬프트·명령·출력 줄이 있는 실제 터미널 모양(2-07 첫 앱 실행 장과 같은 글자 크기대).
    // 2026-12-19 사용자 요청: 아래 전원 확인 상자를 빼고(확인 문구는 노트로) 터미널이 본문을 채움. 체크포인트 배지는 머리에 그대로.
    // 같은 날 사용자 결정(시안 5가지 중 E): 밝은 터미널. 검은 판의 이름표('n단계 · …')와 '생기는 것'은 킥커·출력 줄과 겹쳐 뺌.
    const ht = H;
    d.terminal(s, {
      x: M.L, y: T, w: M.W, h: ht, size: 26, light: true, fromTop: true, // 2026-12-19 사용자 요청: 가운데 대신 위에서 한 줄 띄우고 시작
      prompt: "> ", cmds: ["uv python install"],
      out: ["Installed Python 3.12.x in 2.48s", " + cpython-3.12.x-windows-x86_64-none"],
    });
    s.addNotes(
      "전원 확인(말로, 2026-12-19 화면 상자를 뺌): Installed Python 3.12.x 문구가 보이나요?\n" +
        "생기는 것(말로, 화면에는 없음): 파이썬 3.12\n" +
        "[2-03 환경 설정 4단계(이어서): 파이썬 설치] (2026-12-19 사용자 요청: 옛 2-03을 명령마다 한 장으로 나눔) 전원 확인: Installed Python 3.12.x가 보이는지 전원 확인.\n" +
        "말로: 파이썬 버전은 프로젝트의 .python-version(3.12)을 따른다. 이미 3.12가 있으면 '이미 설치됨' 문구가 나와도 괜찮다.\n" +
        "참고: 다음 장의 uv sync도 파이썬이 없으면 알아서 받는다. 그래도 따로 두는 까닭 = 파이썬 설치를 눈으로 확인하고, 실패하면 파이썬 문제인지 라이브러리 문제인지 바로 나뉜다(2026-12-19 사용자 결정).\n" +
        "그 밖의 오류는 부록 B-01 표를 띄운다.\n" +
        `모션 도해 M5(setup-terminal)는 2026-12-19 사용자 요청으로 화면에서 뺐다. 필요하면 ${MEDIA}/setup-terminal-b.mp4(뒷부분) 또는 setup-terminal.mp4(전체)를 따로 띄운다.`
    );
  }
  {
    const s = d.slide("2-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 5단계: 가상환경 생성 및 의존성 설치",
      title: "가상환경 생성 및 의존성 설치", // 2026-12-19 사용자 요청: "의존성 설치"에서 바꿈
      subtitle: "프로젝트 폴더 안에 가상환경(`.venv`)을 만들고 라이브러리를 설치합니다.", // 2026-12-19 사용자 요청(장소와 이름을 함께. 옛 부제 "`uv sync` 한 줄로 `.venv`를 만들고 라이브러리를 설치합니다.")
      // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(다섯 장 모두). 확인은 '전원 확인'(말로·상자)으로만.
    });
    // 2026-12-19 사용자 요청: 즉시 대처 상자를 부록 B로 옮김(B-01 표에 두 줄이 이미 있음). 빈자리는 명령·확인 상자를 키워 채움.
    // 2026-12-19 사용자 지적: 2-03과 같이 실제 터미널 모양으로. 출력 줄은 이 프로젝트에서 uv sync를 돌린 실제 출력(버전·시간은 다를 수 있음).
    // 2026-12-19 사용자 요청: 아래 전원 확인 상자를 빼고(확인 문구는 노트로) 터미널이 본문을 채움. 체크포인트 배지는 머리에 그대로.
    // 같은 날 사용자 결정(시안 5가지 중 E): 밝은 터미널. 검은 판의 이름표('n단계 · …')와 '생기는 것'은 킥커·출력 줄과 겹쳐 뺌.
    const ht = H;
    d.terminal(s, {
      x: M.L, y: T, w: M.W, h: ht, size: 26, light: true, fromTop: true, // 2026-12-19 사용자 요청: 가운데 대신 위에서 한 줄 띄우고 시작
      prompt: "> ", cmds: ["uv sync"],
      out: ["Using CPython 3.12.x", "Creating virtual environment at: .venv", "Resolved 56 packages in 15ms", "Installed 54 packages in 233ms"],
    });
    s.addNotes(
      "전원 확인(말로, 2026-12-19 화면 상자를 뺌): uv sync가 오류 없이 끝났나요?\n" +
        "생기는 것(말로, 화면에는 없음): .venv(출력 줄 Creating virtual environment at: .venv)\n" +
        "[2-04 환경 설정 5단계: 가상환경 생성 및 의존성 설치] 핵심(말로, 화면에는 없음): 명령어 두 줄로 모두의 노트북을 똑같은 환경으로 맞춥니다. 명령 하나에 준비물 하나가 생깁니다(옛 2-03 헤드라인·부제).\n" +
        "말로(원하면): uv sync 한 번이 파이썬 내려받기(없으면) + .venv 만들기 + uv.lock 맞추기 + 라이브러리 설치를 한꺼번에 한다.\n" +
        "오류가 나면 부록 B-01 표를 띄운다(2026-12-19 화면의 즉시 대처 상자를 옮김): No pyproject.toml found → 프로젝트 폴더(C:\\projects\\streamlit-chatbot)를 열지 않은 상태, 그 폴더를 열고 그 터미널에서 실행. / 인증서(certificate) 오류 → uv sync --system-certs.\n" +
        "부록 B-01 표의 다른 줄도 참고한다.\n" +
        "설치를 기다리는 동안(말로, 2026-12-20 사용자 요청으로 옛 2-05 개념 브리지 장을 지우고 이 노트로 옮김. 말로 충분하다는 판단):\n" +
        "  · Streamlit: HTML·CSS·자바스크립트 없이 파이썬 코드만으로 대화형 웹 앱을 만드는 프레임워크.\n" +
        "  · uv: 프로젝트 폴더 안에 독립된 .venv 환경을 만들고, uv run을 붙이면 별도 가상환경 활성화 없이 바로 그 파이썬으로 실행.\n" +
        "  · 핵심: 누구의 노트북에서든 똑같은 파이썬 환경을 명령어 몇 줄로 맞춥니다.\n" +
        "  · 구조(옛 정적 도해 S2 자리): 프로젝트 설정(pyproject.toml, uv.lock) → 가상환경(.venv: 파이썬 3.12 + 패키지) → uv run 실행. 바탕화면·문서 폴더를 피하는 이유(OneDrive 동기화 충돌)와 모든 명령 앞에 uv run을 붙이는 이유.\n" +
        "  · 설치가 덜 끝난 수강생에게는 2-03·2-04 장을 다시 보여 준다(명령: uv python install → uv sync).\n" +
        `모션 도해 M5(setup-terminal)는 2026-12-19 사용자 요청으로 화면에서 뺐다. 필요하면 ${MEDIA}/setup-terminal.mp4(명령 네 줄 전체)를 따로 띄운다.`
    );
  }

  // ═════════ 2-05 ~ 2-06 첫 파이썬 파일 hello.py ═════════ (2026-12-20 넣음. 같은 날 옛 2-05 개념 브리지를 지우고, 저장 장을 두 장으로 나눴다가 둘째 장(옛 2-07)을 지움)
  // 2026-12-20 사용자 요청: 수강생이 hello.py를 직접 만들고 uv run hello.py로 실행하는 두 장(시안 C).
  // 넣는 까닭(사용자): ① 파일 만드는 방법(2차시 .env 예습) ② 파일 저장하는 방법. 지난 시연에서 저장하지 않고(탭 ●) 실행하는 경우가 많았음.
  // VS Code 탭 모양: hello.py ● (저장 안 됨) / hello.py ✕ (저장됨)
  // 2026-12-20 사용자 요청: 2-05의 두 창(왼쪽 밝은 코드 창 + 오른쪽 밝은 터미널, 아이콘 탭 시안 C)을 2-06·2-07에도 같게.
  // 탭 옆 상태 이름표(빨강 '저장 안 됨' / 초록 '저장됨')는 같은 날 사용자 요청으로 뺌. 탭의 ● / ✕ 로만 구분.
  const helloWins = (s, c) => {
    const cw = (M.W - G) / 2;
    d.code(s, { x: M.L, y: T, w: cw, h: H, file: "hello.py", lines: ['print("Hello, World!")'], size: 24, numbers: false, light: true, tab: "py", saved: c.saved, name: "코드 hello.py" });
    d.terminal(s, { x: M.L + cw + G, y: T, w: M.W - cw - G, h: H, size: 24, light: true, tab: "term", fromTop: true, prompt: "> ", cmds: ["uv run hello.py"], out: c.out });
  };
  // D 배치(VS Code 한 창: 위 편집기 / 아래 터미널 패널, 학생이 실제로 보는 화면 그대로). 2026-12-20 옛 2-07에 썼다가 그 장을 지워 지금 쓰는 장 없음.
  // 사용자가 "나중에 쓸모 있을 듯"이라며 기억해 달라 해서 남겨 둠.
  // 바깥 창 하나. 위 편집기 칸(아이콘 탭 시안 C)의 아래 테두리가 패널 구분선. 아래 패널 탭 줄 '문제 · 출력 · 터미널'에서 터미널만 활성.
  const helloOneWin = (s, c) => {
    const hE = H * 0.42;
    d.box(s, { x: M.L, y: T, w: M.W, h: H, fill: HEX.canvas, line: HEX.borderStrong, radius: R.xl });
    d.code(s, { x: M.L, y: T, w: M.W, h: hE, file: "hello.py", lines: ['print("Hello, World!")'], size: 24, numbers: false, light: true, tab: "py", saved: c.saved, name: "코드 hello.py" });
    const yP = T + hE, barH = px(40);
    let tx = M.L + px(22);
    [["문제", false], ["출력", false], ["터미널", true]].forEach(([n, on]) => {
      const tw = n.length * 0.2 + 0.25;
      d.txt(s, [{ t: [{ text: n, options: { fontSize: 13, fontFace: SANS, color: on ? HEX.ink : HEX.steel, bold: on } }], align: "center" }], { x: tx, y: yP + px(6), w: tw, h: barH - px(6), valign: "middle", align: "center", wrap: false, lh: 1.0 });
      if (on) s.addShape(d.shapes.rect, { x: tx + 0.05, y: yP + barH - px(3), w: tw - 0.1, h: px(2.5), fill: { color: HEX.cloudBlue }, line: { type: "none" } });
      tx += tw + 0.1;
    });
    const paras = [{ t: [{ text: "> ", options: { fontSize: 24, fontFace: MONO, color: HEX.stone } }, { text: "uv run hello.py", options: { fontSize: 24, fontFace: MONO, color: HEX.ink, bold: true } }] }];
    c.out.forEach((ln, i) => paras.push({ t: [{ text: ln, options: { fontSize: 19, fontFace: MONO, color: HEX.slate } }], gap: i === 0 ? 4 : 0 }));
    d.txt(s, paras, { x: M.L + px(22), y: yP + barH + 0.2, w: M.W - 0.5, h: B - yP - barH - 0.3, valign: "top", lh: 1.5, wrap: false, name: "터미널 패널" });
  };
  {
    const s = d.slide("2-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 5단계(이어서): 첫 파이썬 파일",
      title: "`hello.py` 만들기",
      subtitle: "편집기에서 코드를 쓰고, 터미널에서 `uv run hello.py`로 실행합니다.", // 2026-12-20 사용자 결정(부제 5안 중 1안)
    });
    // 2026-12-20 사용자 요청: 단계 세 줄과 캡처 자리를 빼고 hello.py 코드만 보인다(단계는 노트로).
    // 같은 날 사용자 요청: 구조를 바꾸려고 2-06·2-07의 터미널을 그대로 가져옴(왼쪽 코드 / 오른쪽 터미널, 시안).
    // 같은 날 사용자 요청: 밝은 터미널 모양을 코드 창에도, 탭은 시안 C(아이콘 탭).
    helloWins(s, { saved: true, out: ["Hello, World!"] });
    s.addNotes(
      "[2-05 환경 설정 5단계(이어서): hello.py 만들기] (2026-12-20 사용자 요청으로 넣은 장, 시안 C 첫째 장) 넣는 까닭: ① 파일 만드는 방법(2차시 5-05 .env 예습) ② 다음 두 장의 저장하기.\n" +
        "옛 부제(말로, 화면에는 없음, 2026-12-20 부제를 바꾸며 옮김): 2차시에 .env도 같은 방법으로 만듭니다.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 화면에는 코드만 남김): ① 탐색기 빈 곳 우클릭 → [새 파일(New File)] (app.py와 같은 맨 위) ② 파일 이름 hello.py → Enter ③ print(\"Hello, World!\") 입력.\n" +
        "말로: 탐색기에서 폴더(예: examples)를 누른 채 우클릭하면 그 폴더 안에 생긴다. 맨 아래 빈 곳을 우클릭해 app.py 옆(맨 위)에 만든다.\n" +
        "말로: 파일 이름을 칠 때 확장자 .py까지 친다. 이름을 치고 Enter를 누르면 오른쪽에 빈 편집기가 열린다. 따옴표와 괄호는 영문 자판으로.\n" +
        "시연(말로): 강사 화면에서 탐색기 우클릭 메뉴의 [새 파일(New File)]과 이름 칸에 hello.py를 치는 모습을 보여 준다(옛 화면 캡처 자리 표시는 2026-12-20에 뺌)."
    );
  }
  // 2026-12-20 사용자 요청: 옛 2-06(저장 안 함 / 저장함 두 칸 한 장)을 두 장으로 나눔. 같은 날 사용자 요청으로 두 장 모두 2-05와 같은 두 창으로 다시 만들었다가, 다시 D 배치(helloOneWin)로 바꿈. 그 뒤 2-06은 좌우 두 창으로 되돌리고 둘째 장(옛 2-07)은 지움.
  {
    const s = d.slide("2-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 5단계(이어서): 첫 파이썬 파일",
      title: "저장하지 않고 실행하면?",
      subtitle: "탭 이름 옆 `●`는 아직 저장하지 않았다는 표시입니다.",
    });
    helloWins(s, { saved: false, out: [] }); // 2026-12-20 사용자 요청: 2-05와 같은 좌우 두 창으로 되돌림
    s.addNotes(
      "[2-06 환경 설정 5단계(이어서): 저장하지 않고 실행하면?] (2026-12-20 사용자 요청으로 넣은 장. 같은 날 옛 '저장하고 실행하기' 한 장을 두 장으로 나눈 첫째 장)\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 2-05와 같은 두 창으로 바꾸며 뺀 글): 저장 안 함 / 탭 이름 옆 ● = 아직 저장 안 됨 / 아무것도 나오지 않습니다.\n" +
        "시연(말로): 강사가 먼저 일부러 저장하지 않고 uv run hello.py를 실행한다 → 아무것도 나오지 않음 → 탭 이름 옆 ● 를 가리킨다. 지난 시연에서 저장하지 않고 실행하는 경우를 많이 봤다(사용자 경험).\n" +
        "말로: 파일은 [새 파일]을 누른 순간 빈 파일로 디스크에 생긴다. 저장하지 않으면 빈 파일이 실행되어 오류도 출력도 없다(uv로 확인, 2026-12-20).\n" +
        "말로: 앞으로 화면이 안 바뀌거나 결과가 그대로면 먼저 탭의 ● 를 본다.\n" +
        "이어서(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 옛 2-07 '저장하고 다시 실행하기' 장을 지우고 이 노트로 옮김): Ctrl + S → 탭의 ● 가 ✕ 로 바뀐 것을 보여 주고 → 터미널에서 위 화살표로 같은 명령을 다시 실행하면 Hello, World!.\n" +
        "전원 확인: 터미널에 Hello, World!가 나오는지 전원 확인.\n" +
        "말로: 자동 저장(Auto Save)은 켜지 않는다(Streamlit은 저장할 때마다 다시 실행되어, 치는 도중에 화면이 계속 바뀐다).\n" +
        "말로(원하면): uv run hello.py는 uv run python hello.py와 같다. 다음 장의 uv run streamlit run app.py는 파이썬 대신 streamlit으로 실행해 결과가 터미널이 아니라 브라우저에 뜬다.\n" +
        "hello.py는 실습이 끝나면 지워도 된다(git에는 올리지 않음)."
    );
  }

  // ═════════ 2-07 ~ 2-09 Streamlit 실행 ═════════ (2026-12-20 사용자 요청: 옛 2-07 한 장을 세 장으로 나눔(시안 2안). ① 명령 + Email ② 방화벽 허용 ③ 브라우저 확인)
  const RUN_KICK = "환경 설정 · 5단계(이어서): Streamlit 실행";
  const RUN_CMD = "uv run streamlit run app.py";
  const BAR = px(40);
  const line1 = (s, runs, o) => d.txt(s, [{ t: runs, ...(o.align ? { align: o.align } : {}) }], { valign: "middle", wrap: false, lh: 1.0, ...o });
  const sansR = (text, size, color, bold) => ({ text, options: { fontSize: size, fontFace: SANS, color, bold: !!bold } });
  const monoR = (text, size, color, bold) => ({ text, options: { fontSize: size, fontFace: MONO, color, bold: !!bold } });
  // 밝은 브라우저 창(주소 localhost:8501) 안에 app.py 화면(제목·인사말·버튼·풍선)을 그린다
  const appBrowser = (s, x, y, w, h) => {
    const inb = 0.012;
    d.box(s, { x, y, w, h, fill: HEX.canvas, line: HEX.borderStrong, radius: R.xl });
    d.box(s, { x: x + inb, y: y + inb, w: w - inb * 2, h: BAR + R.xl - inb, fill: HEX.appChrome, line: null, radius: R.xl - inb });
    d.box(s, { x: x + inb, y: y + BAR, w: w - inb * 2, h: R.xl + 0.02, fill: HEX.canvas, line: null, radius: 0 });
    ["FF5F57", "FEBC2E", "28C840"].forEach((c, i) => {
      s.addShape(d.shapes.oval, { x: x + px(22) + i * px(17), y: y + (BAR - px(10)) / 2, w: px(10), h: px(10), fill: { color: c }, line: { type: "none" } });
    });
    const ax = x + px(90), aw = Math.min(3.2, w - px(110)), ah = px(26);
    d.box(s, { x: ax, y: y + (BAR - ah) / 2, w: aw, h: ah, fill: HEX.canvas, line: null, radius: ah / 2 });
    line1(s, [sansR("localhost:8501", 12, HEX.slate)], { x: ax + 0.15, y: y + (BAR - ah) / 2, w: aw - 0.3, h: ah });
    const cx = x + 0.55, cy = y + BAR + 0.45;
    line1(s, [sansR("Streamlit", 34, HEX.ink, true)], { x: cx, y: cy, w: w - 1, h: 0.7 });
    line1(s, [sansR("안녕하세요.", 17, HEX.ink)], { x: cx, y: cy + 0.9, w: w - 1, h: 0.4 });
    const bw = 2.3, bh = 0.52;
    d.box(s, { x: cx, y: cy + 1.55, w: bw, h: bh, fill: HEX.canvas, line: HEX.borderStrong, radius: R.md });
    line1(s, [sansR("저를 눌러주세요!", 15, HEX.ink)], { x: cx, y: cy + 1.55, w: bw, h: bh, align: "center" });
    const cols = ["FF4B4B", "FFBD45", "3DD56D", "1C83E1", "B27EFF"];
    [[0.62, 0.5], [0.74, 0.3], [0.86, 0.56], [0.68, 0.74], [0.9, 0.2]].forEach(([fx, fy], i) => {
      const bx = x + w * fx, by = y + BAR + (h - BAR) * fy, r = 0.42;
      s.addShape(d.shapes.oval, { x: bx, y: by, w: r, h: r * 1.25, fill: { color: cols[i] }, line: { type: "none" } });
      s.addShape(d.shapes.rect, { x: bx + r / 2 - 0.005, y: by + r * 1.25, w: 0.01, h: 0.4, fill: { color: HEX.stone }, line: { type: "none" } });
    });
  };
  // 윈도우 11 방화벽 허용 창을 그린다(2026-12-21 사용자 요청). 문구는 웹에서 찾은 한국어 창 그림과 같고, 앱 이름만 Python으로 바꿨다. 게시자 줄은 실제 값을 몰라 넣지 않는다.
  const firewallDialog = (s, x, y, w, h) => {
    d.box(s, { x, y, w, h, fill: HEX.appChrome, line: HEX.hairline, radius: R.xl });
    const dw = 5.6, dh = h - 0.5, dx = x + (w - dw) / 2, dy = y + 0.25, pad = 0.35, iw = dw - pad * 2, foot = 0.98;
    d.box(s, { x: dx, y: dy, w: dw, h: dh, fill: HEX.canvas, line: HEX.borderStrong, radius: R.md });
    line1(s, [sansR("Windows 보안", 13, HEX.slate)], { x: dx + pad, y: dy + 0.2, w: iw, h: 0.3 });
    d.txt(s, [{ t: [sansR("공용 및 프라이빗 네트워크에서 이 앱에 액세스하도록 허용하시겠습니까?", 21, HEX.ink, true)] }], { x: dx + pad, y: dy + 0.6, w: iw, h: 0.85, lh: 1.3 });
    d.txt(s, [{ t: [sansR("모든 공용 네트워크와 개인 네트워크에서 Python의 일부 기능이 차단되었습니다.", 14, HEX.slate)] }], { x: dx + pad, y: dy + 1.6, w: iw, h: 0.6, lh: 1.4 });
    const is = 0.42, iy = dy + 2.32;
    d.box(s, { x: dx + pad, y: iy, w: is, h: is, fill: HEX.cloudBlue, line: null, radius: R.sm });
    line1(s, [monoR("py", 13, HEX.canvas, true)], { x: dx + pad, y: iy, w: is, h: is, align: "center" });
    line1(s, [sansR("Python", 17, HEX.ink, true)], { x: dx + pad + is + 0.16, y: iy, w: 3, h: is });
    line1(s, [sansR("더 많이 표시", 13, HEX.cloudBlue)], { x: dx + pad, y: iy + is + 0.1, w: 3, h: 0.28 });
    // 아래 버튼 줄. 누를 [허용]만 노란 바탕과 굵은 테두리로 짚는다.
    const fy = dy + dh - foot, bh = 0.52, gap = 0.18, bw = (iw - gap) / 2, by = fy + (foot - bh) / 2;
    s.addShape(d.shapes.rect, { x: dx, y: fy, w: dw, h: 0.01, fill: { color: HEX.hairline }, line: { type: "none" } });
    d.box(s, { x: dx + pad, y: by, w: bw, h: bh, fill: TINT.yellow.bg, line: HEX.brandRed, lineW: 2.25, radius: R.sm, name: "허용 버튼" });
    line1(s, [sansR("허용", 17, HEX.ink, true)], { x: dx + pad, y: by, w: bw, h: bh, align: "center" });
    d.box(s, { x: dx + pad + bw + gap, y: by, w: bw, h: bh, fill: HEX.surface, line: HEX.borderStrong, radius: R.sm });
    line1(s, [sansR("취소", 17, HEX.slate)], { x: dx + pad + bw + gap, y: by, w: bw, h: bh, align: "center" });
  };
  {
    const s = d.slide("2-07", "CONTENT", SEC);
    d.header(s, {
      kicker: `${RUN_KICK} (1/3)`,
      title: "Streamlit 실행하기", // 2026-12-20 사용자 결정(옛 제목 "첫 웹 앱을 띄우고 풍선을 날려 봅시다!"는 노트로)
      subtitle: "명령 앞에 반드시 `uv run`을 붙입니다.",
      // 2026-12-19 사용자 요청: 체크포인트 배지 뺌(다섯 장 모두). 확인은 '전원 확인'(말로·상자)으로만.
    });
    // 화면 너비 밝은 터미널(틀만 그리고 줄은 직접 놓음). 안내문은 Streamlit 첫 실행 그대로(2026-12-20 빈 설정으로 실행해 확인, 첫 줄의 손 흔드는 이모지는 그림에서 깨질 수 있어 뺌)
    d.terminal(s, { x: M.L, y: T, w: M.W, h: H, size: 20, light: true, tab: "term", fromTop: true, prompt: "", cmds: [""] });
    const x = M.L + px(22);
    const lines = [
      [monoR("> ", 22, HEX.stone), monoR(RUN_CMD, 22, HEX.ink, true)],
      null,
      [monoR("  Welcome to Streamlit!", 15, HEX.slate)],
      null,
      [monoR("  If you'd like to receive helpful onboarding emails, news, offers, promotions,", 15, HEX.slate)],
      [monoR("  and the occasional swag, please enter your email address below. Otherwise,", 15, HEX.slate)],
      [monoR("  leave this field blank.", 15, HEX.slate)],
      null,
    ];
    let y = T + BAR + 0.3;
    lines.forEach((ln, i) => {
      const h = i === 0 ? 0.5 : 0.3;
      if (ln) line1(s, ln, { x, y, w: M.W - 0.5, h, name: i === 0 ? "명령" : undefined });
      y += ln ? h : 0.14;
    });
    const ey = y + 0.05, eh = 0.48;
    d.box(s, { x: M.L + 0.12, y: ey, w: M.W - 0.24, h: eh, fill: TINT.yellow.bg, line: null, radius: R.sm });
    line1(s, [monoR("  Email: ", 18, HEX.ink, true), monoR("▏", 18, HEX.ink)], { x, y: ey, w: 3, h: eh });
    const px0 = M.L + 3.3, pw = 4.6, ph = eh - 0.12;
    d.box(s, { x: px0, y: ey + 0.06, w: pw, h: ph, fill: TINT.yellow.fg, line: null, radius: ph / 2 });
    line1(s, [sansR("←  빈칸 그대로 ", 16, HEX.canvas, true), monoR("Enter", 16, HEX.canvas, true)], { x: px0, y: ey + 0.06, w: pw, h: ph, align: "center" });
    line1(s, [sansR("이메일을 묻는 안내입니다. 아무것도 치지 않고 Enter를 누르면 실행이 이어집니다.", 15, HEX.slate)], { x, y: ey + eh + 0.3, w: M.W - 0.5, h: 0.35 });
    s.addNotes(
      "[2-07 환경 설정 5단계(이어서): Streamlit 실행하기 (1/3)] (2026-12-20 사용자 요청으로 옛 2-07 한 장을 세 장으로 나눈 첫째 장)\n" +
        "옛 제목(말로, 화면에는 없음, 2026-12-20 제목을 바꾸며 옮김): 첫 웹 앱을 띄우고 풍선을 날려 봅시다!\n" +
        "말로: 2-05의 uv run hello.py와 같은 uv run이고, 사이에 streamlit run이 들어간다. 결과는 터미널이 아니라 브라우저에 뜬다(다다음 장).\n" +
        "말로: Email: 은 Streamlit이 처음 한 번만 묻는 소식 받기 안내다. 아무것도 치지 않고 Enter. 이메일을 쳐도 실행은 되지만 수업에서는 비워 둔다.\n" +
        "생기는 것(말로, 화면에는 없음): 브라우저 화면. 2026-12-19 사용자 요청으로 터미널을 밝은 모양(시안 E)으로 바꾸며 이름표 'Streamlit 실행'과 함께 뺌."
    );
  }
  {
    const s = d.slide("2-08", "CONTENT", SEC);
    d.header(s, {
      kicker: `${RUN_KICK} (2/3)`,
      title: "방화벽 창이 뜨면 허용하기",
      subtitle: "Windows 보안 창이 뜨면 **[허용]** 또는 **[액세스 허용(Allow access)]**을 누릅니다.", // 2026-12-21 사용자 결정: 새 창([허용])과 예전 창([액세스 허용])을 모두 적음. 2026-12-20: 오른쪽 단계 두 개를 부제에 넣음
    });
    firewallDialog(s, M.L, T, M.W, H);
    s.addNotes(
      "[2-08 환경 설정 5단계(이어서): 방화벽 창이 뜨면 허용하기 (2/3)] (2026-12-20 사용자 요청으로 옛 2-07을 나눈 둘째 장. 제목·부제는 내가 정함)\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 오른쪽 단계 두 개를 부제에 넣으며 옮김): 옛 부제 '처음 실행할 때 윈도우가 네트워크 사용을 묻습니다.' / 창이 보이지 않으면 작업 표시줄을 확인.\n" +
        "말로: 파이썬이 처음으로 네트워크 포트(8501)를 열 때 윈도우가 묻는다. 허용하지 않아도 이 컴퓨터 브라우저에서는 보통 열리지만, 수업에서는 허용으로 통일한다.\n" +
        "말로: 윈도우 버전에 따라 창이 두 가지다. ① 새 창(화면 그림): 이름 'Windows 보안', 버튼 [허용] / [취소]. ② 예전 창: 이름 'Windows 보안 경고', 문구 'Windows Defender 방화벽에서 이 앱의 일부 기능을 차단했습니다.', 개인·공용 네트워크 체크 상자, 버튼 [액세스 허용(A)] / [취소]. 예전 창은 체크 상자를 그대로 두고 [액세스 허용]을 누른다.\n" +
        "말로: [취소]를 누르면 차단 규칙이 만들어진다. 이 컴퓨터의 localhost:8501은 보통 열리므로 수업은 그대로 이어 간다.\n" +
        "확인 필요(윈도우 리허설): 어느 창이 뜨는지, 앱 이름이 Python으로 나오는지, 창이 다른 창 뒤에 숨어 작업 표시줄에서 깜박이는지, 수업 PC 계정이 관리자인지(관리자가 아니면 무엇을 눌러도 차단 규칙이 만들어진다. Microsoft 문서).\n" +
        "화면의 창은 그림이다(2026-12-21 사용자 요청). 웹에서 찾은 한국어 창 그림의 문구를 따라 그렸고 앱 이름만 Python으로 바꿨다. 리허설 때 실제 창을 찍어 바꾼다.\n" +
        "출처: 새 창 https://uppogalxy.co.kr (공용 및 프라이빗 네트워크 알림 오류 조치방법, 2025) / 예전 창 https://learn.microsoft.com/ko-kr/answers/questions/3721703/window-defender (2020, 윈도우 10) / 규칙 https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules"
    );
  }
  {
    const s = d.slide("2-09", "CONTENT", SEC);
    d.header(s, {
      kicker: `${RUN_KICK} (3/3)`,
      title: "브라우저에서 확인하기",
      subtitle: "버튼을 누르면 풍선이 날아갑니다.",
    });
    // 2026-12-20 사용자 요청: 오른쪽 터미널 · 안 열리면 · 전원 확인을 모두 노트로 옮기고 브라우저를 화면 너비로.
    appBrowser(s, M.L, T, M.W, H);
    s.addNotes(
      "[2-09 환경 설정 5단계(이어서): 브라우저에서 확인하기 (3/3)] (2026-12-20 사용자 요청으로 옛 2-07을 나눈 셋째 장. 제목·부제는 내가 정함) 전원 확인: 브라우저에 화면이 뜨고 버튼을 누르면 풍선이 날아가는지 전원 확인.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 사용자 요청으로 오른쪽 세 상자를 노트로 옮김): ① 터미널에 Local URL: http://localhost:8501 이 나온다. ② 안 열리면: 브라우저 주소창에 localhost:8501. ③ 전원 확인: 브라우저에 화면이 뜨고 버튼을 누르면 풍선이 날아가나요?\n" +
        "말로: 브라우저가 저절로 열리지 않으면 터미널의 Local URL(http://localhost:8501)을 주소창에 친다. 터미널을 닫으면 앱도 꺼진다.\n" +
        "화면의 브라우저는 그림(app.py 화면: 제목 Streamlit, 안녕하세요., 저를 눌러주세요! 버튼, 풍선)이다.\n" +
        `R2(녹화 영상, 2026-12-20 사용자 요청으로 화면의 자리 표시를 뺌. "실행 확인 화면 없어도 됨"): app.py에서 버튼을 누르면 풍선이 날아가는 화면. 이미 있는 파일 ${MEDIA}/r2-balloons.mp4`
    );
  }
};
