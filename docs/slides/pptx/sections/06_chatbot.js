"use strict";
/** 6 제미나이 챗봇 (6-01 ~ 6-19) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { makeFigures } = require("./figures");
const REPO = path.join(__dirname, "../../../..");
const MEDIA = "docs/slides/deck/assets/media/lesson2";

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, PANEL, MONO } = d;

  // ═════════ 다섯 조각의 색과 번호 (6-01 · 6-02) ═════════
  // 2026-12-21 사용자 결정: 번호 목록이던 옛 6-01을 도해로 바꾸는 시안 5개 중 E(식당)와 C(준비와 대화)를 둘 다 넣음.
  // 번호는 빌드업 1~5와 같다. 색: ① 파랑 ② 주황(키) ③ 보라(API 연결) ④ 초록(서버와 대화) ⑤ 노랑
  const { COLOR, label, mono, line, arrow, white, key, paper, counter } = makeFigures(d);
  const PIECE = [
    null,
    { color: COLOR.laptop, tint: TINT.blue },
    { color: COLOR.key, tint: TINT.orange },
    { color: COLOR.api, tint: TINT.violet },
    { color: COLOR.server, tint: TINT.green },
    { color: "C99A00", tint: TINT.yellow },
  ];
  /** 조각 번호 동그라미. cx는 가운데. */
  const chip = (s, n, cx, y) => {
    d.box(s, { x: cx - 0.22, y, w: 0.44, h: 0.44, fill: PIECE[n].color, line: null, radius: 0.22 });
    label(s, String(n), cx - 0.22, y, 0.44, 0.44, { size: 17, bold: true, color: HEX.canvas });
  };
  const dot = (s, x, y, size, color) => s.addShape("ellipse", { x, y, w: size, h: size, fill: { color }, line: { type: "none" } });

  // ═════════ 6-01 다섯 조각: 식당에 빗대기 ═════════
  {
    const s = d.slide("6-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · 다섯 조각",
      title: "제미나이 챗봇의 다섯 조각",
      subtitle: "앞에서 본 식당에 빗대면, 다섯 조각은 주문하는 순서와 같습니다.",
    });
    const items = [
      { like: "메뉴 고르기", name: "SDK와 모델", code: "MODEL_NAME", draw: (cx, y, c) => { paper(s, cx - 0.4, y, 0.8, 0.95, c); [0.36, 0.54, 0.72].forEach((k) => line(s, cx - 0.22, y + k, cx + 0.22, y + k, c, 2.5)); } },
      { like: "회원증 꺼내기", name: "API 키", code: "os.getenv()", draw: (cx, y) => key(s, cx - 0.6, y + 0.22, 1.2) },
      { like: "창구에 연결하기", name: "연결 객체", code: "get_client()", draw: (cx, y) => counter(s, cx - 0.6, y + 0.12, 1.2) },
      {
        like: "주문하고 받기", name: "메시지 보내기", code: "send_message()",
        draw: (cx, y, c) => {
          s.addShape("wedgeRoundRectCallout", { x: cx - 0.6, y: y + 0.08, w: 1.2, h: 0.7, fill: { color: HEX.canvas }, line: { color: c, width: 3.5 } });
          [0, 1, 2].forEach((k) => dot(s, cx - 0.33 + k * 0.26, y + 0.36, 0.14, c));
        },
      },
      { like: "지난 주문 보기", name: "대화 다시 그리기", code: "get_history()", draw: (cx, y, c) => [0, 0.34, 0.68].forEach((k) => { dot(s, cx - 0.58, y + k + 0.04, 0.18, c); line(s, cx - 0.28, y + k + 0.13, cx + 0.58, y + k + 0.13, c, 5); }) },
    ];
    const gap = 0.36, cw = (M.W - gap * 4) / 5, h1 = 1.35, mid = 0.6, y2 = T + h1 + mid, h2 = B - y2;
    items.forEach((it, i) => {
      const { color, tint } = PIECE[i + 1], x = M.L + i * (cw + gap), cx = x + cw / 2;
      d.box(s, { x, y: T, w: cw, h: h1, fill: tint.bg, line: null, radius: R.lg });
      chip(s, i + 1, cx, T + 0.17);
      label(s, it.like, x, T + 0.66, cw, 0.5, { size: 20, bold: true, color: tint.fg });
      label(s, "=", x, T + h1, cw, mid, { size: 30, bold: true, color: HEX.steel });
      d.box(s, { x, y: y2, w: cw, h: h2, line: color, lineW: 2.5, radius: R.lg });
      it.draw(cx, y2 + 0.4, color);
      label(s, it.name, x, y2 + 1.6, cw, 0.45, { size: 20, bold: true });
      mono(s, it.code, x, y2 + 2.1, cw, 0.4, { size: 15, color: HEX.slate });
      if (i < 4) arrow(s, x + cw + 0.04, T + h1 / 2, x + cw + gap - 0.04, T + h1 / 2, HEX.steel, 3);
    });
    s.addNotes(
      "[6-01 다섯 조각] 구간 5의 5-01에서 본 식당을 이어 쓴다(2026-12-21 사용자가 고른 시안 E). 위 = 식당, 아래 = 실제 이름과 함수.\n" +
        "말로: ① 어느 주방의 메뉴를 시킬지 고르고(SDK를 가져와 모델을 정함) ② 회원증을 꺼내(.env의 API 키) ③ 주문 창구에 연결한 뒤(연결 객체 client) ④ 주문하고 음식을 받는다(메시지를 보내고 답을 받음) ⑤ 지난 주문은 기록에서 다시 볼 수 있다(대화 다시 그리기).\n" +
        "함수 이름은 지금 외우지 않는다. 번호와 색은 다음 장(6-02)과 같고, 번호는 뒤에 나올 빌드업 1~5와 같다."
    );
  }

  // ═════════ 6-02 전체 구조 조망: 준비와 대화 ═════════
  {
    const s = d.slide("6-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 전체 구조",
      title: "제미나이 챗봇 전체 구조",
      subtitle: "`examples/03_chatbot/chatbot.py` 42줄을 다섯 조각으로 나눠 번호 순서로 살펴봅니다.",
    });
    const between = 0.4, h1 = 1.95, y2 = T + h1 + between, h2 = H - h1 - between;
    const nameW = 1.55, gap = 0.42, bw = (M.W - nameW - 0.3 - gap * 3) / 4, bh = 1.5;
    const cx = (i) => M.L + nameW + i * (bw + gap) + bw / 2;
    /** 줄 하나: 왼쪽 이름과 상자 네 개. n이 없으면 사람이 하는 일. */
    const lane = (y, h, fill, name, by, steps) => {
      d.box(s, { x: M.L, y, w: M.W, h, fill, line: null, radius: R.lg });
      label(s, name, M.L, y, nameW, h, { size: 26, bold: true });
      steps.forEach(([n, text, code], i) => {
        const x = cx(i) - bw / 2;
        white(s, x, by, bw, bh, n ? PIECE[n].color : HEX.stone);
        if (n) chip(s, n, cx(i), by + 0.13);
        else label(s, "나", x, by + 0.13, bw, 0.44, { size: 18, bold: true, color: HEX.slate });
        label(s, text, x, by + 0.6, bw, 0.42, { size: 19, bold: true });
        mono(s, code, x, by + 1.01, bw, 0.36, { size: 14.5, color: HEX.slate });
        if (i) arrow(s, x - gap + 0.05, by + bh / 2, x - 0.05, by + bh / 2, HEX.slate, 4);
      });
    };
    lane(T, h1, HEX.surface, "준비", T + (h1 - bh) / 2, [[1, "SDK와 모델", "MODEL_NAME"], [2, "키 꺼내기", "os.getenv()"], [3, "연결 만들기", "get_client()"], [4, "챗 세션 만들기", "chats.create()"]]);
    const by = y2 + 0.24;
    lane(y2, h2, TINT.green.bg, "대화", by, [[5, "대화 다시 그리기", "get_history()"], [0, "글 입력", "st.chat_input()"], [4, "제미나이에 보내기", "send_message()"], [4, "답 보여 주기", "response.text"]]);
    arrow(s, M.L + nameW / 2, T + h1 + 0.03, M.L + nameW / 2, y2 - 0.03, HEX.slate, 4);
    // 되풀이 화살표: 마지막 상자 아래 → 첫 상자 아래. 가운데 글 자리는 비운다.
    const yb = by + bh, yl = yb + 0.42, mid = (cx(0) + cx(3)) / 2, half = 1.75;
    line(s, cx(3), yb + 0.03, cx(3), yl, COLOR.server, 3);
    line(s, mid + half, yl, cx(3), yl, COLOR.server, 3);
    line(s, cx(0), yl, mid - half, yl, COLOR.server, 3);
    arrow(s, cx(0), yl, cx(0), yb + 0.05, COLOR.server, 3);
    label(s, "글을 보낼 때마다 되풀이", mid - half, yl - 0.2, half * 2, 0.4, { size: 18, bold: true, color: TINT.green.fg });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 에코봇과 뼈대는 같습니다. 에코봇의 messages 리스트 자리를 chat_session이 맡습니다.\n" +
        "말로(준비와 대화): 윗줄은 앱을 준비하는 일이다. 연결(③)은 앱에서 한 번, 챗 세션(④)은 브라우저 탭마다 한 번만 만든다(그래서 @st.cache_resource와 st.session_state를 쓴다). 아랫줄은 글을 보낼 때마다 되풀이된다.\n" +
        "[6-02 전체 구조 조망] 구간 6의 길잡이(2026-12-21 번호 목록을 도해로 바꿈, 시안 C). 줄 번호는 화면에서 빼고 여기에 둔다. 앞으로 볼 순서(줄 이름은 각 장의 헤드라인과 같다): ① 제미나이 SDK 가져오기와 모델 설정(from google import genai, MODEL_NAME, 2·11행, 빌드업 1) ② 환경 변수 모듈 가져오기 → 환경 변수 불러오기(load_dotenv() → os.getenv(), 4~5·15~16행, 빌드업 2) ③ 연결 객체 만들기 → API 키 확인하기 → 리소스 캐시: 연결을 한 번만 만들기(get_client(), 13~24행, 빌드업 3) → 세션 스테이트와 리소스 캐시의 차이점(개념 비교) ④ 싱글턴 메시지 보내기(single_turn.py) → 챗 세션 생성 및 보관하기(26~27행) → 챗 세션으로 메시지 보내기(36~42행)(빌드업 4) ⑤ 응답 구조 → 대화 기록 구조 → 대화 다시 그리기(30~33행)(빌드업 5) → 싱글턴 vs 멀티턴 → 원리 해부. 파일에서는 다시 그리기(30~33행)가 보내기(36~42행)보다 위에 있지만, 보내는 법과 답의 모양을 먼저 본다(말로). 실습 전환(말로): app.py는 여기까지 쓰고, 여기부터는 완성 예제 examples/03_chatbot/chatbot.py를 이 순서로 읽는다." +
        "\n03 챗봇 실행 안내(말로, 화면에는 없음): 터미널을 클릭하고 Ctrl + C로 실행 중이던 app.py를 끈 뒤 uv run streamlit run examples/03_chatbot/chatbot.py 를 실행한다. 글을 하나 보내 제미나이의 답이 오는지 확인하고, 앱은 끄지 않고 띄워 둔 채 해설을 진행한다.\n오류가 나면(말로): \"API 키가 설정되지 않았습니다\" → .env가 프로젝트 맨 위(README.md 옆)에 있는지 확인 후 앱을 다시 실행 / 400 INVALID_ARGUMENT (API key not valid) · UnicodeEncodeError → .env의 = 뒤를 모두 지우고 키만 다시 붙여 넣은 뒤 Ctrl + C로 끄고 앱을 다시 실행 / 429 RESOURCE_EXHAUSTED · 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기 / ConnectError → 인터넷 연결 확인 후 다시 보내기."
    );
  }

  /** 화면 아래까지 채우는 회색 목록 상자. y는 상자 위쪽. */
  const notesBox = (s, y, notes, gap = 18) => {
    const h = B - y;
    d.box(s, { x: M.L, y, w: M.W, h, fill: HEX.surface, line: null, radius: R.lg });
    d.txt(s, notes.map((t, i) => ({ t: `•  ${t}`, size: 20, gap: i ? gap : 0 })), { x: M.L + 0.4, y, w: M.W - 0.8, h, valign: "middle", lh: 1.5, codeBg: HEX.canvas });
  };
  /**
   * 비교 장: 큰 글자 두 장(6-09 · 6-16). 2026-12-21 사용자 결정(시안 E).
   * sides: { tone, color, draw(cx, y), big, name(글자 조각 목록), what, until }
   */
  const twoSides = (s, sides) => {
    const cw = (M.W - G) / 2;
    sides.forEach((side, i) => {
      const x = M.L + i * (cw + G), cx = x + cw / 2, y = T0 + 0.45;
      d.box(s, { x, y: T0, w: cw, h: B - T0, fill: side.tone.bg, line: null, radius: R.lg });
      side.draw(cx, y, side.color);
      label(s, side.big, x, y + 1.4, cw, 0.95, { size: 44, bold: true, color: side.tone.fg });
      label(s, side.name.map(({ text, code }) => ({ text, options: { fontSize: 20, bold: true, color: side.color, ...(code ? { fontFace: MONO } : {}) } })), x, y + 2.35, cw, 0.5);
      line(s, cx - 2.2, y + 3.12, cx + 2.2, y + 3.12, side.color, 1.25);
      label(s, side.what, x, y + 3.32, cw, 0.5, { size: 24, bold: true });
      label(s, side.until, x, y + 3.86, cw, 0.46, { size: 20, color: HEX.slate });
    });
  };
  /**
   * 코드 몇 줄 + 줄마다 설명하는 회색 목록 상자(6-03 ~ 6-08 · 6-11 · 6-12 · 6-15, 부제 없음).
   * 2026-12-21 사용자 결정: 부제를 빼고 추가한 줄의 설명을 회색 상자에 넣음. nums에는 완성 파일의 줄 번호를 쓰고, 건너뛴 줄은 "⋮"로 적는다.
   * hc = 코드 창 높이, focus = 노란 줄(lines에서 몇 번째인지, 1부터).
   */
  const codeWithNotes = (s, nums, lines, notes, { hc = 2.5, size = 26, lh = 1.5, focus, gap = 18 } = {}) => {
    d.code(s, { light: true, x: M.L, y: T0, w: M.W, h: hc, file: "chatbot.py", size, lh, nums, lines, ...(focus ? { focus } : {}), name: "코드 chatbot.py" });
    notesBox(s, T0 + hc + G, notes, gap);
  };

  // ═════════ 6-03 빌드업 1: Gemini SDK와 모델 이름 ═════════
  {
    const s = d.slide("6-03", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 1", title: "제미나이 SDK 가져오기와 모델 설정" });
    codeWithNotes(s, [2, "⋮", 11], ["from google import genai", "", 'MODEL_NAME = "gemini-3.5-flash-lite"'], [
      "`from google import genai` : 제미나이 API 요청을 함수로 감싸 둔 SDK를 가져옵니다.",
      "`MODEL_NAME` : 대화할 제미나이 모델의 이름을 정해 둡니다.",
    ]);
    s.addNotes(
      "핵심(말로, 화면에는 없음): 설치 이름은 google-genai, 코드에서는 from google import genai로 가져옵니다.\n" +
        "[6-03 빌드업 1] examples/03_chatbot/chatbot.py 2행과 11행(줄 번호는 파일과 같다). 사이의 4~5행은 다음 장(6-04)에서 보고, 7~9행은 제목과 설명(st.title, st.caption)이라 에코봇에서 글만 바뀌었다.\n" +
        "말로: SDK(Software Development Kit)는 제미나이 API에 보내는 요청을 파이썬 함수로 감싸 둔 꾸러미다. 주소·요청 형식을 몰라도 함수만 부르면 된다. google-genai는 구글이 만든 공식 파이썬 SDK이고, 이 저장소의 pyproject.toml에 들어 있어 1차시 uv sync 때 이미 설치됐다. 설치 이름(google-genai)과 가져오는 이름(from google import genai)이 다르니 주의.\n" +
        "SDK 기능(genai.Client, chats.create, send_message)은 화면에 미리 늘어놓지 않고, 나올 때 그 장에서 설명한다. MODEL_NAME은 어느 모델과 이야기할지 정하는 이름이다."
    );
  }

  // ═════════ 6-04 빌드업 2 (1/2): 환경 변수 모듈 가져오기 ═════════
  {
    const s = d.slide("6-04", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 2 (1/2)", title: "환경 변수 모듈 가져오기" });
    codeWithNotes(s, [4, 5], ["import os", "from dotenv import load_dotenv"], [
      "`import os` : 환경 변수를 꺼낼 때 쓰는 파이썬 기본 모듈입니다.",
      "`from dotenv import load_dotenv` : `.env` 파일을 읽는 함수를 가져옵니다.",
    ], { lh: 1.9 });
    s.addNotes(
      "[6-04 빌드업 2 (1/2)] examples/03_chatbot/chatbot.py 4~5행(줄 번호는 파일과 같다).\n" +
        "말로: os는 파이썬에 들어 있어 따로 설치하지 않는다. load_dotenv는 python-dotenv 패키지의 함수이고, 이 저장소의 pyproject.toml에 들어 있어 1차시 uv sync 때 이미 설치됐다. 설치 이름(python-dotenv)과 가져오는 이름(dotenv)이 다르다.\n" +
        "두 줄은 가져오기만 한다. 실제로 .env를 읽고 키를 꺼내는 줄은 다음 장(6-05)에서 본다."
    );
  }

  // ═════════ 6-05 빌드업 2 (2/2): 환경 변수 불러오기 ═════════
  {
    const s = d.slide("6-05", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 2 (2/2)", title: "환경 변수 불러오기" });
    // 2026-12-20 사용자 결정: 코드는 화면 너비, 설명은 아래 회색 목록 상자(시안 D). 단계 카드와 .env 상자는 노트로.
    // 2026-12-21 사용자 결정: 앞 장(6-04)과 겹치던 4~5행과 부제를 빼고 get_client()의 앞부분만 보여 줌.
    codeWithNotes(s, [14, 15, 16], ["def get_client():", "    load_dotenv()", '    api_key = os.getenv("GEMINI_API_KEY")'], [
      "`def get_client()` : 제미나이 연결을 만드는 함수를 정의합니다.",
      "`load_dotenv()` : `.env` 파일에서 환경 변수를 불러옵니다.",
      "`os.getenv()` : 특정 환경 변수를 변수에 저장합니다.",
    ], { focus: [2, 3] });
    s.addNotes(
      "핵심(말로, 화면에는 없음): os.getenv()에 넣는 이름은 .env에 적은 이름(GEMINI_API_KEY)과 똑같아야 합니다.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 오른쪽 카드에서 옮김): ① .env 파일 = 이름=값 꼴로 키를 적어 둔 파일(구간 5에서 만듦) ② load_dotenv() = .env를 읽어 환경 변수로 올려 둠(python-dotenv 패키지) ③ os.getenv(\"GEMINI_API_KEY\") = 이름으로 값을 꺼냄, 없으면 None.\n" +
        "[6-05 빌드업 2 (2/2)] examples/03_chatbot/chatbot.py 14~16행(줄 번호는 파일과 같다). get_client()는 제미나이에 연결하는 일을 묶어 둔 함수이고, 이 장에서는 앞부분만 본다. 나머지는 빌드업 3에서 한 줄씩 더한다. .env에는 GEMINI_API_KEY=AQ.Ab8RN6I*************** 꼴의 한 줄이 들어 있다(뒷부분을 가린 예시, 2026-12-20 화면의 .env 상자를 빼고 노트로 옮김).\n" +
        "말로: 환경 변수는 구간 5의 5-02에서 본 '이름=값' 설정이다. load_dotenv()는 python-dotenv 패키지의 함수로, 프로젝트 맨 위의 .env를 읽어 그 줄들을 환경 변수로 올려 둔다. os.getenv(\"GEMINI_API_KEY\")는 그 이름의 값을 문자열로 꺼내고, 이름이 없으면 None을 돌려준다. 그래서 6-07의 if not api_key: 가 '키 없음'을 알아챌 수 있다.\n" +
        "흔한 실수: .env가 README.md 옆(프로젝트 맨 위)이 아닌 곳에 있거나, 이름 철자가 다르면(GEMINI_API_KEY) None이 된다."
    );
  }

  // ═════════ 6-06 ~ 6-08 빌드업 3: get_client()를 세 단계로 ═════════
  // 2026-12-21 사용자 결정: 한 장(코드 14줄 + 카드 셋)이던 '연결 객체 생성'을 연결 만들기 → 키 확인 → 한 번만 만들기로 나눔.
  // 줄 번호는 완성 파일 그대로 두고 아직 안 본 줄은 ⋮로 적는다.
  const GET_CLIENT = [
    "@st.cache_resource", // 13행
    "def get_client():",
    "    load_dotenv()",
    '    api_key = os.getenv("GEMINI_API_KEY")',
    "",
    "    if not api_key:",
    '        st.error("API 키가 설정되지 않았습니다.")',
    "        st.stop()",
    "",
    "    return genai.Client(api_key=api_key)",
    "",
    "client = get_client()", // 24행
  ];
  const fromFile = (nums) => nums.map((n) => (n === "⋮" ? "" : GET_CLIENT[n - 13]));
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

  // ═════════ 6-06 빌드업 3 (1/3): 연결 객체 만들기 ═════════
  {
    const s = d.slide("6-06", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 3 (1/3)", title: "연결 객체 만들기" });
    const nums = [14, 15, 16, "⋮", 22, "⋮", 24];
    codeWithNotes(s, nums, fromFile(nums), [
      "`genai.Client(api_key=api_key)` : 꺼낸 키로 제미나이 연결 객체를 만듭니다.",
      "`client = get_client()` : 만든 연결을 `client`에 담아 둡니다.",
    ], { hc: 3.6, size: 19, lh: 1.45, focus: [5, 7], gap: 8 });
    s.addNotes(
      "[6-06 빌드업 3 (1/3)] examples/03_chatbot/chatbot.py 14~24행 가운데 새로 볼 22행과 24행(노란 줄). 줄 번호는 파일과 같고, ⋮는 다음 장들에서 볼 줄이다.\n" +
        "말로: 앞 장에서 꺼낸 키(api_key)를 genai.Client에 넣으면 제미나이와 이야기할 연결 객체가 생긴다. get_client()는 그 객체를 돌려주고, 24행에서 함수를 불러 client에 담는다. 뒤에서 챗 세션을 만들 때 이 client를 쓴다.\n" +
        "이 상태로도 동작은 한다. 다만 두 가지가 남는다: 키가 없을 때(다음 장)와 다시 실행될 때마다 새로 만드는 것(그다음 장)."
    );
  }

  // ═════════ 6-07 빌드업 3 (2/3): API 키 확인하기 ═════════
  {
    const s = d.slide("6-07", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 3 (2/3)", title: "API 키 확인하기" });
    const nums = range(14, 22);
    codeWithNotes(s, nums, fromFile(nums), [
      "`if not api_key` : 키가 비어 있는지 확인합니다.",
      "`st.error()` · `st.stop()` : 빨간 안내 상자를 띄우고 아래 코드를 멈춥니다.",
    ], { hc: 3.8, size: 17, lh: 1.4, focus: [5, 6, 7], gap: 6 });
    s.addNotes(
      "[6-07 빌드업 3 (2/3)] examples/03_chatbot/chatbot.py 14~22행(줄 번호는 파일과 같다). 새로 더한 줄은 18~20행(노란 줄). 24행 client = get_client()는 그대로다.\n" +
        "말로: .env가 없거나 이름 철자가 다르면 os.getenv()가 None을 돌려준다. 확인하지 않으면 genai.Client에서 영어 오류(ValueError: No API key was provided...)가 나며 앱이 멈춘다(2026-12-21 google-genai 3.6.1로 확인). 확인하는 세 줄이 있으면 한국어 안내가 나와 무엇을 고칠지 바로 안다.\n" +
        "st.stop()은 그 자리에서 이번 실행을 멈춘다. 그래서 키 없이 아래 코드(연결, 챗 세션)로 넘어가지 않는다."
    );
  }

  // ═════════ 6-08 빌드업 3 (3/3): 연결을 한 번만 만들기 ═════════
  {
    const s = d.slide("6-08", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 3 (3/3)", title: "리소스 캐시: 연결을 한 번만 만들기" });
    const nums = range(13, 24);
    codeWithNotes(s, nums, fromFile(nums), [
      "`@st.cache_resource` : 처음 만든 연결을 저장해 두고, 다시 실행될 때마다 그대로 씁니다.",
    ], { hc: 4.25, size: 15, lh: 1.36, focus: [1] });
    s.addNotes(
      "[6-08 빌드업 3 (3/3)] examples/03_chatbot/chatbot.py 13~24행(줄 번호는 파일과 같다). 새로 더한 줄은 13행(노란 줄). 여기까지가 완성된 get_client()다.\n" +
        "말로: Streamlit은 글을 보낼 때마다 코드를 처음부터 다시 실행한다(구간 3). 그대로 두면 연결도 매번 새로 만든다. 함수 위에 @st.cache_resource를 붙이면 처음 한 번만 함수를 실행하고, 그 뒤로는 저장해 둔 연결을 돌려준다.\n" +
        "강사 참고(화면에는 없음, 2026-12-21 google-genai 3.6.1과 가짜 키로 확인): 네 번 실행했을 때 붙이지 않으면 연결이 4개, 붙이면 1개 생긴다. 붙이지 않으면 앞서 만든 연결이 닫혀, 그 연결로 만든 챗 세션이 다음 메시지부터 RuntimeError: Cannot send a request, as the client has been closed. 오류를 낸다. 시연할 때 이 줄을 빼고 돌리지 않는다. 챗 세션은 빌드업 4에서 나오므로 질문이 있을 때만 말한다.\n" +
        "다음 장: 저장해 두는 곳이 둘(st.session_state, @st.cache_resource)이라 무엇이 다른지 비교한다."
    );
  }

  // ═════════ 6-09 개념 비교: session_state vs cache_resource ═════════
  {
    const s = d.slide("6-09", "CONTENT", SEC);
    d.header(s, { kicker: "개념 비교 · 저장소 두 가지", title: "세션 스테이트와 리소스 캐시의 차이점" });
    // 2026-12-21 사용자 결정: 항목 세 줄짜리 비교 표를 시안 5개 중 E(큰 글자 두 장)로 바꿈. 표에 있던 자세한 항목은 노트로.
    twoSides(s, [
      {
        tone: TINT.blue, color: COLOR.laptop, big: "탭마다 따로", name: [{ text: "st.session_state", code: true }], what: "대화 기록", until: "새로고침하면 지워집니다",
        // 브라우저 탭 세 개
        draw: (cx, y, c) => [-1.35, 0, 1.35].forEach((dx) => {
          const left = cx + dx - 0.55;
          d.box(s, { x: left, y, w: 1.1, h: 1.15, fill: HEX.canvas, line: c, lineW: 3, radius: R.lg });
          d.box(s, { x: left, y, w: 1.1, h: 0.27, fill: c, line: null, radius: 0.08 });
          [0.55, 0.8].forEach((dy) => line(s, left + 0.22, y + dy, left + 0.88, y + dy, c, 3));
        }),
      },
      { tone: TINT.violet, color: COLOR.api, big: "앱에 하나만", name: [{ text: "@st.cache_resource", code: true }], what: "제미나이 연결", until: "서버를 끌 때까지 남습니다", draw: (cx, y, c) => counter(s, cx - 0.96, y, 1.92, c) },
    ]);
    s.addNotes(
      "핵심(말로, 화면에는 없음): 연결(client)은 앱 전체가 하나를 같이 쓰고, 대화(chat_session)는 브라우저 탭마다 따로 챙깁니다.\n" +
        "[6-09 개념 비교] 자세한 항목(말로, 2026-12-21 화면의 표에서 옮김). st.session_state: 범위 = 브라우저 탭 하나 / 지워질 때 = 새로고침·탭 닫기 / 담는 것 = 대화 기록, 카운트. @st.cache_resource: 범위 = 앱 전체(모든 탭 공유) / 지워질 때 = 서버 종료 / 담는 것 = API 클라이언트(연결).\n" +
        "말로(도해는 뺐음): 브라우저 탭을 두 개 열면 탭마다 대화가 따로 남는다(session_state). 연결(client)은 모든 탭이 하나를 같이 쓴다(cache_resource). \"대화는 탭마다 따로, 연결은 앱 전체에 하나만.\"\n" +
        "직접 보여 주려면(말로, 옛 3-06 새 탭 실험을 2026-12-21 옮김): 새 탭에서 같은 주소(localhost:8501)를 연다. 먼저 열어 둔 탭의 대화는 그대로 남고 새 탭은 빈 대화로 시작한다. 세션(Session) = 브라우저 탭 하나가 앱에 접속해 있는 동안 유지되는 단위. 확인한 뒤 새 탭은 닫고 원래 탭으로 돌아온다."
    );
  }

  // ═════════ 6-10 싱글턴 소개: 에코봇에서 한 줄 바꾸기 ═════════
  {
    const s = d.slide("6-10", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 싱글턴", title: "싱글턴 메시지 보내기" });
    // 2026-12-21 사용자 요청: 부제와 가운데 화살표 글을 빼고 설명을 아래 회색 목록 상자로.
    const hc = 1.95, between = 0.14;
    d.code(s, { light: true,
      x: M.L, y: T0, w: M.W, h: hc, file: "echobot.py", right: "에코봇", start: 21, size: 14.5, focus: [2], name: "코드 echobot.py",
      lines: [
        '    with st.chat_message("assistant"):',
        "        response = prompt",
        "        st.markdown(response)",
        '    st.session_state.messages.append({"role": "assistant", "content": response})',
      ],
    });
    d.code(s, { light: true,
      x: M.L, y: T0 + hc + between, w: M.W, h: hc, file: "single_turn.py", right: "싱글턴", start: 40, size: 14.5, focus: [2, 3, 4], name: "코드 single_turn.py",
      lines: [
        '    with st.chat_message("assistant"):',
        "        response = client.models.generate_content(model=MODEL_NAME, contents=prompt)",
        "        st.markdown(response.text)",
        '    st.session_state.messages.append({"role": "assistant", "content": response.text})',
      ],
    });
    notesBox(s, T0 + hc * 2 + between * 2, [
      "`client.models.generate_content()` : 방금 입력한 글 하나만 제미나이에게 보냅니다.",
      "`response.text` : 받은 답에서 글만 꺼냅니다.",
    ], 4);
    s.addNotes(
      "[6-10 싱글턴 소개] 위: examples/02_echobot/echobot.py 21~24행. 아래: examples/03_chatbot/single_turn.py 40~43행(줄 번호는 파일과 같다). 에코봇의 response = prompt를 제미나이 호출로 바꾼 것이 핵심이다. single_turn.py는 에코봇 뼈대에 chatbot.py의 연결 준비(1~24행: genai 가져오기, load_dotenv, get_client())를 붙이고 이 자리만 바꾼 파일이다.\n" +
        "말로: 바뀌는 핵심은 response = prompt 한 줄. client.models.generate_content(model=MODEL_NAME, contents=prompt)는 방금 입력한 글 하나를 보내고 답을 받는다. 답은 글자가 아니라 응답 객체라서 글은 response.text로 꺼낸다(42·43행도 그래서 .text가 붙음). messages 리스트 초기화·for 문·사용자 글 append는 에코봇과 똑같다. 화면에는 대화가 쌓이지만 제미나이에게는 가지 않으므로 \"내 이름이 뭐였지?\"에 답하지 못한다. 이렇게 한 번 묻고 한 번 답하는 방식을 싱글턴이라 한다.\n" +
        "핵심(말로): 대화 기록(messages)은 화면에만 남고 제미나이에게는 가지 않는다. 그래서 앞 대화를 기억하지 못한다(싱글턴).\n" +
        "다음 장(빌드업 4): 대화를 기억하게 하려면 messages 대신 chat_session을 쓴다(멀티턴)."
    );
  }

  // ═════════ 6-11 빌드업 4 (1/2): 챗 세션 생성 및 보관하기 ═════════
  {
    const s = d.slide("6-11", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 4 (1/2)", title: "챗 세션 생성 및 보관하기" });
    // 2026-12-21 사용자 요청: 부제와 흰 카드를 빼고 두 줄의 설명을 아래 회색 목록 상자로.
    codeWithNotes(s, range(26, 27), [
      'if "chat_session" not in st.session_state:',
      "    st.session_state.chat_session = client.chats.create(model=MODEL_NAME)",
    ], [
      '`if "chat_session" not in st.session_state` : 챗 세션이 아직 없을 때만 만듭니다.',
      "`client.chats.create()` : 대화 기록이 쌓일 챗 세션을 만듭니다.",
      "`st.session_state.chat_session` : 만든 챗 세션을 세션 스테이트에 보관합니다.",
    ], { hc: 2.05, size: 17.5, lh: 1.9, focus: [2], gap: 14 });
    s.addNotes(
      "[6-11 빌드업 4 (1/2) 챗 세션 생성 및 보관하기] chatbot.py 26~27행(줄 번호는 파일과 같다). 27행 client.chats.create(model=MODEL_NAME)에 노란 줄.\n" +
        "말로: 에코봇의 messages = [] 자리. 에코봇은 대화를 우리가 리스트에 직접 쌓았지만, 여기서는 챗 세션이 대화 기록을 들고 있다. if 문으로 처음 한 번만 만들고, 다시 실행될 때는 세션 스테이트에 넣어 둔 것을 그대로 쓴다.\n" +
        "포인트: 두 가지 ‘세션’ 구분하기 — st.session_state(Streamlit의 탭 저장소) 안에 chat_session(제미나이와 나누는 대화 묶음)을 보관한다."
    );
  }

  // ═════════ 6-12 빌드업 4 (2/2): 챗 세션으로 메시지 보내기 ═════════
  {
    const s = d.slide("6-12", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 4 (2/2)", title: "챗 세션으로 메시지 보내기" });
    // 2026-12-21 사용자 요청: 부제를 빼고 노란 줄 두 개의 설명을 아래 회색 목록 상자로.
    codeWithNotes(s, range(36, 42), [
      'if prompt := st.chat_input("챗봇에게 물어보기"):',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = st.session_state.chat_session.send_message(prompt)",
      "        st.markdown(response.text)",
    ], [
      "`send_message(prompt)` : 새 글을 챗 세션으로 보내고 답을 받습니다.",
      "`response.text` : 받은 답에서 글만 꺼내 보여 줍니다.",
    ], { hc: 3.55, size: 18.5, focus: [6, 7], gap: 8 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): send_message가 새 글과 답을 챗 세션에 쌓아 두므로 에코봇의 append가 필요 없습니다.\n" +
        "[6-12 빌드업 4 (2/2) 챗 세션으로 메시지 보내기] chatbot.py 36~42행(줄 번호는 파일과 같다). 41행 send_message, 42행 response.text에 노란 줄.\n" +
        "말로: 앞 장 싱글턴(single_turn.py 41행)의 client.models.generate_content(...) 자리가 st.session_state.chat_session.send_message(prompt)로 바뀐다. 챗 세션은 지금까지의 기록 전체에 새 글을 붙여 보내고, 받은 답도 기록에 쌓는다. 그래서 에코봇·싱글턴처럼 messages에 append 하는 줄이 없다. 답 글은 그대로 response.text로 꺼낸다."
    );
  }

  // ═════════ 6-13 · 6-14 응답과 기록의 구조 (도해) ═════════
  // 2026-12-21 사용자 결정: 시안 7개 중 A(나뭇가지)와 G(기록 목록과 조각)를 둘 다 넣음.
  // 6-13과 6-14가 같은 색을 쓴다: content = 파랑, role = 보라, parts·text = 주황.
  const FIELD = {
    content: { color: COLOR.laptop, bg: TINT.blue.bg },
    role: { color: COLOR.api, bg: TINT.violet.bg },
    parts: { color: COLOR.key, bg: TINT.orange.bg },
  };
  const framed = (s, x, y, w, h, color, fill, lineW = 2) => d.box(s, { x, y, w, h, fill, line: color, lineW, radius: R.lg });

  // ═════════ 6-13 빌드업 5 (1/3): 응답 구조 ═════════
  {
    const s = d.slide("6-13", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 5 (1/3)",
      title: "응답 구조",
      subtitle: "답은 여러 겹으로 되어 있고, 글은 가장 안쪽 `text`에 있습니다.",
    });
    const gap = 0.45, cw = (M.W - gap * 4) / 5, bh = 1.8;
    const x = (col) => M.L + col * (cw + gap);
    const yMid = T + (H - bh) / 2, yUp = T + 0.3, yDown = B - 0.3 - bh;
    const { content, role, parts } = FIELD;
    const node = (col, y, name, text, color, fill = HEX.canvas) => {
      framed(s, x(col), y, cw, bh, color, fill);
      mono(s, name, x(col), y + 0.4, cw, 0.5, { size: 21, bold: true, color: color === HEX.stone ? HEX.ink : color });
      label(s, text, x(col), y + 0.98, cw, 0.42, { size: 18, color: HEX.slate });
    };
    node(0, yMid, "response", "받은 답 전체", HEX.stone);
    node(1, yMid, "candidates", "답 후보 목록", HEX.stone);
    node(2, yMid, "content", "답의 내용", content.color, content.bg);
    node(3, yUp, "role", "누가 말했나", role.color, role.bg);
    node(4, yUp, '"model"', "제미나이", role.color);
    node(3, yDown, "parts", "조각 목록", parts.color, parts.bg);
    node(4, yDown, "text", "답으로 온 글", parts.color);
    const cy = yMid + bh / 2, xj = x(2) + cw + gap / 2 - 0.05;
    [0, 1].forEach((i) => arrow(s, x(i) + cw + 0.05, cy, x(i + 1) - 0.05, cy, HEX.slate, 3));
    // content에서 두 갈래로
    line(s, x(2) + cw + 0.05, cy, xj, cy, HEX.slate, 3);
    line(s, xj, yUp + bh / 2, xj, yDown + bh / 2, HEX.slate, 3);
    [yUp, yDown].forEach((y) => {
      arrow(s, xj, y + bh / 2, x(3) - 0.04, y + bh / 2, HEX.slate, 3);
      arrow(s, x(3) + cw + 0.05, y + bh / 2, x(4) - 0.05, y + bh / 2, HEX.slate, 3);
    });
    s.addNotes(
      "[6-13 빌드업 5 (1/3) 응답 구조] 도해만 보여 주는 장(정적 도해 S6, 시안 A). 앞 장(6-12)의 response.text에서 이어, 답(response)이 어떻게 생겼는지 왼쪽에서 오른쪽으로 읽는다.\n" +
        "말로: 앞 장에서 쓴 response.text는 이 길을 대신 따라가 글만 꺼내 주는 지름길이다. 답 하나를 보여 줄 때는 이것으로 충분하다.\n" +
        "candidates는 chatbot.py에 나오지 않는 이름이다. '답 후보를 담는 목록이고 보통 하나만 온다' 정도로만 말하고 넘어간다. 기억할 것은 content 안의 role과 parts이다. 다음 장(6-14 대화 기록 구조)에서 같은 content가 기록에 쌓인 모습을 본다."
    );
  }

  // ═════════ 6-14 빌드업 5 (2/3): 대화 기록 구조 ═════════
  {
    const s = d.slide("6-14", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 빌드업 5 (2/3)",
      title: "대화 기록 구조",
      subtitle: "기록 한 줄(`content`)은 역할(`role`)과 조각(`parts`)으로 되어 있습니다.",
    });
    const left = { align: "left" }, { content, role, parts } = FIELD;
    d.box(s, { x: M.L, y: T, w: M.W, h: H, fill: HEX.surface, line: null, radius: R.lg });
    mono(s, "get_history()", M.L + 0.3, T + 0.1, 2.3, 0.46, { size: 19, bold: true, ...left });
    label(s, "대화 기록 목록", M.L + 2.6, T + 0.1, 4, 0.46, { size: 18, color: HEX.slate, ...left });
    const top = 0.62, gap = 0.2, h = (H - top - 0.25 - gap) / 2, x = M.L + 1.75, w = M.W - 2.0;
    const rows = [
      { nth: "첫 번째", who: "내 질문", name: "user", texts: ["안녕"] },
      { nth: "두 번째", who: "제미나이 답", name: "model", texts: ["안녕하세요!", "무엇을 도와드릴까요?"] },
    ];
    rows.forEach((row, i) => {
      const y = T + top + i * (h + gap);
      label(s, row.nth, M.L + 0.1, y + h / 2 - 0.42, 1.55, 0.42, { size: 19, bold: true });
      label(s, row.who, M.L + 0.1, y + h / 2, 1.55, 0.4, { size: 16, color: HEX.slate });
      framed(s, x, y, w, h, content.color, content.bg);
      mono(s, "content", x + 0.22, y + 0.08, 2, 0.4, { size: 17, bold: true, color: content.color, ...left });
      const iy = y + 0.54, ih = h - 0.74, rw = 2.0, px0 = x + rw + 0.4, pw = w - rw - 0.62;
      framed(s, x + 0.22, iy, rw, ih, role.color, role.bg, 1.5);
      mono(s, "role", x + 0.22, iy + ih / 2 - 0.4, rw, 0.36, { size: 15, color: role.color });
      mono(s, `"${row.name}"`, x + 0.22, iy + ih / 2 - 0.04, rw, 0.42, { size: 19, bold: true });
      framed(s, px0, iy, pw, ih, parts.color, parts.bg, 1.5);
      mono(s, "parts", px0 + 0.18, iy + 0.05, 1.2, 0.34, { size: 15, color: parts.color, ...left });
      const tg = 0.16, tw = (pw - 0.36 - tg * (row.texts.length - 1)) / row.texts.length;
      row.texts.forEach((text, k) => {
        const tx = px0 + 0.18 + k * (tw + tg), ty = iy + 0.42, th = ih - 0.58;
        white(s, tx, ty, tw, th, parts.color);
        mono(s, "text", tx + 0.14, ty, 0.7, th, { size: 14, color: parts.color, ...left });
        label(s, text, tx + 0.74, ty, tw - 0.8, th, { size: 18, bold: true, ...left });
      });
    });
    s.addNotes(
      "[6-14 빌드업 5 (2/3) 대화 기록 구조] 도해만 보여 주는 장(정적 도해 S6, 시안 G). 앞 장(6-13)에서 본 content가 대화 기록에 한 줄씩 쌓인 모습이다. get_history()는 이 목록을 돌려준다.\n" +
        "말로: 질문 한 번에 기록이 두 줄 생긴다. 내 질문은 role이 \"user\", 제미나이 답은 role이 \"model\"이다. 글은 parts 안의 text에 있다. 기록이 여러 줄이고 그 안의 조각도 여러 개일 수 있어서, 다음 장(6-15 대화 다시 그리기)의 반복문이 두 번 돈다.\n" +
        "강사 참고: 제미나이 답의 조각을 둘로 나눈 것은 '조각이 여러 개일 수 있다'를 보이려고 만든 예시다. 글로만 답할 때는 보통 조각이 하나다. 3차시에서 function_call·function_response 조각이 더해진다(말로)."
    );
  }

  // ═════════ 6-15 빌드업 5 (3/3): 대화 다시 그리기 ═════════
  {
    const s = d.slide("6-15", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 5 (3/3)", title: "대화 다시 그리기" });
    // 2026-12-21 사용자 요청: 부제와 카드 세 장을 빼고 한 줄씩 아래 회색 목록 상자로. 카드의 자세한 설명은 노트로.
    codeWithNotes(s, range(30, 33), [
      "for content in st.session_state.chat_session.get_history():",
      '    with st.chat_message("assistant" if content.role == "model" else "user"):',
      "        for part in content.parts:",
      "            st.markdown(part.text)",
    ], [
      "`get_history()` : 챗 세션이 쌓아 둔 기록을 한 줄씩 꺼냅니다.",
      '`"model"` → `"assistant"` : 제미나이의 역할 이름을 Streamlit 이름으로 바꿉니다.',
      "`part.text` : 기록 한 줄에 든 조각에서 글을 꺼내 보여 줍니다.",
    ], { hc: 2.3, size: 16.5, focus: [1, 2, 3, 4], gap: 14 });
    s.addNotes(
      "[6-15 빌드업 5 (3/3) 대화 다시 그리기] chatbot.py 30~33행(줄 번호는 파일과 같다). 30~33행 모두 노란 줄. 다시 실행될 때마다 챗 세션의 기록을 꺼내 역할에 맞는 말풍선에 다시 그린다. 아래 회색 상자가 30행 → 31행 → 32~33행 순서로 한 줄씩 푼다.\n" +
        "기록 꺼내기(30행, 말로): 에코봇의 for message in st.session_state.messages: 자리. 에코봇은 우리가 쌓은 리스트를 돌았지만, 여기서는 챗 세션이 쌓아 둔 기록(get_history())을 돈다. 파일에서는 이 부분(30~33행)이 보내기(36~42행)보다 위에 있어서, 다시 실행될 때마다 지난 대화를 먼저 그린 뒤 입력창을 보여 준다.\n" +
        "역할 이름 맞추기(31행): 제미나이는 자신의 역할을 \"model\"이라 부르고 Streamlit 말풍선은 \"assistant\"라 부르므로 \"assistant\" if content.role == \"model\" else \"user\"로 이름을 맞춘다. \"user\"는 그대로.\n" +
        "조각 꺼내기(32~33행): 앞 장(6-14 대화 기록 구조)에서 본 대로 content.parts는 조각 목록이고 글은 part.text에 있다. 그래서 반복문이 content → part 두 번 돈다. 3차시에서 function_call·function_response 조각이 더해진다(말로)."
    );
  }

  // ═════════ 6-16 개념 비교: 싱글턴 vs 멀티턴 ═════════
  {
    const s = d.slide("6-16", "CONTENT", SEC);
    d.header(s, { kicker: "개념 비교 · 싱글턴과 멀티턴", title: "싱글턴 vs 멀티턴" });
    // 2026-12-21 사용자 요청: 네 줄짜리 비교 표를 6-09와 같은 큰 글자 두 장으로. 진한 말풍선 = 새 글, 빈 말풍선 = 지난 대화.
    const bubble = (cx, y, c, fill) => s.addShape("wedgeRoundRectCallout", { x: cx - 0.58, y: y + 0.12, w: 1.16, h: 0.76, fill: { color: fill }, line: { color: c, width: 3 } });
    twoSides(s, [
      { tone: TINT.orange, color: COLOR.key, big: "새 글만 보내기", name: [{ text: "싱글턴  " }, { text: "generate_content()", code: true }], what: "“내 이름이 뭐였지?”", until: "모른다고 답합니다", draw: (cx, y, c) => bubble(cx, y, c, c) },
      {
        tone: TINT.blue, color: COLOR.laptop, big: "기록까지 보내기", name: [{ text: "멀티턴  " }, { text: "send_message()", code: true }], what: "“내 이름이 뭐였지?”", until: "“OO 님”이라고 답합니다",
        draw: (cx, y, c) => [[-1.4, HEX.canvas], [0, HEX.canvas], [1.4, c]].forEach(([dx, fill]) => bubble(cx + dx, y, c, fill)),
      },
    ]);
    s.addNotes(
      "핵심(말로, 화면에는 없음): 화면에 대화가 남아 있어도 보내지 않은 대화는 모델이 모릅니다. 기록을 함께 보내야 멀티턴이 됩니다.\n" +
        "[6-16 개념 비교: 싱글턴 vs 멀티턴] 그림: 진한 말풍선은 새 글, 빈 말풍선은 지난 대화다. 예제 파일은 싱글턴이 examples/03_chatbot/single_turn.py(강사 시연), 멀티턴이 examples/03_chatbot/chatbot.py이다.\n" +
        "싱글턴: 한 번 묻고 한 번 답하고 끝. client.models.generate_content(...)는 방금 입력한 글 하나만 보낸다. 멀티턴: 여러 번 주고받으며 앞 대화를 이어 감. chat_session.send_message(...)는 챗 세션이 들고 있는 지금까지의 대화 전체에 새 글을 붙여 보낸다.\n" +
        "말로: \"내 이름은 OO야\" → \"내 이름이 뭐였지?\"를 물으면 싱글턴은 모른다고 하고, 멀티턴은 OO 님이라고 답한다. 싱글턴 쪽 화면에도 앞 대화가 말풍선으로 남아 있지만(session_state.messages), 그것은 화면용 기록일 뿐 제미나이에게 보내지 않았다. 왜 그런지는 다음 두 장(원리 해부: 6-17 싱글턴, 6-18 멀티턴)에서 본다.\n" +
        "시연을 한다면(강사만, 1~2분): uv run streamlit run examples/03_chatbot/single_turn.py 로 띄워 위 두 질문을 해 보고, 끝나면 Ctrl + C 후 chatbot.py를 다시 실행한다. single_turn.py는 chatbot.py에서 messages 리스트(에코봇과 같음)를 쓰고 41행만 generate_content로 바꾼 파일이다."
    );
  }

  // ═════════ 6-17 원리 해부: 싱글턴은 새 글만 보낸다 ═════════
  {
    const s = d.slide("6-17", "CONTENT", SEC);
    d.header(s, { kicker: "원리 해부", title: "모델은 대화를 기억하지 못합니다: 싱글턴" });
    // 2026-12-21 사용자 요청: 멀티턴 영상(6-18) 앞에 같은 모양의 싱글턴 영상을 넣음. 자리와 박자가 같아 넘기면서 견줄 수 있다.
    d.video(s, {
      file: path.join(REPO, MEDIA, "chat-history-single.mp4"), cover: path.join(REPO, MEDIA, "chat-history-single.png"),
      x: M.L, y: T0, w: M.W, h: (M.W * 852) / 1920, sec: 15.9, name: "모션 도해 M3 싱글턴",
      alt: "화면에 지난 대화가 남아 있어도 1턴과 2턴 모두 새 글 하나만 제미나이로 가고, 제미나이가 이름을 모르겠다고 답하는 모습",
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 화면에 대화가 남아 있어도, 보내지 않은 대화는 모델이 모릅니다.\n" +
        "[6-17 원리 해부: 모델은 대화를 기억하지 못합니다: 싱글턴] 영상(모션 도해 M3 1막, 15.9초, 소리 없음): 다음(클릭·화살표)을 누르면 시작하고, 재생 중 영상을 누르면 멈춘다. 마지막 장면에서 멈춘 채 끝난다.\n" +
        "색(6-16과 같음): 진한 파랑 = 새 글, 빈 말풍선 = 지난 대화, 진한 초록 = 제미나이의 새 답.\n" +
        "짚을 곳: ① 1턴 ‘내 이름은 OO야’: 새 글 하나가 갑니다(1개). ② 답하고 나면 제미나이는 다시 ‘비어 있음’입니다. ③ 2턴 ‘내 이름이 뭐였지?’: 화면에는 앞 대화가 그대로 남아 있지만 이번에도 새 글 하나만 갑니다(그대로 1개). 그래서 제미나이는 이름을 모릅니다.\n" +
        "코드로는 generate_content(model=MODEL_NAME, contents=prompt)다(6-10, single_turn.py 41행). 화면의 말풍선은 session_state.messages에 있는 화면용 기록이다.\n" +
        "다음 장(6-18 멀티턴)으로 이어 주는 말: 그럼 어떻게 해야 이름을 기억할까요? 지난 대화를 새 글과 함께 보내면 됩니다. 그 일을 챗 세션이 해 줍니다.\n" +
        `영상 파일 ${MEDIA}/chat-history-single.mp4`
    );
  }

  // ═════════ 6-18 원리 해부: 모델은 대화를 기억하지 못한다 ═════════
  {
    const s = d.slide("6-18", "CONTENT", SEC);
    d.header(s, { kicker: "원리 해부", title: "모델은 대화를 기억하지 못합니다: 멀티턴" });
    // 2026-12-21 사용자가 모션 시안 A(묶음이 오가기)에 "비어 있음"과 → 위 "1개 → 3개"를 더한 개선안을 골라 자리 표시 대신 넣음. 1920×852라 본문 자리에 꼭 맞는다.
    d.video(s, {
      file: path.join(REPO, MEDIA, "chat-history.mp4"), cover: path.join(REPO, MEDIA, "chat-history.png"),
      x: M.L, y: T0, w: M.W, h: (M.W * 852) / 1920, sec: 15.7, name: "모션 도해 M3",
      alt: "1턴에는 새 글 하나가, 2턴에는 지난 대화 두 줄과 새 글이 한 묶음으로 챗 세션에서 제미나이로 가고, 제미나이는 답할 때마다 비워지는 모습",
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 대화를 기억하는 것은 모델이 아니라 챗 세션입니다. 대화가 길어질수록 한 번에 보내는 글도 늘어납니다.\n" +
        "[6-18 원리 해부: 모델은 대화를 기억하지 못합니다: 멀티턴] 영상(모션 도해 M3, 15.7초, 소리 없음): 다음(클릭·화살표)을 누르면 시작하고, 재생 중 영상을 누르면 멈춘다. 마지막 장면에서 멈춘 채 끝난다.\n" +
        "색(6-16·6-17과 같음): 진한 파랑 = 새 글, 빈 말풍선 = 지난 대화, 진한 초록 = 제미나이의 새 답.\n" +
        "짚을 곳: ① 1턴 ‘내 이름은 OO야’: 방금 입력한 글이 그대로 갑니다(1개). ② 답하고 나면 제미나이는 다시 ‘비어 있음’이고, ‘저장한 것: 없음’은 끝까지 그대로입니다. ③ 2턴 ‘내 이름이 뭐였지?’: 챗 세션이 앞의 두 줄(‘내 이름은 OO야’, ‘반가워요, OO 님’)에 새 글을 붙여 통째로 보냅니다(3개). 그래서 이름을 답할 수 있습니다.\n" +
        "마지막 장면에는 3개만 남으므로, 앞 장(6-17 싱글턴)에서는 2턴에도 1개였다는 것을 말로 견준다.\n" +
        `영상 파일 ${MEDIA}/chat-history.mp4`
    );
  }

  // ═════════ 6-19 제미나이 챗봇 핵심 요약 ═════════
  {
    const s = d.slide("6-19", "DARK", SEC);
    s.addText("정리 · 제미나이 챗봇 핵심 요약", { placeholder: "kicker" });
    s.addText(
      [
        { text: "모델은 대화를 ", options: { lineSpacing: 66 } },
        { text: "기억하지 못합니다.", options: { color: HEX.kickerRose, breakLine: true } },
        { text: "우리 앱이 기록 전체를 ", options: { lineSpacing: 66 } },
        { text: "매번 다시", options: { color: HEX.kickerRose } },
        { text: " 보냅니다." },
      ],
      {
        // 두 줄만 남은 장이라 패널 가운데에 크게 둔다 (2026-12-07). 레이아웃 제목 자리는 위치·크기를 바꿀 수 없어 글상자로 넣는다.
        x: PANEL.x + PANEL.padX, y: PANEL.y + PANEL.padY + px(40), w: PANEL.w - PANEL.padX * 2, h: PANEL.h - PANEL.padY * 2 - px(80),
        fontFace: "Pretendard", fontSize: 46, bold: true, color: HEX.onDark, charSpacing: -0.9, margin: 0, align: "left", valign: "middle",
        objectName: "제목 제미나이 챗봇 핵심 요약",
      }
    );
    s.addNotes(
      "[6-19 제미나이 챗봇 핵심 요약] 화면에는 두 줄 메시지만 둔다(2026-12-07, 되짚기 카드와 3차시 예고는 뺌). 정리는 이 장 하나다(옛 구간 2-5). 5분 중 남는 시간은 1차시 설치가 길어졌을 때 메우는 여유이자 질문 시간으로 쓴다(강의계획서: 2차시 여유는 마지막 5분).\n" +
        "되짚기(말로): @st.cache_resource로 연결은 한 번만(client를 앱 전체가 같이 씀) / chat_session이 기록 전체를 매번 다시 보냄(대화를 기억하는 것은 챗 세션) / get_history()로 저장된 대화 다시 그리기(\"model\" → \"assistant\"로 이름 맞추기).\n" +
        "3차시 예고(말로): 이제 대답은 잘하지만 말투가 평범하고 말만 할 줄 압니다. 3차시에는 개성 있는 페르소나를 입히고, 직접 화면 색을 바꾸는 도구를 쥐여 줍니다!"
    );
  }
};
