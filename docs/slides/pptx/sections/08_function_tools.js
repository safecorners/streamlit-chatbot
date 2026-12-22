"use strict";
/** 8 Function tools (8-01 ~ 8-13) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { makeFigures } = require("./figures");
const { makeLayouts } = require("./layouts");
const { makeBrowser } = require("./browser");
const { relAlt, SANS, px } = require("../lib");

const CAP = path.join(__dirname, "..", "assets", "captures");
const REPO = path.join(__dirname, "../../../..");
const MEDIA = "docs/slides/deck/assets/media/lesson3";

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R } = d;
  const { COLOR, label, mono, arrow } = makeFigures(d);
  const { threeSides, codeWithNotes } = makeLayouts(d); // 구간 6·7과 같은 모양
  const { browser } = makeBrowser(d);
  const FILE = "function_tools.py";
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

  // ═════════ 8-01 팔레트 앱 화면 ═════════
  // 2026-12-22 사용자 요청: 코드를 보기 전에 팔레트 앱 화면부터 보여 준다. 누르기 전과 뒤를 나란히(실제 화면 캡처).
  // 같은 날 사용자 요청으로 8-02의 실행 터미널을 이 장으로 옮김. 실행 → 화면 순서라 터미널을 위에 둔다.
  {
    const s = d.slide("8-01", "CONTENT", SEC);
    d.header(s, { kicker: "실행 · 1단계 팔레트 확인", title: "팔레트 앱 둘러보기", subtitle: "먼저 버튼으로 색을 바꾸는 앱을 확인합니다. 이 일을 곧 제미나이에게 맡깁니다." });
    const ht = 0.95, yl = T + ht + 0.15;
    d.terminal(s, { x: M.L, y: T, w: M.W, h: ht, light: true, prompt: "> ", cmds: ["uv run streamlit run examples/05_function_tools/palette.py"] });
    const cw = (M.W - G) / 2, hl = 0.45, y = yl + hl, h = B - y, BAR = px(40), inb = 0.012;
    [["처음 화면", "8-01-before.png"], ["[하늘색] 버튼을 누른 뒤", "8-01-after.png"]].forEach(([name, shot], i) => {
      const x = M.L + i * (cw + G), file = path.join(CAP, shot);
      d.txt(s, [{ t: [{ text: name, options: { fontSize: 20, fontFace: SANS, color: HEX.ink, bold: true } }] }], { x, y: yl, w: cw, h: hl - 0.05, valign: "middle", wrap: false, lh: 1.0 });
      browser(s, x, y, cw, h, []);
      s.addImage({ path: file, altText: relAlt(file), x: x + inb, y: y + BAR, w: cw - inb * 2, h: h - BAR - inb });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 버튼을 누르면 함수가 불리고, 왼쪽 팔레트 색이 바뀝니다. 이 색 바꾸기를 나중에 제미나이에게 맡깁니다.\n" +
        "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
        "[8-01 1단계 팔레트 확인] Ctrl + C 후 uv run streamlit run examples/05_function_tools/palette.py. 화면의 두 그림은 실행하면 나올 모습이다. 버튼 코드는 다음 장(8-02)에서 본다.\n" +
        "확인(말로, 화면에는 없음): \"하늘색·분홍색 버튼을 누르면 왼쪽 사이드바 상자 색이 바뀌나요? 함수가 돌려준 사전이 버튼 아래에 보이나요?\"\n" +
        "짚을 곳: ① 처음에는 팔레트가 흰색입니다. ② [하늘색]을 누르면 팔레트가 하늘색으로 바뀝니다. ③ 버튼 아래에 나온 글은 함수가 돌려준 사전입니다(status, message). 8-06에서 이 사전을 만드는 코드를 보고, 8-09에서 제미나이가 받는 실행 결과로 다시 만난다.\n" +
        "화면 캡처: assets/captures/8-01-before.png, 8-01-after.png. examples/05_function_tools/palette.py를 2026-12-22 맥 브라우저에서 실제로 띄워 찍었다. 오른쪽 위 Streamlit 메뉴는 숨기고 찍었다." +
        "\n시간(말로): 2분. 구간 시작부터 2분 30초까지.\n" +
        "다음 장으로 이어 주는 말: 방금 버튼을 눌렀을 때 어떤 코드가 실행됐는지 일곱 줄만 보겠습니다."
    );
  }

  // ═════════ 8-02 palette.py 코드 ═════════
  {
    const s = d.slide("8-02", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 1단계 팔레트 확인", title: "버튼으로 함수 호출하기", subtitle: "버튼을 누르면 `change_color` 함수를 호출합니다." });
    // 2026-12-22 사용자 요청: 원리 영상(8-03) 앞으로 옮김. 팔레트와 change_color를 직접 본 뒤 영상을 본다.
    // 2026-12-22 사용자 요청: 실행 터미널은 8-01로 옮기고, 코드 아래 회색 상자에 change_color가 돌려주는 값을 적음. 부제는 사용자 요청으로 남김.
    codeWithNotes(s, range(23, 29), [
      'if st.button("하늘색"):',
      '    result = change_color("#87CEEB")',
      "    st.json(result)",
      "",
      'if st.button("분홍색"):',
      '    result = change_color("#FFC0CB")',
      "    st.json(result)",
    ], [
      "`change_color(…)` : 색을 바꾸고, 결과를 JSON 모양의 사전(`dict`)으로 돌려줍니다.",
      "`st.json(result)` : 돌려받은 결과를 화면에 보여 줍니다.",
    ], { file: "palette.py", top: T, hc: 3.3, size: 18, lh: 1.5, focus: [2, 6], gap: 8 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 제미나이를 연결하기 전에, 색을 바꾸는 함수가 버튼으로는 잘 도는지부터 확인합니다.\n" +
        "[8-02 1단계 팔레트 확인] 앞 장(8-01)에서 띄운 앱의 버튼을 눌러 보며 코드와 견준다. 실행 명령은 8-01에 있다. 수록 코드는 버튼 부분 23~29행(줄 번호는 파일과 같다). 2026-12-07 사용자 요청으로 팔레트 확인·함수 설명·도구 연결을 장마다 나누면서, 이 장에 있던 change_color 함수 본문(8행, 15~20행)은 빼고 2단계 도구 함수(8-05 · 8-06)에서만 본다. palette.py 8~20행의 change_color는 function_tools.py 31~43행과 같은 함수다. 파일에는 사이드바 그리기(31행~)도 있다.\n" +
        "돌려주는 값(질문이 나오면): change_color가 돌려주는 것은 정확히는 파이썬 사전(dict)이다. 사전과 JSON은 모양이 거의 같아서 st.json이 그대로 JSON으로 보여 준다. 사전을 만드는 return 코드는 8-06에서 본다.\n" +
        "준비 줄(말로): 5~6행에서 처음 한 번만 st.session_state.box_color를 흰색(\"#FFFFFF\")으로 만들어 둔다.\n" +
        "다음 장(8-03)으로 이어 주는 말: 지금은 우리가 버튼을 눌러 함수를 불렀습니다. 이제 버튼 대신 제미나이에게 ‘오늘 좀 우울해’라고 말하면 같은 함수가 어떻게 불릴까요?" +
        "\n시간(말로): 1분. 구간 시작부터 3분 30초까지."
    );
  }

  // ═════════ 8-03 원리 해부: Function Calling ═════════
  {
    const s = d.slide("8-03", "CONTENT", SEC);
    d.header(s, { kicker: "원리 해부 · 함수 호출", title: "함수 호출(Function Calling) — 실행은 누가 할까?" });
    // 2026-12-22 사용자가 모션 시안 J2(화면 · 우리 앱 · 제미나이 세 칸)를 골라 자리 표시 대신 넣음. 1920×852라 본문 자리에 꼭 맞는다.
    d.video(s, {
      file: path.join(REPO, MEDIA, "function-calling.mp4"), cover: path.join(REPO, MEDIA, "function-calling.png"),
      x: M.L, y: T0, w: M.W, h: (M.W * 852) / 1920, sec: 16.7, name: "모션 도해 M4",
      alt: "질문과 도구 설명서가 우리 앱에서 제미나이로 가고, 제미나이가 호출 요청을 돌려주면 우리 앱이 함수를 실행해 화면의 팔레트 색을 바꾸고, 실행 결과를 받은 제미나이의 답이 우리 앱을 거쳐 화면에 나오는 모습",
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 제미나이는 내 함수를 직접 실행하지 못합니다. ‘이 함수를 이 값으로 불러 달라’고 요청할 뿐이고, 실행은 우리 앱이 합니다.\n" +
        "[8-03 원리 해부] 영상(모션 도해 M4, 16.7초, 소리 없음): 다음(클릭·화살표)을 누르면 시작하고, 재생 중 영상을 누르면 멈춘다. 마지막 장면에서 멈춘 채 끝난다.\n" +
        "앞 장(8-02)에서 버튼으로 부른 change_color와 팔레트가 그대로 나온다. 이번에는 버튼 대신 제미나이가 호출을 요청한다.\n" +
        "색: 진한 파랑 = 사용자 글, 주황 = 함수 호출에 오가는 것(호출 요청, 실행 결과), 진한 초록 = 제미나이의 답. 상자는 파랑 = 우리 앱, 초록 = 제미나이.\n" +
        "짚을 곳: ① ‘오늘 좀 우울해’가 화면에서 우리 앱으로 오고, 우리 앱이 도구 설명서를 붙여 제미나이로 보냅니다. ② 제미나이는 함수를 실행하지 않고 호출 요청 change_color(\"#87CEEB\")만 돌려줍니다. ③ 우리 앱이 함수를 실행해 팔레트 색을 바꿉니다. 팔레트로 가는 화살표는 우리 앱에서만 나옵니다. 그동안 제미나이는 결과를 기다립니다. ④ 실행 결과를 받은 제미나이가 답을 만들고, 그 답은 우리 앱을 거쳐 화면에 나옵니다. 마지막 장면에서 테두리가 켜진 두 상자(제미나이의 호출 요청, 우리 앱의 함수 실행)를 짚으며 ‘실행은 누가 할까요?’에 답합니다.\n" +
        "줄여 그린 것(질문이 나오면): 도구 설명서에는 값의 형식(hex_code: str)도 들어 있다. 실행 결과는 함수가 돌려준 사전({\"status\": \"success\", \"message\": \"#87CEEB으로 색상이 변경되었습니다.\"})에서 message만 보였다. 도구 설명서와 지난 대화는 보낼 때마다 다시 함께 가지만, 그림에는 새로 더해지는 것만 그렸다. 호출 요청을 받아 함수를 부르고 결과를 돌려보내는 일은 우리 앱 안의 SDK가 자동으로 한다. 이름은 호출 요청 = function_call, 실행 결과 = function_response(8-09에서 기록으로 다시 봅니다).\n" +
        "다음 장(8-04)으로 이어 주는 말: 제미나이는 도구 설명서만 보고 언제, 어떤 값으로 부를지 정했습니다. 그 설명서에는 무엇이 들어 있을까요?\n" +
        `영상 파일 ${MEDIA}/function-calling.mp4` +
        "\n시간(말로): 2분. 구간 시작부터 5분 30초까지."
    );
  }

  // ═════════ 8-04 개념 해부: 함수를 이해하는 방법 ═════════
  {
    const s = d.slide("8-04", "CONTENT", SEC);
    d.header(s, { kicker: "개념 해부 · 2단계 도구 함수", title: "인공지능이 함수를 이해하는 방법" });
    // 2026-12-21 사용자 요청: 코드를 보기 전에 세 가지만 먼저 보여 준다. 색 순서는 7-04와 같다.
    threeSides(s, [
      { big: "함수 이름", tone: TINT.blue, color: COLOR.laptop, name: "무엇을 부를지", lines: [], code: "change_color", what: "이 이름으로 호출을 요청합니다" },
      { big: "타입 힌트", tone: TINT.violet, color: COLOR.api, name: "어떤 값을 넣을지", lines: [], code: "hex_code: str", what: "글자로 된 색 코드를 넣습니다" },
      { big: "독스트링", tone: TINT.orange, color: COLOR.key, name: "언제 쓰는지", lines: [], code: '"""docstring"""', what: "컬러 박스 색을 바꿀 때 씁니다" },
    ], {
      dy: 0.25,
      extra: (item, x, cw, y) => {
        mono(s, item.code, x, y + 2.2, cw, 0.5, { size: 20, bold: true });
        label(s, item.what, x, y + 2.85, cw, 0.5, { size: 20 });
      },
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 제미나이는 함수 안의 코드를 보지 못합니다. 이름과 타입 힌트, 독스트링만 보고 이 함수를 쓸지 정합니다.\n" +
        "[8-04 개념 해부: 함수를 이해하는 방법] 코드를 보기 전에 이름 세 개를 먼저 익히는 장. 실제 코드는 다음 장(8-05)에서 같은 이름으로 찾아본다.\n" +
        "독스트링(docstring, 말로): 함수 첫 줄에 \"\"\"로 감싸 쓰는 설명이다. #으로 쓰는 주석과 다르다. 독스트링은 제미나이에게 전해지지만 # 주석은 전해지지 않는다.\n" +
        "타입 힌트(말로): 값의 자료형을 알려 주는 표시다. 타입 어노테이션이라고도 부르며 거의 같은 뜻으로 쓴다.\n" +
        "강사 참고(2026-12-21 google-genai 3.6.1로 확인): 매개변수 이름(hex_code), 기본값, 돌려주는 값의 타입(-> dict)도 함께 전해진다. 타입 힌트를 빼면 오류가 나고, 독스트링을 빼면 오류 없이 빈 설명이 전해진다." +
        "\n시간(말로): 30초. 구간 시작부터 6분까지.\n" +
        "다음 장으로 이어 주는 말: 방금 본 세 가지가 실제 코드에서는 어디에 있는지 바로 확인해 보겠습니다. (이 장은 짧게. # 주석과 독스트링의 차이는 다음 장에서 코드를 보며 한 번만 설명)"
    );
  }

  // ═════════ 8-05 · 8-06 함수 설명 ═════════
  // 2026-12-21 사용자 요청: 한 장이던 함수 설명을 제미나이가 읽는 부분(8-05)과 실행하고 돌려주는 부분(8-06)으로 나눔.
  {
    const s = d.slide("8-05", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 2단계 도구 함수 (1/2)", title: "함수 설명서 살펴보기" });
    codeWithNotes(s, range(31, 37), [
      "def change_color(hex_code: str) -> dict:",
      '    """',
      "    이 함수는 사이드바에 있는 컬러 박스의 색상을 변경합니다.",
      "",
      "    Args:",
      '        hex_code (str): 색상의 HEX 코드 (예: "#87CEEB")',
      '    """',
    ], [
      "`change_color` : 함수 이름입니다. 제미나이가 이 이름으로 호출을 요청합니다.",
      "`hex_code: str` : 타입 힌트입니다. 어떤 값을 넣어야 하는지 알려 줍니다.",
      '`"""…"""` : 독스트링(docstring)입니다. 언제 쓰는 도구인지 알려 줍니다.',
    ], { file: FILE, right: "palette.py와 같은 함수", hc: 3.3, size: 18, lh: 1.45, focus: [1, 2, 3, 4, 5, 6, 7], gap: 4 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 함수가 곧 모델이 읽는 설명서입니다(2026-12-10까지의 헤드라인). 함수의 타입 힌트와 docstring은 사람용 주석이 아니라 모델이 읽는 사용 설명서입니다.\n" +
        "[8-05 2단계 도구 함수 (1/2)] function_tools.py 31~37행. SDK가 함수 이름, 타입 힌트(hex_code: str), docstring(\"\"\"...\"\"\")을 읽어 제미나이에게 설명서로 보낸다. 함수가 실제로 하는 일(38~43행)은 다음 장(8-06)에서 본다.\n" +
        "주의(말로): 타입 힌트를 빼면 오류가 난다.\n" +
        "회색 상자 세 줄은 앞 장(8-04)의 세 가지와 같은 순서다: ① 31행 함수 이름 change_color, ② 31행 타입 힌트 hex_code: str, ③ 32~37행 docstring. 주석인 줄 알았던 docstring과 타입 힌트가 실제로는 제미나이에게 전달되는 도구 명세라는 점을 말로 강조한다." +
        "\n시간(말로): 1분. 구간 시작부터 7분까지.\n" +
        "다음 장으로 이어 주는 말: 제미나이가 읽는 설명서를 봤습니다. 이제 우리 앱이 색을 바꾸고 결과를 돌려주는 아랫부분을 봅니다."
    );
  }
  {
    const s = d.slide("8-06", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 2단계 도구 함수 (2/2)", title: "함수 실행 결과 돌려주기" });
    codeWithNotes(s, [31, "⋮", ...range(38, 43)], [
      "def change_color(hex_code: str) -> dict:",
      "",
      "    st.session_state.box_color = hex_code",
      "",
      "    return {",
      '        "status": "success",',
      '        "message": f"{hex_code}으로 색상이 변경되었습니다."',
      "    }",
    ], [
      "`st.session_state.box_color` : 받은 색을 저장합니다. 사이드바가 이 색을 씁니다.",
      "`return {…}` : 실행 결과입니다. 제미나이에게 다시 보냅니다.",
    ], { file: FILE, hc: 3.6, size: 18, lh: 1.45, focus: [3, 5, 6, 7, 8], gap: 10 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 함수는 색만 바꾸고 끝나지 않습니다. 무엇을 했는지 돌려줘야 제미나이가 결과를 알고 답할 수 있습니다.\n" +
        "[8-06 2단계 도구 함수 (2/2)] function_tools.py 38~43행(31행은 어느 함수인지 보이려고 함께 둠, 32~37행 설명서는 앞 장 8-05).\n" +
        "색 바꾸기(38행, 말로): 받은 색을 st.session_state.box_color에 담는다. 사이드바를 그리는 코드(79행~)가 이 값을 읽어 상자를 칠한다.\n" +
        "돌려주기(40~43행, 말로): 결과를 사전으로 돌려주면 SDK가 이것을 제미나이에게 다시 보낸다. 8-09의 실행 결과(function_response)가 바로 이 값이다. 1단계 팔레트(8-02)에서 버튼을 눌렀을 때 st.json으로 본 사전과 같은 모양이다." +
        "\n시간(말로): 1분. 구간 시작부터 8분까지.\n" +
        "다음 장으로 이어 주는 말: 도구 함수가 준비됐습니다. 이제 앞에서 만든 페르소나 챗봇에 이 함수를 연결합니다. 한 줄만 더하면 됩니다."
    );
  }

  // ═════════ 8-07 config에 tools 연결 ═════════
  {
    const s = d.slide("8-07", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 3단계 함수 연결", title: "제미나이에 함수 연결하기" });
    // 2026-12-21 사용자 결정: 부제를 빼고 회색 목록 상자로. 구간 7에서 본 바깥 줄(46~48행, 53행)은 뺌.
    // 2026-12-23 사용자 결정: 50행은 "당신은 색상 전문가입니다. …" 대신 도구를 부르는 조건이 보이게 줄임.
    // 2026-12-22 사용자 결정: 기본값과 같은 automatic_function_calling 네 줄을 예제와 화면에서 뺌.
    codeWithNotes(s, range(49, 52), [
      "        config=types.GenerateContentConfig(",
      '            system_instruction="… 기분·분위기를 말하면 반드시 change_color를 호출 …",',
      "            tools=[change_color]",
      "        )",
    ], [
      "`tools=[change_color]` : 제미나이가 쓸 수 있는 함수를 목록으로 알려 줍니다.",
      "함수 실행과 결과 전달은 SDK가 대신 해 줍니다.",
    ], { file: FILE, right: "persona.py에서 더한 줄", hc: 2.6, size: 17, lh: 1.9, focus: [3] });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 함수를 목록에 넣기만 하면, send_message 한 번 안에서 SDK가 함수 실행과 결과 재전달까지 마칩니다.\n" +
        "호출 조건(말로, 2026-12-23 사용자 결정, 화면 50행): tools=만 달아 놓으면 제미나이가 말로만 답할 때가 있습니다. 그래서 시스템 프롬프트에 언제 도구를 부를지 적어 줍니다. 구간 7에서 배운 시스템 프롬프트가 도구와 이어지는 곳입니다.\n" +
        "질문이 나오면(말로): 이 기능(automatic function calling)은 기본으로 켜져 있다. 끄려면 config에 automatic_function_calling=types.AutomaticFunctionCallingConfig(disable=True)를 더한다. 끄면 호출 요청까지만 오고 함수가 실행되지 않아 색이 바뀌지 않는다. send_message 한 번에 제미나이를 부르는 횟수는 기본으로 최대 10번이고, ‘오늘 좀 우울해’는 2번을 쓴다(google-genai 3.6.1로 확인, 2026-12-22).\n" +
        "[8-07 3단계 함수 연결] function_tools.py 49~52행(노란 줄 51행). config에 tools=[change_color]를 연결한다. 46~48행과 53행(챗 세션을 만드는 바깥 줄)은 7-03에서 본 것과 같아 화면에서 뺐다. 50행 system_instruction은 한 줄이 매우 길어 슬라이드 코드에서는 도구를 부르는 조건만 보이게 줄였다. 전체 문장: \"당신은 색상 전문가입니다. 사용자가 색이나 기분, 분위기를 말하면 가장 잘 어울리는 색 하나를 골라 반드시 `change_color` 도구를 호출해서 팔레트 색상을 바꿔주세요. 색을 바꾼 뒤에는 그 색을 고른 이유를 짧게 설명해주세요. 그 외 질문에는 도구를 쓰지 않고 답해주세요.\" (8-11 노트의 개조 아이디어에서 다시 다룬다)\n" +
        "기획안의 S7(해부도 + config 조립도)은 2026-12-07 사용자 요청으로 8-05에서 뺐으므로, 3차시에는 S7 그림이 없다." +
        "\n시간(말로): 1분. 구간 시작부터 9분까지.\n" +
        "다음 장으로 이어 주는 말: 연결은 이 한 줄로 끝입니다. 나머지 코드는 잠깐 미루고, 제미나이가 정말 팔레트 색을 바꾸는지부터 실행해 보겠습니다."
    );
  }

  // ═════════ 8-08 실습 ═════════
  // 2026-12-22 사용자 결정(옵션 A): 11번째이던 실습을 함수 연결 바로 뒤로. 상자를 직접 본 다음 8-09 ~ 8-11에서 그리는 코드를 본다.
  {
    const s = d.slide("8-08", "CONTENT", SEC);
    d.header(s, {
      kicker: "실행 · 실습",
      title: "내 감정을 알아주는 챗봇",
      subtitle: "챗봇을 실행하고 아래 말을 하나씩 보내 봅니다.",
    });
    // 2026-12-22 사용자 요청: 실행 터미널을 위로(8-01과 같은 자리, 실행 → 말 보내기 순서). 그 전에는 2026-12-10 사용자 요청으로 맨 아래에 있었음.
    // 옛 부제 "Ctrl + C로 이전 앱을 끈 뒤 실행합니다."는 말로(노트). 명령 상자 이름표는 "Streamlit 실행"
    const ht = 1.2; // 밝은 터미널 머리 띠만큼 키움(2026-12-19)
    const qy = T + ht + 0.25;
    const hq = B - qy; // 2026-12-07 확인 상자, 2026-12-21 작은 글 "테스트 대화"를 빼고 카드를 키움
    const qw = (M.W - G * 2) / 3;
    [["“오늘 좀 우울해”"], ["“비 오는 날 창가 같은", "색으로 바꿔 줘”"], ["“1+1은?”"]].forEach((q, i) => {
      const x = M.L + i * (qw + G);
      d.box(s, { x, y: qy, w: qw, h: hq, fill: TINT.blue.bg, line: null, radius: R.lg });
      d.txt(s, q.map((t) => ({ t, size: 26, bold: true, color: K.ink, align: "center" })), { x: x + 0.2, y: qy, w: qw - 0.4, h: hq, valign: "middle", lh: 1.4 });
    });
    // 2026-12-23 사용자 결정: "내일 여행 가서 설레!"를 "1+1은?"(도구를 안 부르는 말)으로 바꾸고, 기분 → 분위기 → 일반 질문 순서로 둠.
    d.terminal(s, { x: M.L, y: T, w: M.W, h: ht, light: true, prompt: "> ", cmds: ["uv run streamlit run examples/05_function_tools/function_tools.py"] });
    s.addNotes(
      "생기는 것(말로, 화면에는 없음): 팔레트가 있는 챗봇. 2026-12-19 사용자 요청으로 터미널을 밝은 모양(시안 E)으로 바꾸며 이름표 'Streamlit 실행'과 함께 뺌.\n" +
        "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
        "[8-08 실습] Ctrl + C 후 uv run streamlit run examples/05_function_tools/function_tools.py. 테스트 대화: \"오늘 좀 우울해\"(기분, 호출 O) → \"비 오는 날 창가 같은 색으로 바꿔 줘\"(분위기, 호출 O) → \"1+1은?\"(일반 질문, 호출 X). 시간이 남으면 \"내일 여행 가서 설레!\"도 보내 본다.\n" +
        "15초 깜짝 퀴즈(말로, 실습 마무리, 2026-12-23 사용자 요청): \"자, 마지막으로 아무 상관없는 말 — '1+1은?' 한번 쳐 보세요. 팔레트가 바뀔까요?\" 예상을 듣고 나서 보냅니다. 답만 나오고 팔레트 색도 그대로, 상자도 늘지 않습니다. 도구를 쓸지 제미나이가 판단한 것입니다. 다른 말로 한 번 더 하려면 '저녁 메뉴 추천해 줘'.\n" +
        "확인(말로, 2026-12-07 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"왼쪽 팔레트 색이 바뀌나요? 대화창에 함수 호출 요청 · 함수 실행 결과 상자가 보이나요? (눌러서 JSON 확인)\" — 왼쪽 사이드바 팔레트 색 변화 + 대화창의 change_color 함수 호출 요청 / 함수 실행 결과 상자를 클릭해 JSON 데이터 직접 확인.\n" +
        "즉시 대처(말로, 막힌 사람에게): ① 오류 없이 답은 왔는데 색도 상자도 그대로('1+1은?'은 이것이 맞음) → 제미나이가 함수를 부르지 않고 바꿨다고만 답한 것. 한 번 더 말해 보기. ② 빨간 오류가 났음(시간 초과, 429 RESOURCE_EXHAUSTED, 503 UNAVAILABLE) → 상자가 없어도 함수가 실행됐는지 알 수 없다. 잠시 기다렸다가 F5로 새로 시작해 다시 보내기(팔레트는 흰색으로 돌아감).\n" +
        "F5를 누르는 까닭(질문이 나오면): 도구를 부르는 글 하나에 요청이 두 번 나간다. 두 번째 요청에서 끊기면 색은 이미 바뀌었는데 실행 결과가 기록에서 빠진다. 그 대화에 그대로 다시 보내면 새 상자가 안 생길 수 있다(2026-12-23 확인)." +
        "\n시간(말로): 5분 30초. 구간 시작부터 14분 30초(오류로 밀려도 15분 30초까지)까지. 이 장이 밀리면 8-09 ~ 8-11을 한 장에 1분 남짓으로 줄여 19분 30초에 맞춘다.\n" +
        "보내는 순서(말로): '오늘 좀 우울해'만 먼저 보내 팔레트 색과 상자 두 개를 확인합니다. '비 오는 날 창가 같은 색으로 바꿔 줘'는 각자 천천히 보내고, '1+1은?'은 마지막에 퀴즈로 다 함께 보냅니다. 도구를 부르는 글 하나에 요청이 두 번 나가지만, 수업에서 쓰는 유료 키(Tier 1)는 분당 4,000번까지 보낼 수 있어 다 함께 보내도 429 오류는 거의 나지 않는다(무료 키는 분당 15번이라 금방 찬다).\n" +
        "다음 장으로 이어 주는 말: 키보드에서 손을 떼고 화면을 봐 주세요. 팔레트 색과 함께 대화창에 상자 두 개가 나왔습니다. 방금 본 한 줄만으로는 이 상자가 나오지 않습니다. 어떻게 나왔는지 세 장으로 보겠습니다."
    );
  }

  // ═════════ 8-09 4단계 호출 과정 표시 (1/2): 대화 기록 구조 (도해) ═════════
  {
    const s = d.slide("8-09", "CONTENT", SEC);
    d.header(s, {
      kicker: "원리 해부 · 4단계 호출 과정 표시 (1/2)",
      title: "함수 호출 기록 살펴보기",
      subtitle: "방금 본 상자 두 개는 대화 기록에서 나왔습니다. 질문 한 번에 기록이 네 줄 쌓입니다.",
    });
    // 2026-12-21 사용자 결정: 자리 표시(S6)와 기록 흐름 상자를 6-14와 같은 색의 기록 네 줄로. content = 파랑, role = 보라, parts = 주황. 새 조각은 굵은 주황.
    const left = { align: "left" }, pad = 0.2, gap = 0.13, ip = 0.14, rw = 1.7;
    d.box(s, { x: M.L, y: T, w: M.W, h: H, fill: HEX.surface, line: null, radius: R.lg });
    const h = (H - pad * 2 - gap * 3) / 4, ih = h - ip * 2, x = M.L + 1.75, w = M.W - 1.95;
    [
      { who: "내 질문", role: "user", piece: "text", text: "오늘 좀 우울해" },
      { who: "호출 요청", role: "model", piece: "function_call", text: 'change_color("#87CEEB")', added: true, code: true },
      { who: "실행 결과", role: "user", piece: "function_response", text: "#87CEEB으로 색상이 변경되었습니다.", added: true },
      { who: "제미나이 답", role: "model", piece: "text", text: "마음이 편안해지는 하늘색으로 바꿨어요." },
    ].forEach((row, i) => {
      const y = T + pad + i * (h + gap), iy = y + ip, x2 = x + ip + rw + 0.2, w2 = w - ip * 2 - rw - 0.2;
      label(s, row.who, M.L + 0.1, y, 1.55, h, { size: 19, bold: true });
      d.box(s, { x, y, w, h, fill: TINT.blue.bg, line: COLOR.laptop, lineW: 2, radius: R.lg });
      d.box(s, { x: x + ip, y: iy, w: rw, h: ih, fill: TINT.violet.bg, line: COLOR.api, lineW: 1.5, radius: R.lg });
      mono(s, `"${row.role}"`, x + ip, iy, rw, ih, { size: 19, bold: true });
      d.box(s, { x: x2, y: iy, w: w2, h: ih, fill: row.added ? TINT.orange.bg : HEX.canvas, line: COLOR.key, lineW: row.added ? 2.5 : 1.5, radius: R.lg });
      mono(s, row.piece, x2 + 0.2, iy, 2.6, ih, { size: 17, bold: row.added, color: COLOR.key, ...left });
      (row.code ? mono : label)(s, row.text, x2 + 2.85, iy, w2 - 3, ih, { size: row.code ? 18 : 19, bold: true, ...left });
    });
    s.addNotes(
      "핵심(말로, 2026-12-10 사용자가 권장안 A를 골라 부제를 바꿔 화면에는 없음): 조각(parts)에 text 말고도 function_call·function_response가 들어옵니다.\n" +
        "[8-09 4단계 호출 과정 표시 (1/2) 대화 기록 구조] 도해만 보여 주는 장. 대화 기록 구조(6-14)에서 본 parts에 function_call·function_response 갈래가 더해진다. 코드는 다음 장(8-10)에서 본다.\n" +
        "기록 4개(말로): 질문 한 번에 user 질문 → model 호출 요청(function_call) → user 실행 결과(function_response) → model 답(text)이 쌓인다. 실행 결과가 user 역할로 들어가는 것은 우리 앱이 제미나이에게 보낸 것이기 때문.\n" +
        "도해(정적 도해 S6, Function tools 버전): 6-14와 같은 색이다. 파란 상자 = 기록 한 줄(content), 보라 = 역할(role), 주황 = 조각(parts). 굵은 주황 두 줄이 이번에 새로 나온 조각이다. 왜 다음 장에서 if part.function_call: 분기만 더하면 되는지 여기서 이어 준다.\n" +
        "강사 참고: 실행 결과 칸에는 함수가 돌려준 사전의 message만 적었다. 실제 function_response.response에는 사전 전체가 result 안에 담겨 있다(google-genai 3.6.1로 확인, 2026-12-21)." +
        "\n시간(말로): 1분 30초. 구간 시작부터 16분까지.\n" +
        "다음 장으로 이어 주는 말: 네 줄 가운데 새로 생긴 주황색 두 조각을 if로 골라 상자로 그리는 코드가 다음 장입니다."
    );
  }

  // ═════════ 8-10 4단계 호출 과정 표시 (2/2): st.status로 표시 ═════════
  {
    const s = d.slide("8-10", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 4단계 호출 과정 표시 (2/2)", title: "함수 호출 과정 보여 주기" });
    // 2026-12-21 사용자 결정: 부제를 빼고 회색 목록 상자로. 6-15에서 본 56~57행은 뺌.
    codeWithNotes(s, range(58, 66), [
      "        for part in content.parts:",
      "            if part.text:",
      "                st.markdown(part.text)",
      "            if part.function_call:",
      '                with st.status(f"{part.function_call.name} 함수 호출 요청"):',
      "                    st.json(part.function_call.args)",
      "            if part.function_response:",
      '                with st.status(f"{part.function_response.name} 함수 실행 결과"):',
      "                    st.json(part.function_response.response)",
    ], [
      "`part.function_call` : 제미나이가 보낸 호출 요청입니다.",
      "`part.function_response` : 함수를 실행한 결과입니다.",
      "`st.status()` : 눌러서 펼치는 상자에 담아 보여 줍니다.",
    ], { file: FILE, right: "persona.py에서 더한 줄", hc: 3.4, size: 15, lh: 1.45, focus: [4, 5, 6, 7, 8, 9], gap: 3 });
    s.addNotes(
      "[8-10 4단계 호출 과정 표시 (2/2)] function_tools.py 58~66행. 대화 기록에 함수 호출·실행 상자(st.status)를 표시한다. 기록을 한 줄씩 꺼내 말풍선을 만드는 56~57행은 6-15와 같아 화면에서 뺐다. 03 챗봇의 대화 다시 그리기(30~33행)에 조각 종류마다 분기를 더했다(노란 줄 61~66행). 앞 장(8-09)의 갈래 그대로: text는 말풍선 글, function_call은 \"함수 호출 요청\" 상자, function_response는 \"함수 실행 결과\" 상자.\n" +
        "st.status(말로): 접고 펼치는 상자를 그린다. 눌러서 펼치면 st.json으로 호출 값(args)과 함수가 돌려준 사전(response)이 보인다.\n" +
        "실행 결과 확인(말로, 2026-12-23): '함수 실행 결과' 상자는 성공했다는 뜻이 아닙니다. 함수에서 오류가 나도 이 상자가 나옵니다. 펼쳐서 result가 있으면 함수가 끝까지 실행된 것이고, error가 있으면 오류가 난 것입니다." +
        "\n시간(말로): 1분 30초. 구간 시작부터 17분 30초까지.\n" +
        "다음 장으로 이어 주는 말: 상자를 그리는 코드는 위쪽에 있습니다. 그런데 마지막 한 줄이 없으면 이 상자가 바로 나오지 않습니다."
    );
  }

  // ═════════ 8-11 st.rerun ═════════
  {
    const s = d.slide("8-11", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 5단계 화면 즉시 갱신",
      title: "화면 다시 그리기",
      subtitle: "상자를 그리는 반복문은 위쪽에서 이미 지나갔으므로 다시 실행해야 합니다.",
    });
    // 2026-12-22 사용자 요청: 다시 실행하는 까닭을 부제로. 회색 상자의 같은 말은 뺌.
    codeWithNotes(s, range(69, 77), [
      'if prompt := st.chat_input("챗봇에게 물어보기"):',
      '    with st.chat_message("user"):',
      "        st.markdown(prompt)",
      "",
      '    with st.chat_message("assistant"):',
      "        response = st.session_state.chat_session.send_message(prompt)",
      "        st.markdown(response.text)",
      "",
      "    st.rerun()",
    ], [
      "`send_message()` : 함수 호출과 응답이 모두 이 안에서 끝납니다.",
      "`st.rerun()` : 처음부터 다시 실행해 그 과정을 화면에 그립니다.",
    ], { file: FILE, right: "persona.py에서 더한 줄", top: T, hc: 3.4, size: 15.5, lh: 1.4, focus: [9], gap: 4 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 처음부터 다시 실행하면, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 줍니다.\n" +
        "rerun을 쓰는 까닭(말로, 2026-12-23): 상자를 그리는 반복문(56행~)은 글을 보내기 전에 이미 지나갔습니다. 그때는 이번 질문의 기록이 없었습니다. send_message가 끝나면 기록 네 줄이 생기지만, 지나간 반복문은 다시 돌지 않습니다. 그래서 st.rerun()으로 처음부터 다시 실행합니다.\n" +
        "옛 설명(2026-12-10 사용자 설명): Streamlit은 사용자의 상호작용(버튼, 입력 등)이 있을 때 화면을 처음부터 다시 그린다. 그런데 함수를 호출하고 응답하는 과정은 사용자 상호작용 없이 진행되므로 다시 그리는 계기에 들어가지 않는다. 그래서 호출과 응답 과정을 화면에 보이려면 st.rerun()을 명시적으로 불러야 한다.\n" +
        "옛 헤드라인(말로, 2026-12-10 사용자가 권장안 A \"화면 다시 그리기\"를 골라 화면에는 없음): 응답 직후 st.rerun()으로 화면을 바로 갱신합니다.\n" +
        "옛 부제(말로, 화면에는 없음): 2026-12-22판 \"함수 호출·응답은 사용자 입력 없이 끝나므로 다시 실행해야 합니다.\", 2026-12-10판 \"함수 호출과 응답은 사용자 입력 없이 진행되므로, 그 과정을 보이려면 st.rerun()으로 직접 다시 그립니다.\", 2026-12-07판 \"함수 호출 상자는 위쪽 get_history() 반복문이 그리므로, 처음부터 다시 실행해야 바로 보입니다.\", 처음판 \"입력 블록 맨 끝에 한 줄을 더합니다.\"\n" +
        "[8-11 5단계 화면 즉시 갱신] function_tools.py 69~77행. st.rerun()으로 즉시 처음부터 다시 실행해, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 준다.\n" +
        "이 줄이 없으면(말로): 함수 호출 상자는 다음 글을 보낼 때에야 나온다.\n" +
        "사이드바(말로): 사이드바를 그리는 코드(79행~)는 st.rerun()보다 아래에 있습니다. st.rerun()이 그 자리에서 실행을 멈추므로, 바뀐 색은 다음 실행에서 그립니다. 이 줄을 빼도 색은 바뀝니다. 이 줄이 꼭 필요한 것은 함수 호출 상자입니다." +
        "\n시간(말로): 2분. 구간 시작부터 19분 30초까지.\n" +
        "시간이 남으면(말로, 옛 S3-15 실습 4 장을 2026-12-07 사용자 요청으로 지워 화면에는 없음): function_tools.py를 고쳐 Ctrl + S → 반드시 F5. 아이디어 A(역할 바꾸기): 50행 system_instruction을 고쳐 ‘계절 감성 라디오 DJ(색 변경 + 어울리는 음악 추천)’, ‘퍼스널 컬러 스타일리스트’, ‘명상 가이드’ 등으로. 아이디어 B(화면 바꾸기): 29행 시작 색(\"#FFFFFF\"), 80행 사이드바 헤더(\"팔레트\" → \"감정 무드등\"), 84행 상자 높이(150px → 220px). 주의: 50행의 \"반드시 change_color 도구를 호출해서\" 문장을 지우면 제미나이가 도구를 부르지 않아 색이 안 바뀔 수 있다. 50행은 한 줄이 매우 길어 Alt + Z로 줄 바꿈을 켜면 전체가 보인다([보기(View)] → [자동 줄 바꿈(Word Wrap)]). 윈도우 실기기에서 단축키·메뉴 이름 확인 필요.\n" +
        "다음 장으로 이어 주는 말: 다섯 단계를 모두 봤습니다. 방금 실행한 감정 챗봇은 단순한 챗봇을 넘어선 작은 AI 에이전트입니다."
    );
  }

  // ═════════ 8-12 원리 갈무리와 전체 회고 ═════════
  {
    const s = d.slide("8-12", "CONTENT", SEC);
    d.header(s, { kicker: "원리 갈무리 · AI 에이전트", title: "챗봇을 넘어 ‘AI 에이전트’로" });
    // 2026-12-21 사용자 결정: 큰 글자 세 장 + 오늘 만든 챗봇의 예. 초록 = 제미나이, 파랑 = 우리 앱.
    // 2026-12-23 사용자 결정: 도구가 하나뿐이라 판단은 "도구를 쓸지, 어떤 색으로 할지 정합니다"(두 줄).
    const gap = 0.6, yMid = (T0 + B) / 2;
    const model = { tone: TINT.green, color: COLOR.server, name: "제미나이" };
    threeSides(s, [
      { ...model, big: "판단", lines: [], what: ["도구를 쓸지,", "어떤 색으로 할지 정합니다"], ex: "“우울하니 하늘색으로”" },
      { tone: TINT.blue, color: COLOR.laptop, name: "우리 앱", big: "실행", lines: [], what: ["고른 도구를 실행합니다"], code: 'change_color("#87CEEB")' },
      { ...model, big: "응답", lines: [], what: ["결과를 보고 답합니다"], ex: "“하늘색으로 바꿨어요”" },
    ], {
      gap, dy: 0.25,
      extra: (item, x, cw, y, i) => {
        item.what.forEach((t, j) => label(s, t, x, y + 2.58 + (j - item.what.length / 2) * 0.46, cw, 0.46, { size: 20 }));
        if (item.code) mono(s, item.code, x, y + 3.2, cw, 0.5, { size: 16, bold: true });
        else label(s, item.ex, x, y + 3.2, cw, 0.5, { size: 20, bold: true });
        if (i < 2) arrow(s, x + cw + 0.08, yMid, x + cw + gap - 0.08, yMid, HEX.slate, 4);
      },
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 도구를 쓸지, 어떤 색으로 할지는 모델이 정하고, 실제 실행은 코드가 맡습니다.\n" +
        "말로(2026-12-23 사용자 요청, 화면에는 없음): 오늘 만든 것은 함수 호출 챗봇이고, AI 에이전트의 최소 단위입니다. 도구는 change_color 하나이고, 판단 → 실행 → 응답을 한 바퀴 돕니다.\n" +
        "[8-12 원리 갈무리와 전체 회고] AI 에이전트의 3박자(말로): 스스로 판단(모델) → 도구 실행(코드) → 결과 확인 후 응답(모델). 화면에서는 모델을 제미나이, 코드를 우리 앱으로 적고 감정 챗봇의 예를 넣었다(2026-12-21).\n" +
        "핵심 카피 뒷문장(말로): 도구가 많아지고 이 과정이 되풀이되면 더 복잡한 일을 해내는 에이전트가 됩니다.\n" +
        "전체 흐름(말로): 01 카운터(st.session_state) → 02 에코봇(chat_message, chat_input) → 03 제미나이 챗봇(@st.cache_resource, chat_session) → 04 페르소나(system_instruction) → 05 감정 챗봇(tools=[change_color]).\n" +
        "기획안에는 이 장에 정적 도해 S1(프로젝트 로드맵)이 있으나 정보량 때문에 뺐다. 옛 S3-01 표지의 S1 자리도 2026-12-10에 지웠으므로 3차시 화면에는 S1 그림이 없다. 필요하면 1차시 전체 로드맵 장(0-02)의 S1 그림을 띄운다." +
        "\n시간(말로): 3분. 구간 시작부터 22분 30초까지.\n" +
        "다음 장으로 이어 주는 말: 함수 안의 코드만 바꾸면 챗봇이 화면 밖의 물건도 움직일 수 있습니다. 저장소에 넣어 둔 확장 예제를 소개하고 마치겠습니다."
    );
  }

  // ═════════ 8-13 저장소 확장 예제 ═════════
  {
    const s = d.slide("8-13", "CONTENT", SEC);
    d.header(s, { kicker: "다음 단계 · 저장소 확장 예제", title: "확장 예제" });
    // 2026-12-21 사용자 결정: 흰 카드 세 장을 7-04와 같은 큰 글자 세 장으로.
    threeSides(s, [
      { big: "E1", tone: TINT.blue, color: COLOR.laptop, name: "스트리밍 응답", lines: ["타자 치듯 글자가", "실시간으로 나옵니다"], path: "examples/E1_stream" },
      { big: "E2", tone: TINT.violet, color: COLOR.api, name: "시스템 프롬프트 파일 분리", lines: ["긴 시스템 프롬프트를", "파일로 나눠 관리합니다"], path: "examples/E2_system_prompt" },
      { big: "E3", tone: TINT.orange, color: COLOR.key, name: "아두이노 네오픽셀", lines: ["실제 네오픽셀 조명의", "색을 바꿉니다"], path: "examples/E3_pixel" },
    ], { extra: (item, x, cw, y) => mono(s, item.path, x, y + 3.65, cw, 0.4, { size: 14, color: HEX.slate }) });
    s.addNotes(
      "[8-13 다음 단계] 수업이 끝난 뒤에도 같은 저장소에서 바로 실행해 볼 수 있다. examples/E1_stream(타자 치듯 글자가 실시간으로 나오는 스트리밍 응답, st.write_stream), examples/E2_system_prompt(긴 시스템 프롬프트를 마크다운 파일로 분리해 관리하기), examples/E3_pixel(시리얼 통신으로 실제 아두이노 네오픽셀 조명 색 바꾸기)." +
        "\nE3 예제(말로, 2026-12-23 사용자 요청, 화면에는 없음): 손으로 색을 고르는 출발점이고, change_color에 시리얼 코드를 붙이면 AI 조명 제어로 확장됩니다." +
        "\n참고(질문이 나오면): pixel.py는 색 선택 도구(st.color_picker)로 고른 색을 보내고, 챗봇과는 아직 이어져 있지 않다. 옮길 때는 포트 연결(get_ser)과 HEX → RGB 바꾸기(hex_to_rgb)도 함께 가져온다." +
        "\n시간(말로): 2분 30초. 구간 시작부터 25분까지."
    );
  }
};
