"use strict";
/** 8 Function tools (8-01 ~ 8-10) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { makeFigures } = require("./figures");
const { makeLayouts } = require("./layouts");

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R } = d;
  const { COLOR, label, mono, arrow } = makeFigures(d);
  const { threeSides, codeWithNotes } = makeLayouts(d); // 구간 6·7과 같은 모양
  const FILE = "function_tools.py";
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

  // ═════════ 8-01 원리 해부: Function Calling ═════════
  {
    const s = d.slide("8-01", "CONTENT", SEC);
    d.header(s, { kicker: "원리 해부 · 함수 호출", title: "함수 호출(Function Calling) — 실행은 누가 할까?" });
    d.placeholder(s, {
      kind: "motion", id: "M4", x: M.L, y: T0, w: M.W, h: B - T0,
      title: "제미나이가 팔레트 색을 바꾸는 왕복 흐름",
      name: "`function-calling`",
      desc: ["사용자 글 + 도구 설명서 → 제미나이의 호출 요청 `change_color(\"#87CEEB\")`", "→ 우리 앱이 실행해 색 변경 → 결과(`function_response`) 전달 → 제미나이의 최종 답변"],
      note: "1막: 제미나이는 함수를 직접 실행하지 않고 ‘호출 요청’만 보냅니다. · 2막: 실행은 우리 코드가 맡고, 결과를 받아 제미나이가 답을 마무리합니다.",
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 제미나이는 내 함수를 직접 실행하지 못합니다. ‘이 함수를 이 값으로 불러 달라’고 요청할 뿐입니다.\n" +
        "[8-01 원리 해부] 진행 순서(모션과 함께 말로): ① 사용자: \"오늘 좀 우울해\" 입력 → 앱이 메시지와 도구 설명(change_color)을 제미나이에게 전달 ② 제미나이: 직접 실행하지 않고 function_call: change_color(\"#87CEEB\") 호출 요청 반환 ③ 우리 앱(SDK): change_color 함수를 실행해 사이드바 색을 바꾸고, 함수가 돌려준 사전({\"status\": \"success\", \"message\": \"#87CEEB으로 색상이 변경되었습니다.\"})을 function_response에 담아 전달 ④ 제미나이: 실행 결과를 읽고 색을 고른 이유를 자연어로 답변. 오가는 것은 이름표가 아니라 실제 내용(도구 설명서, 호출 값, 돌려준 사전)으로 보여 준다.\n" +
        "자리 표시 M4(모션 도해 function-calling): 요소 = 사용자 입력, 사이드바 팔레트 영역, 우리 앱(SDK와 change_color 함수), 제미나이. 동작 = ① 사용자 글(\"오늘 좀 우울해\")과 도구 설명서(함수 이름 change_color, hex_code: str, docstring)가 한 묶음으로 전달 → ② 제미나이가 function_call(이름 change_color, 값 {\"hex_code\": \"#87CEEB\"})을 돌려줌 → ③ 우리 앱이 change_color(\"#87CEEB\")를 실행해 팔레트 색 변경 → ④ 함수가 돌려준 사전이 function_response에 담겨 제미나이로 전달 → ⑤ 제미나이가 최종 답변(text) 반환. 1막: 제미나이는 함수를 직접 실행하지 않고 ‘호출 요청’만 보냅니다. 2막: 실행은 우리 코드가 맡고, 결과를 받아 제미나이가 답을 마무리합니다."
    );
  }

  // ═════════ 8-02 palette.py 실행 ═════════
  {
    const s = d.slide("8-02", "CONTENT", SEC);
    d.header(s, { kicker: "실행·일부 수정 · 1단계 팔레트 확인", title: "함수 직접 불러 보기", subtitle: "버튼을 눌러 팔레트 색이 바뀌는지 확인합니다." });
    // 2026-12-10 사용자 요청: 코드 설명 → 실행 명령 순서(명령 상자는 코드 아래). 확인 상자는 지우고 말로 한다.
    const ht = 0.95; // 밝은 터미널 머리 띠만큼 조금 키움(2026-12-19). 위 코드 카드가 3.75in 넘게 필요해 사이를 0.15로
    const h2 = B - T - ht - 0.15;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: h2, file: "palette.py", start: 23, size: 18, lh: 1.75, focus: [2, 6], name: "코드 palette.py",
      lines: [
        'if st.button("하늘색"):',
        '    result = change_color("#87CEEB")',
        "    st.json(result)",
        "",
        'if st.button("분홍색"):',
        '    result = change_color("#FFC0CB")',
        "    st.json(result)",
      ],
    });
    const yt = T + h2 + 0.15;
    d.terminal(s, { x: M.L, y: yt, w: M.W, h: ht, light: true, prompt: "> ", cmds: ["uv run streamlit run examples/05_function_tools/palette.py"] });
    s.addNotes(
      "생기는 것(말로, 화면에는 없음): 버튼으로 색 바꾸는 화면. 2026-12-19 사용자 요청으로 터미널을 밝은 모양(시안 E)으로 바꾸며 이름표 'Streamlit 실행'과 함께 뺌.\n" +
        "핵심(말로, 화면에는 없음): 제미나이를 연결하기 전에, 색을 바꾸는 함수가 버튼으로는 잘 도는지부터 확인합니다.\n" +
        "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
        "[8-02 1단계 팔레트 확인] Ctrl + C 후 uv run streamlit run examples/05_function_tools/palette.py. 수록 코드는 버튼 부분 23~29행(줄 번호는 파일과 같다). 2026-12-07 사용자 요청으로 팔레트 확인·함수 설명·도구 연결을 장마다 나누면서, 이 장에 있던 change_color 함수 본문(8행, 15~20행)은 빼고 다음 장(8-03 2단계 함수 설명)에서만 본다. palette.py 8~20행의 change_color는 function_tools.py 31~43행과 같은 함수다. 파일에는 사이드바 그리기(31행~)도 있다.\n" +
        "준비 줄(말로): 5~6행에서 처음 한 번만 st.session_state.box_color를 흰색(\"#FFFFFF\")으로 만들어 둔다.\n" +
        "확인(말로, 2026-12-10 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"하늘색·분홍색 버튼을 누르면 왼쪽 사이드바 상자 색이 바뀌나요? 함수가 돌려준 사전이 st.json으로 보이나요?\""
    );
  }

  // ═════════ 8-03 함수 설명 ═════════
  {
    const s = d.slide("8-03", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 2단계 함수 설명", title: "인공지능이 함수를 이해하는 방법" });
    // 2026-12-21 사용자 결정: 코드 옆 카드 세 장을 코드 아래 회색 목록 상자로. 코드는 제미나이가 읽는 부분(31~37행)과 색을 바꾸는 38행만.
    codeWithNotes(s, [...range(31, 38), "⋮"], [
      "def change_color(hex_code: str) -> dict:",
      '    """',
      "    이 함수는 사이드바에 있는 컬러 박스의 색상을 변경합니다.",
      "",
      "    Args:",
      '        hex_code (str): 색상의 HEX 코드 (예: "#87CEEB")',
      '    """',
      "    st.session_state.box_color = hex_code",
      "",
    ], [
      "`change_color` : 도구 이름입니다. 제미나이가 이 이름으로 호출을 요청합니다.",
      "`hex_code: str` : 입력 형식입니다. 어떤 값을 넣어야 하는지 알려 줍니다.",
      '`"""…"""` : 사용 설명서입니다. 언제 쓰는 도구인지 알려 줍니다.',
    ], { file: FILE, hc: 3.35, size: 14.8, lh: 1.45, focus: [1, 2, 3, 4, 5, 6, 7], gap: 3 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 함수가 곧 모델이 읽는 설명서입니다(2026-12-10까지의 헤드라인). 함수의 타입 힌트와 docstring은 사람용 주석이 아니라 모델이 읽는 사용 설명서입니다.\n" +
        "[8-03 2단계 함수 설명] function_tools.py 31~43행 중 화면에는 31~38행. SDK가 함수 이름, 타입 힌트(hex_code: str), docstring(\"\"\"...\"\"\")을 읽어 제미나이에게 설명서로 보낸다.\n" +
        "주의(말로): 타입 힌트를 빼면 오류가 난다.\n" +
        "돌려주는 값(말로, 2026-12-21 화면에서 뺌): 40~43행 return {\"status\": \"success\", \"message\": f\"{hex_code}으로 색상이 변경되었습니다.\"}. 함수는 색을 바꾼 뒤(38행) 결과를 사전으로 돌려주고, SDK가 이것을 제미나이에게 다시 보낸다(8-05의 실행 결과).\n" +
        "회색 상자 세 줄(2026-12-21 옛 설명 카드 세 장을 옮김): ① 31행 함수 이름 change_color = 도구 이름, ② 31행 타입 힌트 hex_code: str = 입력 형식, ③ 32~37행 docstring = 사용 설명서. 주석인 줄 알았던 docstring과 타입 힌트가 실제로는 제미나이에게 전달되는 도구 명세라는 점을 말로 강조한다."
    );
  }

  // ═════════ 8-04 config에 tools 연결 ═════════
  {
    const s = d.slide("8-04", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 3단계 함수 연결", title: "함수 연결" });
    // 2026-12-21 사용자 결정: 부제를 빼고 회색 목록 상자로. 구간 7에서 본 바깥 줄(46~48행, 57행)은 뺌.
    codeWithNotes(s, range(49, 56), [
      "        config=types.GenerateContentConfig(",
      '            system_instruction="당신은 색상 전문가입니다. …",',
      "            tools=[change_color],",
      "            automatic_function_calling=types.AutomaticFunctionCallingConfig(",
      "                disable = False,",
      "                maximum_remote_calls=10",
      "            )",
      "        )",
    ], [
      "`tools=[change_color]` : 제미나이가 쓸 수 있는 함수를 목록으로 알려 줍니다.",
      "`automatic_function_calling` : 함수 실행과 결과 전달을 SDK가 대신 해 줍니다.",
      "`maximum_remote_calls=10` : 글 하나에 제미나이를 최대 10번까지 부릅니다.",
    ], { file: FILE, right: "persona.py에서 더한 줄", hc: 3.35, size: 16, focus: [3, 4, 5, 6, 7], gap: 3 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): automatic_function_calling을 켜 두면 send_message 한 번 안에서 SDK가 함수 실행과 결과 재전달까지 마칩니다.\n" +
        "[8-04 3단계 함수 연결] function_tools.py 49~56행(노란 줄 51~55행). config에 tools=[change_color]를 연결한다. 46~48행과 57행(챗 세션을 만드는 바깥 줄)은 7-03에서 본 것과 같아 화면에서 뺐다. 50행 system_instruction은 한 줄이 매우 길어 슬라이드 코드에서는 줄였다. 전체 문장: \"당신은 색상 전문가입니다. 사용자가 색이나 기분, 분위기를 말하면 가장 잘 어울리는 색 하나를 골라 반드시 `change_color` 도구를 호출해서 팔레트 색상을 바꿔주세요. 색을 바꾼 뒤에는 그 색을 고른 이유를 짧게 설명해주세요.\" (8-08 노트의 개조 아이디어에서 다시 다룬다)\n" +
        "기획안의 S7(해부도 + config 조립도)은 2026-12-07 사용자 요청으로 8-03에서 뺐으므로, 3차시에는 S7 그림이 없다."
    );
  }

  // ═════════ 8-05 4단계 빌드업 (1/2): 대화 기록 구조 (도해) ═════════
  {
    const s = d.slide("8-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 4단계 빌드업 (1/2)",
      title: "함수 호출 기록 살펴보기",
      subtitle: "질문 한 번에 기록이 네 줄 쌓입니다. 함수 호출도 대화 기록에 남습니다.",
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
        "[8-05 4단계 빌드업 (1/2) 대화 기록 구조] 도해만 보여 주는 장. 대화 기록 구조(6-14)에서 본 parts에 function_call·function_response 갈래가 더해진다. 코드는 다음 장(8-06)에서 본다.\n" +
        "기록 4개(말로): 질문 한 번에 user 질문 → model 호출 요청(function_call) → user 실행 결과(function_response) → model 답(text)이 쌓인다. 실행 결과가 user 역할로 들어가는 것은 우리 앱이 제미나이에게 보낸 것이기 때문.\n" +
        "도해(정적 도해 S6, Function tools 버전): 6-14와 같은 색이다. 파란 상자 = 기록 한 줄(content), 보라 = 역할(role), 주황 = 조각(parts). 굵은 주황 두 줄이 이번에 새로 나온 조각이다. 왜 다음 장에서 if part.function_call: 분기만 더하면 되는지 여기서 이어 준다.\n" +
        "강사 참고: 실행 결과 칸에는 함수가 돌려준 사전의 message만 적었다. 실제 function_response.response에는 사전 전체가 result 안에 담겨 있다(google-genai 3.6.1로 확인, 2026-12-21)."
    );
  }

  // ═════════ 8-06 4단계 빌드업 (2/2): st.status로 표시 ═════════
  {
    const s = d.slide("8-06", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 4단계 빌드업 (2/2)", title: "함수 호출 과정 보여 주기" });
    // 2026-12-21 사용자 결정: 부제를 빼고 회색 목록 상자로. 6-15에서 본 60~61행은 뺌.
    codeWithNotes(s, range(62, 70), [
      "        for part in content.parts:",
      "            if part.text:",
      "                st.markdown(part.text)",
      "            if part.function_call:",
      '                with st.status(f"{part.function_call.name} 함수 호출 요청"):',
      "                    st.json(part.function_call.args)",
      "            if part.function_response:",
      '                with st.status(f"{part.function_response.name} 함수 실행 완료"):',
      "                    st.json(part.function_response.response)",
    ], [
      "`part.function_call` : 제미나이가 보낸 호출 요청입니다.",
      "`part.function_response` : 함수를 실행한 결과입니다.",
      "`st.status()` : 눌러서 펼치는 상자에 담아 보여 줍니다.",
    ], { file: FILE, hc: 3.4, size: 15, lh: 1.45, focus: [4, 5, 6, 7, 8, 9], gap: 3 });
    s.addNotes(
      "[8-06 4단계 빌드업 (2/2)] function_tools.py 62~70행. 대화 기록에 함수 호출·실행 상자(st.status)를 표시한다. 기록을 한 줄씩 꺼내 말풍선을 만드는 60~61행은 6-15와 같아 화면에서 뺐다. 03 챗봇의 대화 다시 그리기(30~33행)에 조각 종류마다 분기를 더했다(노란 줄 65~70행). 앞 장(8-05)의 갈래 그대로: text는 말풍선 글, function_call은 \"함수 호출 요청\" 상자, function_response는 \"함수 실행 완료\" 상자.\n" +
        "st.status(말로): 접고 펼치는 상자를 그린다. 눌러서 펼치면 st.json으로 호출 값(args)과 함수가 돌려준 사전(response)이 보인다."
    );
  }

  // ═════════ 8-07 st.rerun ═════════
  {
    const s = d.slide("8-07", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 5단계 빌드업",
      title: "화면 다시 그리기",
    });
    // 2026-12-21 사용자 결정: 부제의 까닭을 회색 목록 상자 두 줄로.
    codeWithNotes(s, range(73, 81), [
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
      "`send_message()` : 함수 호출과 응답이 사용자 입력 없이 이 안에서 끝납니다.",
      "`st.rerun()` : 처음부터 다시 실행해 그 과정을 화면에 그립니다.",
    ], { file: FILE, right: "persona.py에서 더한 줄", hc: 3.85, size: 16.9, focus: [9], gap: 6 });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 처음부터 다시 실행하면, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 줍니다.\n" +
        "rerun을 쓰는 까닭(말로, 2026-12-10 사용자 설명): Streamlit은 사용자의 상호작용(버튼, 입력 등)이 있을 때 화면을 처음부터 다시 그린다. 그런데 함수를 호출하고 응답하는 과정은 사용자 상호작용 없이 진행되므로 다시 그리는 계기에 들어가지 않는다. 그래서 호출과 응답 과정을 화면에 보이려면 st.rerun()을 명시적으로 불러야 한다.\n" +
        "옛 헤드라인(말로, 2026-12-10 사용자가 권장안 A \"화면 다시 그리기\"를 골라 화면에는 없음): 응답 직후 st.rerun()으로 화면을 바로 갱신합니다.\n" +
        "옛 부제(말로, 화면에는 없음): 2026-12-10판 \"함수 호출과 응답은 사용자 입력 없이 진행되므로, 그 과정을 보이려면 st.rerun()으로 직접 다시 그립니다.\", 2026-12-07판 \"함수 호출 상자는 위쪽 get_history() 반복문이 그리므로, 처음부터 다시 실행해야 바로 보입니다.\", 처음판 \"입력 블록 맨 끝에 한 줄을 더합니다.\"\n" +
        "[8-07 5단계 빌드업] function_tools.py 73~81행. st.rerun()으로 즉시 처음부터 다시 실행해, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 준다.\n" +
        "이 줄이 없으면(말로): 함수 호출 상자는 다음 글을 보낼 때에야 나온다.\n" +
        "참고(말로): 사이드바 색은 이 줄과 상관없이 바뀐다. 사이드바를 그리는 코드(83행~)가 입력 블록 아래에 있어서, change_color가 바꾼 색을 같은 실행에서 바로 읽기 때문."
    );
  }

  // ═════════ 8-08 실습 ═════════
  {
    const s = d.slide("8-08", "CONTENT", SEC);
    d.header(s, {
      kicker: "실행·일부 수정 · 실습",
      title: "내 감정을 알아주는 챗봇",
      subtitle: "챗봇을 실행하고 아래 말을 하나씩 보내 봅니다.",
    });
    // 2026-12-10 사용자 요청: 실행 명령 상자를 맨 아래로. 옛 부제 "Ctrl + C로 이전 앱을 끈 뒤 실행합니다."는 말로(노트). 명령 상자 이름표는 "Streamlit 실행"
    const ht = 1.2; // 밝은 터미널 머리 띠만큼 키움(2026-12-19)
    const qy = T;
    const hq = B - qy - 0.25 - ht; // 2026-12-07 확인 상자, 2026-12-21 작은 글 "테스트 대화"를 빼고 카드를 키움
    const qw = (M.W - G * 2) / 3;
    [["“오늘 좀 우울해”"], ["“내일 여행 가서 설레!”"], ["“비 오는 날 창가 같은", "색으로 바꿔 줘”"]].forEach((q, i) => {
      const x = M.L + i * (qw + G);
      d.box(s, { x, y: qy, w: qw, h: hq, fill: TINT.blue.bg, line: null, radius: R.lg });
      d.txt(s, q.map((t) => ({ t, size: 26, bold: true, color: K.ink, align: "center" })), { x: x + 0.2, y: qy, w: qw - 0.4, h: hq, valign: "middle", lh: 1.4 });
    });
    d.terminal(s, { x: M.L, y: B - ht, w: M.W, h: ht, light: true, prompt: "> ", cmds: ["uv run streamlit run examples/05_function_tools/function_tools.py"] });
    s.addNotes(
      "생기는 것(말로, 화면에는 없음): 팔레트가 있는 챗봇. 2026-12-19 사용자 요청으로 터미널을 밝은 모양(시안 E)으로 바꾸며 이름표 'Streamlit 실행'과 함께 뺌.\n" +
        "말로(화면에는 없음): Ctrl + C로 이전 앱을 끈 뒤 실행합니다.\n" +
        "[8-08 실습] Ctrl + C 후 uv run streamlit run examples/05_function_tools/function_tools.py. 테스트 대화: \"오늘 좀 우울해\", \"내일 여행 가서 설레!\", \"비 오는 날 창가 같은 색으로 바꿔 줘\".\n" +
        "확인(말로, 2026-12-07 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"왼쪽 팔레트 색이 바뀌나요? 대화창에 함수 호출 요청 · 함수 실행 완료 상자가 보이나요? (눌러서 JSON 확인)\" — 왼쪽 사이드바 팔레트 색 변화 + 대화창의 change_color 함수 호출 요청 / 함수 실행 완료 상자를 클릭해 JSON 데이터 직접 확인.\n" +
        "즉시 대처(말로, 막힌 사람에게): 색이 안 바뀌고 상자도 없음 → 제미나이가 함수를 부르지 않고 바꿨다고만 답한 것. 상자가 없으면 함수는 실행되지 않은 것이므로 한 번 더 말해 보기. 429 RESOURCE_EXHAUSTED / 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기(이 예제는 글 하나에 요청이 두 번 나감)." +
        "\n시간이 남으면(말로, 옛 S3-15 실습 4 장을 2026-12-07 사용자 요청으로 지워 화면에는 없음): function_tools.py를 고쳐 Ctrl + S → 반드시 F5. 아이디어 A(역할 바꾸기): 50행 system_instruction을 고쳐 ‘계절 감성 라디오 DJ(색 변경 + 어울리는 음악 추천)’, ‘퍼스널 컬러 스타일리스트’, ‘명상 가이드’ 등으로. 아이디어 B(화면 바꾸기): 29행 시작 색(\"#FFFFFF\"), 84행 사이드바 헤더(\"팔레트\" → \"감정 무드등\"), 88행 상자 높이(150px → 220px). 주의: 50행의 \"반드시 change_color 도구를 호출해서\" 문장을 지우면 제미나이가 도구를 부르지 않아 색이 안 바뀔 수 있다. 50행은 한 줄이 매우 길어 Alt + Z로 줄 바꿈을 켜면 전체가 보인다([보기(View)] → [자동 줄 바꿈(Word Wrap)]). 윈도우 실기기에서 단축키·메뉴 이름 확인 필요."
    );
  }

  // ═════════ 8-09 원리 갈무리와 전체 회고 ═════════
  {
    const s = d.slide("8-09", "CONTENT", SEC);
    d.header(s, { kicker: "원리 갈무리 · 전체 회고", title: "챗봇을 넘어 ‘AI 에이전트’로" });
    // 2026-12-21 사용자 결정: 큰 글자 세 장 + 오늘 만든 챗봇의 예. 초록 = 제미나이, 파랑 = 우리 앱.
    const gap = 0.6, yMid = (T0 + B) / 2;
    const model = { tone: TINT.green, color: COLOR.server, name: "제미나이" };
    threeSides(s, [
      { ...model, big: "판단", lines: [], what: "어떤 도구를 쓸지 고릅니다", ex: "“우울하니 하늘색으로”" },
      { tone: TINT.blue, color: COLOR.laptop, name: "우리 앱", big: "실행", lines: [], what: "고른 도구를 실행합니다", code: 'change_color("#87CEEB")' },
      { ...model, big: "응답", lines: [], what: "결과를 보고 답합니다", ex: "“하늘색으로 바꿨어요”" },
    ], {
      gap, dy: 0.25,
      extra: (item, x, cw, y, i) => {
        label(s, item.what, x, y + 2.2, cw, 0.5, { size: 20 });
        if (item.code) mono(s, item.code, x, y + 2.85, cw, 0.5, { size: 16, bold: true });
        else label(s, item.ex, x, y + 2.85, cw, 0.5, { size: 20, bold: true });
        if (i < 2) arrow(s, x + cw + 0.08, yMid, x + cw + gap - 0.08, yMid, HEX.slate, 4);
      },
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 어떤 도구를 쓸지 판단은 모델이, 실제 실행은 코드가 맡습니다.\n" +
        "[8-09 원리 갈무리와 전체 회고] AI 에이전트의 3박자(말로): 스스로 판단(모델) → 도구 실행(코드) → 결과 확인 후 응답(모델). 화면에서는 모델을 제미나이, 코드를 우리 앱으로 적고 감정 챗봇의 예를 넣었다(2026-12-21).\n" +
        "핵심 카피 뒷문장(말로): 도구가 많아지고 이 과정이 되풀이되면 더 복잡한 일을 해내는 에이전트가 됩니다.\n" +
        "전체 흐름(말로): 01 카운터(st.session_state) → 02 에코봇(chat_message, chat_input) → 03 제미나이 챗봇(@st.cache_resource, chat_session) → 04 페르소나(system_instruction) → 05 감정 챗봇(tools=[change_color]).\n" +
        "기획안에는 이 장에 정적 도해 S1(프로젝트 로드맵)이 있으나 정보량 때문에 뺐다. 옛 S3-01 표지의 S1 자리도 2026-12-10에 지웠으므로 3차시 화면에는 S1 그림이 없다. 필요하면 1차시 전체 로드맵 장(0-02)의 S1 그림을 띄운다."
    );
  }

  // ═════════ 8-10 저장소 확장 예제 ═════════
  {
    const s = d.slide("8-10", "CONTENT", SEC);
    d.header(s, { kicker: "다음 단계 · 저장소 확장 예제", title: "확장 예제" });
    // 2026-12-21 사용자 결정: 흰 카드 세 장을 7-04와 같은 큰 글자 세 장으로.
    threeSides(s, [
      { big: "E1", tone: TINT.blue, color: COLOR.laptop, name: "스트리밍 응답", lines: ["타자 치듯 글자가", "실시간으로 나옵니다"], path: "examples/E1_stream" },
      { big: "E2", tone: TINT.violet, color: COLOR.api, name: "시스템 프롬프트 파일 분리", lines: ["긴 시스템 프롬프트를", "파일로 나눠 관리합니다"], path: "examples/E2_system_prompt" },
      { big: "E3", tone: TINT.orange, color: COLOR.key, name: "아두이노 네오픽셀", lines: ["실제 네오픽셀 조명의", "색을 바꿉니다"], path: "examples/E3_pixel" },
    ], { extra: (item, x, cw, y) => mono(s, item.path, x, y + 3.65, cw, 0.4, { size: 14, color: HEX.slate }) });
    s.addNotes("[8-10 다음 단계] 수업이 끝난 뒤에도 같은 저장소에서 바로 실행해 볼 수 있다. examples/E1_stream(타자 치듯 글자가 실시간으로 나오는 스트리밍 응답, st.write_stream), examples/E2_system_prompt(긴 시스템 프롬프트를 마크다운 파일로 분리해 관리하기), examples/E3_pixel(시리얼 통신으로 실제 아두이노 네오픽셀 조명 색 바꾸기, change_color가 실제 조명을 바꿈).");
  }
};
