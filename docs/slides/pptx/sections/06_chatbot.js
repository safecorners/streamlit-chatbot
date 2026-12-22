"use strict";
/** 6 제미나이 챗봇 (6-01 ~ 6-19) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { makeFigures } = require("./figures");
const { makeLayouts } = require("./layouts");
const REPO = path.join(__dirname, "../../../..");
const MEDIA = "docs/slides/deck/assets/media/lesson2";

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, PANEL } = d;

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
  }

  // 회색 목록 상자 · 큰 글자 두 장 · 코드 + 회색 목록 상자는 구간 7과 함께 쓴다(layouts.js).
  const { notesBox, twoSides, codeWithNotes } = makeLayouts(d);

  // ═════════ 6-03 빌드업 1: Gemini SDK와 모델 이름 ═════════
  {
    const s = d.slide("6-03", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 1", title: "제미나이 SDK 가져오기와 모델 설정" });
    codeWithNotes(s, [2, "⋮", 11], ["from google import genai", "", 'MODEL_NAME = "gemini-3.5-flash-lite"'], [
      "`from google import genai` : 제미나이 API 요청을 함수로 감싸 둔 SDK를 가져옵니다.",
      "`MODEL_NAME` : 대화할 제미나이 모델의 이름을 정해 둡니다.",
    ]);
  }

  // ═════════ 6-04 빌드업 2 (1/2): 환경 변수 모듈 가져오기 ═════════
  {
    const s = d.slide("6-04", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 2 (1/2)", title: "환경 변수 모듈 가져오기" });
    codeWithNotes(s, [4, 5], ["import os", "from dotenv import load_dotenv"], [
      "`import os` : 환경 변수를 꺼낼 때 쓰는 파이썬 기본 모듈입니다.",
      "`from dotenv import load_dotenv` : `.env` 파일을 읽는 함수를 가져옵니다.",
    ], { lh: 1.9 });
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
  }

  // ═════════ 6-08 빌드업 3 (3/3): 연결을 한 번만 만들기 ═════════
  {
    const s = d.slide("6-08", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 빌드업 3 (3/3)", title: "리소스 캐시: 연결을 한 번만 만들기" });
    const nums = range(13, 24);
    codeWithNotes(s, nums, fromFile(nums), [
      "`@st.cache_resource` : 처음 만든 연결을 저장해 두고, 다시 실행될 때마다 그대로 씁니다.",
    ], { hc: 4.25, size: 15, lh: 1.36, focus: [1] });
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
  }
};
