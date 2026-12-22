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
  }
};
