"use strict";
/** 8 Function tools (8-01 ~ 8-10) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");

module.exports = (d, SEC) => {
  const { K, HEX, TINT, M, R, px, MONO } = d;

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
    const h1 = B - T0;
    const lw = 7.4;
    d.code(s, { light: true,
      x: M.L, y: T0, w: lw, h: h1, file: "function_tools.py", start: 31, size: 14.8, lh: 1.6, focus: [1, 2, 3, 4, 5, 6, 7], name: "코드 function_tools.py",
      lines: [
        "def change_color(hex_code: str) -> dict:",
        '    """',
        "    이 함수는 사이드바에 있는 컬러 박스의 색상을 변경합니다.",
        "",
        "    Args:",
        '        hex_code (str): 색상의 HEX 코드 (예: "#87CEEB")',
        '    """',
        "    st.session_state.box_color = hex_code",
        "",
        "    return {",
        '        "status": "success",',
        '        "message": f"{hex_code}으로 색상이 변경되었습니다."',
        "    }",
      ],
    });
    // 2026-12-07 사용자 요청으로 S7 해부도 자리 표시를 빼고 설명 카드 세 장으로 바꿈
    const rx = M.L + lw + G;
    const cg = 0.2;
    const ch = (h1 - cg * 2) / 3;
    [
      { label: "31행 · 함수 이름", tone: "blue", main: "`change_color` = **도구 이름**", sub: "제미나이가 이 이름으로 호출을 요청합니다." },
      { label: "31행 · 타입 힌트", tone: "violet", main: "`hex_code: str` = **입력 형식**", sub: "어떤 값을 넣어야 하는지 알려 줍니다." },
      { label: "32~37행 · docstring", tone: "green", main: "`\"\"\"…\"\"\"` = **사용 설명서**", sub: "언제 쓰는 도구인지 알려 줍니다." },
    ].forEach((c, i) => {
      d.card(s, {
        x: rx, y: T0 + i * (ch + cg), w: M.R - rx, h: ch, label: c.label, tone: c.tone, size: 18, gap: 6, lh: 1.3, pad: 0.22,
        body: [c.main, { t: c.sub, color: K.slate, size: 15 }],
      });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 함수가 곧 모델이 읽는 설명서입니다(2026-12-10까지의 헤드라인). 함수의 타입 힌트와 docstring은 사람용 주석이 아니라 모델이 읽는 사용 설명서입니다.\n" +
        "[8-03 2단계 함수 설명] function_tools.py 31~43행. SDK가 함수 이름, 타입 힌트(hex_code: str), docstring(\"\"\"...\"\"\")을 읽어 제미나이에게 설명서로 보낸다.\n" +
        "주의(말로): 타입 힌트를 빼면 오류가 난다.\n" +
        "설명 카드 세 장(2026-12-07 사용자 요청으로 S7 해부도 자리 표시를 빼고 바꿈): ① 31행 함수 이름 change_color = 도구 이름, ② 31행 타입 힌트 hex_code: str = 입력 형식, ③ 32~37행 docstring = 사용 설명서. 주석인 줄 알았던 docstring과 타입 힌트가 실제로는 제미나이에게 전달되는 도구 명세라는 점을 말로 강조한다."
    );
  }

  // ═════════ 8-04 config에 tools 연결 ═════════
  {
    const s = d.slide("8-04", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 3단계 함수 연결", title: "함수 연결", subtitle: "`config`에 `tools=[change_color]`를 연결합니다." });
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 46, size: 17, lh: 1.45, focus: [6, 7, 8, 9, 10], name: "코드 function_tools.py",
      lines: [
        'if "chat_session" not in st.session_state:',
        "    st.session_state.chat_session = client.chats.create(",
        "        model=MODEL_NAME,",
        "        config=types.GenerateContentConfig(",
        '            system_instruction="당신은 색상 전문가입니다. …",',
        "            tools=[change_color],",
        "            automatic_function_calling=types.AutomaticFunctionCallingConfig(",
        "                disable = False,",
        "                maximum_remote_calls=10",
        "            )",
        "        )",
        "    )",
      ],
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): automatic_function_calling을 켜 두면 send_message 한 번 안에서 SDK가 함수 실행과 결과 재전달까지 마칩니다.\n" +
        "[8-04 3단계 함수 연결] function_tools.py 46~57행. 50행 system_instruction은 한 줄이 매우 길어 슬라이드 코드에서는 줄였다. 전체 문장: \"당신은 색상 전문가입니다. 사용자가 색이나 기분, 분위기를 말하면 가장 잘 어울리는 색 하나를 골라 반드시 `change_color` 도구를 호출해서 팔레트 색상을 바꿔주세요. 색을 바꾼 뒤에는 그 색을 고른 이유를 짧게 설명해주세요.\" (8-08 노트의 개조 아이디어에서 다시 다룬다)\n" +
        "기획안의 S7(해부도 + config 조립도)은 2026-12-07 사용자 요청으로 8-03에서 빼 설명 카드로 바꿨으므로, 3차시에는 S7 그림이 없다."
    );
  }

  // ═════════ 8-05 4단계 빌드업 (1/2): 대화 기록 구조 (도해) ═════════
  {
    const s = d.slide("8-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 4단계 빌드업 (1/2)",
      title: "함수 호출 기록 살펴보기",
      subtitle: "함수 호출도 대화 기록에 쌓입니다.",
    });
    const h2 = 1.55;
    const y2 = B - h2;
    d.placeholder(s, {
      kind: "static", id: "S6 (Function tools)", x: M.L, y: T, w: M.W, h: y2 - 0.22 - T,
      title: "`parts` 트리 확장",
      desc: ["`content` → `role` · `parts`", "`parts` → `text` 옆에 `function_call` · `function_response` 갈래가 더해진 모습"],
    });
    d.box(s, { x: M.L, y: y2, w: M.W, h: h2, fill: K.surface, line: null, radius: R.xl });
    d.badge(s, "질문 한 번에 쌓이는 기록 4개", { x: M.L + 0.25, y: y2 + 0.2, tone: "blue", fill: HEX.canvas });
    const chips = [["user", "질문"], ["model", "호출 요청"], ["user", "실행 결과"], ["model", "최종 답변"]];
    const aw = 0.42;
    const cw = (M.W - 0.5 - aw * 3) / 4;
    const cy = y2 + 0.2 + px(28) + 0.15;
    const ch = y2 + h2 - 0.2 - cy;
    chips.forEach((c, i) => {
      const x = M.L + 0.25 + i * (cw + aw);
      d.box(s, { x, y: cy, w: cw, h: ch, fill: HEX.canvas, line: HEX.hairline, radius: R.lg });
      d.txt(s, [{ t: [{ text: c[0], options: { fontSize: 17, fontFace: MONO, bold: true, color: c[0] === "model" ? TINT.violet.fg : TINT.blue.fg } }, { text: `  ${c[1]}`, options: { fontSize: 17, color: HEX.headingInk } }], align: "center" }], { x, y: cy, w: cw, h: ch, valign: "middle" });
      if (i < 3) d.txt(s, [{ t: "→", size: 20, bold: true, color: HEX.steel, align: "center" }], { x: x + cw, y: cy, w: aw, h: ch, valign: "middle", lh: 1.1 });
    });
    s.addNotes(
      "핵심(말로, 2026-12-10 사용자가 권장안 A를 골라 부제를 바꿔 화면에는 없음): 조각(parts)에 text 말고도 function_call·function_response가 들어옵니다.\n" +
        "[8-05 4단계 빌드업 (1/2) 대화 기록 구조] 도해와 기록 흐름만 보여 주는 장. 2차시 응답 구조(6-09)에서 본 content → parts 트리에 function_call·function_response 갈래가 더해진다. 코드는 다음 장(8-06)에서 본다.\n" +
        "기록 4개(말로): 질문 한 번에 user 질문 → model 호출 요청(function_call) → user 실행 결과(function_response) → model 최종 답변(text)이 쌓인다. 실행 결과가 user 역할로 들어가는 것은 우리 앱이 제미나이에게 보낸 것이기 때문.\n" +
        "자리 표시 S6(Function tools 버전, 정적 도해): Content 하위 role(model ↔ \"assistant\", user ↔ \"user\")과 parts 갈래(text, function_call, function_response, inline_data 등)의 계층 구조. 2차시의 text 중심 트리에서 function_call·function_response까지 확장. 왜 3차시에서 if part.function_call: 분기만 더하면 되는지 연결."
    );
  }

  // ═════════ 8-06 4단계 빌드업 (2/2): st.status로 표시 ═════════
  {
    const s = d.slide("8-06", "CONTENT", SEC);
    d.header(s, { kicker: "라이브코딩 해설 · 4단계 빌드업 (2/2)", title: "함수 호출 과정 보여 주기", subtitle: "대화 기록에 함수 호출·실행 상자(`st.status`)를 표시합니다." });
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 60, size: 17, lh: 1.5, focus: [6, 7, 8, 9, 10, 11], name: "코드 function_tools.py",
      lines: [
        "for content in st.session_state.chat_session.get_history():",
        '    with st.chat_message("assistant" if content.role == "model" else "user"):',
        "        for part in content.parts:",
        "            if part.text:",
        "                st.markdown(part.text)",
        "            if part.function_call:",
        '                with st.status(f"{part.function_call.name} 함수 호출 요청"):',
        "                    st.json(part.function_call.args)",
        "            if part.function_response:",
        '                with st.status(f"{part.function_response.name} 함수 실행 완료"):',
        "                    st.json(part.function_response.response)",
      ],
    });
    s.addNotes(
      "[8-06 4단계 빌드업 (2/2)] function_tools.py 60~70행. 03 챗봇의 대화 다시 그리기(30~33행)에 조각 종류마다 분기를 더했다(노란 줄 65~70행). 앞 장(8-05)의 갈래 그대로: text는 말풍선 글, function_call은 \"함수 호출 요청\" 상자, function_response는 \"함수 실행 완료\" 상자.\n" +
        "st.status(말로): 접고 펼치는 상자를 그린다. 눌러서 펼치면 st.json으로 호출 값(args)과 함수가 돌려준 사전(response)이 보인다."
    );
  }

  // ═════════ 8-07 st.rerun ═════════
  {
    const s = d.slide("8-07", "CONTENT", SEC);
    d.header(s, {
      kicker: "라이브코딩 해설 · 5단계 빌드업",
      title: "화면 다시 그리기",
      subtitle: "함수 호출과 응답은 사용자 입력 없이 진행되므로, 그 과정을 보이려면 `st.rerun()`으로 직접 다시 그립니다.",
    });
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "function_tools.py", start: 73, size: 19, lh: 1.6, focus: [9], name: "코드 function_tools.py",
      lines: [
        'if prompt := st.chat_input("챗봇에게 물어보기"):',
        '    with st.chat_message("user"):',
        "        st.markdown(prompt)",
        "",
        '    with st.chat_message("assistant"):',
        "        response = st.session_state.chat_session.send_message(prompt)",
        "        st.markdown(response.text)",
        "",
        "    st.rerun()",
      ],
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 처음부터 다시 실행하면, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 줍니다.\n" +
        "rerun을 쓰는 까닭(말로, 2026-12-10 사용자 설명): Streamlit은 사용자의 상호작용(버튼, 입력 등)이 있을 때 화면을 처음부터 다시 그린다. 그런데 함수를 호출하고 응답하는 과정은 사용자 상호작용 없이 진행되므로 다시 그리는 계기에 들어가지 않는다. 그래서 호출과 응답 과정을 화면에 보이려면 st.rerun()을 명시적으로 불러야 한다.\n" +
        "옛 헤드라인(말로, 2026-12-10 사용자가 권장안 A \"화면 다시 그리기\"를 골라 화면에는 없음): 응답 직후 st.rerun()으로 화면을 바로 갱신합니다.\n" +
        "옛 부제(말로, 화면에는 없음): 2026-12-07판 \"함수 호출 상자는 위쪽 get_history() 반복문이 그리므로, 처음부터 다시 실행해야 바로 보입니다.\", 처음판 \"입력 블록 맨 끝에 한 줄을 더합니다.\"\n" +
        "[8-07 5단계 빌드업] function_tools.py 73~81행. st.rerun()으로 즉시 처음부터 다시 실행해, 위쪽 get_history() 반복문이 함수 호출 상자까지 바로 그려 준다.\n" +
        "이 줄이 없으면(말로): 함수 호출 상자는 다음 글을 보낼 때에야 나온다.\n" +
        "참고(말로): 사이드바 색은 이 줄과 상관없이 바뀐다. 사이드바를 그리는 코드(83행~)가 입력 블록 아래에 있어서, change_color가 바꾼 색을 같은 실행에서 바로 읽기 때문."
    );
  }

  // ═════════ 8-08 실습 3 ═════════
  {
    const s = d.slide("8-08", "CONTENT", SEC);
    d.header(s, {
      kicker: "실행·일부 수정 · 실습 3",
      title: "내 감정을 알아주는 챗봇",
      subtitle: "‘내 감정을 알아주는 챗봇’을 실행하고 시험합니다.",
    });
    // 2026-12-10 사용자 요청: 실행 명령 상자를 맨 아래로. 옛 부제 "Ctrl + C로 이전 앱을 끈 뒤 실행합니다."는 말로(노트). 명령 상자 이름표는 "Streamlit 실행"
    const ht = 1.2; // 밝은 터미널 머리 띠만큼 키움(2026-12-19)
    const y2 = T;
    d.txt(s, [{ t: "테스트 대화", size: 12, bold: true, color: HEX.steel }], { x: M.L, y: y2, w: 2, h: 0.3, valign: "middle", boldColor: HEX.steel });
    const qy = y2 + 0.36;
    const hq = B - qy - 0.25 - ht; // 2026-12-07 확인 상자를 지워 카드를 키움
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
        "[8-08 실습 3] Ctrl + C 후 uv run streamlit run examples/05_function_tools/function_tools.py. 테스트 대화: \"오늘 좀 우울해\", \"내일 여행 가서 설레!\", \"비 오는 날 창가 같은 색으로 바꿔 줘\".\n" +
        "확인(말로, 2026-12-07 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"왼쪽 팔레트 색이 바뀌나요? 대화창에 함수 호출 요청 · 함수 실행 완료 상자가 보이나요? (눌러서 JSON 확인)\" — 왼쪽 사이드바 팔레트 색 변화 + 대화창의 change_color 함수 호출 요청 / 함수 실행 완료 상자를 클릭해 JSON 데이터 직접 확인.\n" +
        "즉시 대처(말로, 막힌 사람에게): 색이 안 바뀌고 상자도 없음 → 제미나이가 함수를 부르지 않고 바꿨다고만 답한 것. 상자가 없으면 함수는 실행되지 않은 것이므로 한 번 더 말해 보기. 429 RESOURCE_EXHAUSTED / 503 UNAVAILABLE → 잠시 기다렸다가 다시 보내기(이 예제는 글 하나에 요청이 두 번 나감)." +
        "\n시간이 남으면(말로, 옛 S3-15 실습 4 장을 2026-12-07 사용자 요청으로 지워 화면에는 없음): function_tools.py를 고쳐 Ctrl + S → 반드시 F5. 아이디어 A(역할 바꾸기): 50행 system_instruction을 고쳐 ‘계절 감성 라디오 DJ(색 변경 + 어울리는 음악 추천)’, ‘퍼스널 컬러 스타일리스트’, ‘명상 가이드’ 등으로. 아이디어 B(화면 바꾸기): 29행 시작 색(\"#FFFFFF\"), 84행 사이드바 헤더(\"팔레트\" → \"감정 무드등\"), 88행 상자 높이(150px → 220px). 주의: 50행의 \"반드시 change_color 도구를 호출해서\" 문장을 지우면 제미나이가 도구를 부르지 않아 색이 안 바뀔 수 있다. 50행은 한 줄이 매우 길어 Alt + Z로 줄 바꿈을 켜면 전체가 보인다([보기(View)] → [자동 줄 바꿈(Word Wrap)]). 윈도우 실기기에서 단축키·메뉴 이름 확인 필요."
    );
  }

  // ═════════ 8-09 원리 갈무리와 전체 회고 ═════════
  {
    const s = d.slide("8-09", "CONTENT", SEC);
    d.header(s, { kicker: "원리 갈무리 · 전체 회고", title: "챗봇을 넘어 ‘AI 에이전트’로" });
    const y2 = T0 + 0.1;
    d.txt(s, [{ t: "AI 에이전트의 3박자", size: 12, bold: true, color: HEX.steel }], { x: M.L, y: y2, w: 3, h: 0.3, valign: "middle", boldColor: HEX.steel });
    const cy = y2 + 0.4;
    const ch = B - cy;
    const aw = 0.55;
    const cw = (M.W - aw * 2) / 3;
    [
      { title: "스스로 판단", who: "모델", tone: "violet" },
      { title: "도구 실행", who: "코드", tone: "blue" },
      { title: "결과 확인 후 응답", who: "모델", tone: "violet" },
    ].forEach((c, i) => {
      const x = M.L + i * (cw + aw);
      const tone = TINT[c.tone];
      d.box(s, { x, y: cy, w: cw, h: ch, fill: tone.bg, line: null, radius: R.xl });
      d.txt(s, [{ t: c.title, size: 30, bold: true, color: K.ink, align: "center" }, { t: c.who, size: 22, bold: true, color: tone.fg, align: "center", gap: 10 }], { x, y: cy, w: cw, h: ch, valign: "middle", boldColor: null, lh: 1.35 });
      if (i < 2) d.txt(s, [{ t: "→", size: 28, bold: true, color: HEX.steel, align: "center" }], { x: x + cw, y: cy, w: aw, h: ch, valign: "middle", lh: 1.1 });
    });
    s.addNotes(
      "핵심(말로, 화면에는 없음): 어떤 도구를 쓸지 판단은 모델이, 실제 실행은 코드가 맡습니다.\n" +
        "[8-09 원리 갈무리와 전체 회고] AI 에이전트의 3박자: 스스로 판단(모델) → 도구 실행(코드) → 결과 확인 후 응답(모델).\n" +
        "핵심 카피 뒷문장(말로): 도구가 많아지고 이 과정이 되풀이되면 더 복잡한 일을 해내는 에이전트가 됩니다.\n" +
        "전체 흐름(말로): 01 카운터(st.session_state) → 02 에코봇(chat_message, chat_input) → 03 제미나이 챗봇(@st.cache_resource, chat_session) → 04 페르소나(system_instruction) → 05 감정 챗봇(tools=[change_color]).\n" +
        "기획안에는 이 장에 정적 도해 S1(프로젝트 로드맵)이 있으나 정보량 때문에 뺐다. 옛 S3-01 표지의 S1 자리도 2026-12-10에 지웠으므로 3차시 화면에는 S1 그림이 없다. 필요하면 1차시 전체 로드맵 장(0-02)의 S1 그림을 띄운다."
    );
  }

  // ═════════ 8-10 저장소 확장 예제 ═════════
  {
    const s = d.slide("8-10", "CONTENT", SEC);
    d.header(s, { kicker: "다음 단계 · 저장소 확장 예제", title: "확장 예제" });
    const cw = (M.W - G * 2) / 3;
    const hc = B - T0;
    const cards = [
      { id: "E1", path: "examples/E1_stream", title: "스트리밍 응답", body: "타자 치듯 글자가 실시간으로 나옵니다", tone: "blue" },
      { id: "E2", path: "examples/E2_system_prompt", title: "시스템 프롬프트 파일 분리", body: "긴 시스템 프롬프트를 마크다운 파일로 나눠 관리합니다", tone: "violet" },
      { id: "E3", path: "examples/E3_pixel", title: "아두이노 네오픽셀", body: "시리얼 통신으로 실제 네오픽셀 조명 색을 바꿉니다", tone: "orange" },
    ];
    cards.forEach((c, i) => {
      const x = M.L + i * (cw + G);
      const tone = TINT[c.tone];
      d.box(s, { x, y: T0, w: cw, h: hc });
      d.txt(s, [{ t: [{ text: c.id, options: { fontSize: 44, bold: true, color: tone.fg } }], lh: 1.1 }], { x: x + 0.35, y: T0 + 0.35, w: 1.8, h: 0.8, valign: "middle" });
      d.txt(s, [{ t: [{ text: c.path, options: { fontSize: 14, fontFace: MONO, color: HEX.slate } }] }], { x: x + 0.35, y: T0 + 1.25, w: cw - 0.7, h: 0.34, valign: "middle", wrap: false });
      d.txt(s, [{ t: c.title, size: 21, bold: true, color: K.ink }, { t: c.body, size: 19, gap: 14 }], { x: x + 0.35, y: T0 + 1.95, w: cw - 0.7, h: hc - 1.95 - 0.35, lh: 1.45 });
    });
    s.addNotes("[8-10 다음 단계] 수업이 끝난 뒤에도 같은 저장소에서 바로 실행해 볼 수 있다. examples/E1_stream(타자 치듯 글자가 실시간으로 나오는 스트리밍 응답, st.write_stream), examples/E2_system_prompt(긴 시스템 프롬프트를 마크다운 파일로 분리해 관리하기), examples/E3_pixel(시리얼 통신으로 실제 아두이노 네오픽셀 조명 색 바꾸기, change_color가 실제 조명을 바꿈).");
  }
};
