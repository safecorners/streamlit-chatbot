"use strict";
/** 4 에코봇 (4-01 ~ 4-07) */
const path = require("path");
const { T, T0, B, H, G } = require("./area");
const { makeBrowser } = require("./browser");
const { relAlt } = require("../lib");
const CAP = path.join(__dirname, "..", "assets", "captures");
const REPO = path.join(__dirname, "../../../..");
const MEDIA = "docs/slides/deck/assets/media/lesson2";

module.exports = (d, SEC) => {
  const { K, M, px } = d;
  const { browser } = makeBrowser(d);

  // ═════════ 4-01 컴포넌트 소개: chat_message와 chat_input ═════════
  // 2026-12-20 사용자 요청("화면 스샷이 있음 괜찮을듯?") → 시안 셋 중 B: 컴포넌트마다 코드와 브라우저 캡처(뒤에 캡처 위, 코드 아래로 바꿈).
  // 두 카드의 설명 글은 노트로 옮김. 말풍선 코드는 캡처와 맞추려고 "assistant" 말풍선을 더함.
  {
    const s = d.slide("4-01", "CONTENT", SEC);
    d.header(s, { kicker: "컴포넌트 소개", title: "채팅 컴포넌트", subtitle: "`st.chat_message`는 말풍선, `st.chat_input`은 입력창을 그립니다." });
    const cw = (M.W - G) / 2, hc = 2.05, gap = 0.25, BAR = px(40);
    // 2026-12-20 사용자 요청("그림이 위로 글이 아래로"): 위 브라우저 캡처, 아래 코드
    const bh = B - T - hc - gap, by = T, cy = T + bh + gap;
    [
      { code: ['with st.chat_message("user"):', '    st.markdown("안녕?")', 'with st.chat_message("assistant"):', '    st.markdown("안녕?")'], shot: "4-01-message.png", r: 840 / 285, name: "말풍선" },
      { code: ['if prompt := st.chat_input("메시지 입력"):', "    st.markdown(prompt)"], shot: "4-01-input.png", r: 840 / 140, name: "입력창", bottom: true },
    ].forEach((c, i) => {
      const x = M.L + i * (cw + G);
      d.code(s, { light: true, x, y: cy, w: cw, h: hc, file: "app.py", numbers: false, size: 15, lines: c.code, name: `코드 ${c.name}` });
      browser(s, x, by, cw, bh, []);
      // 캡처는 칸 안에 비율 그대로. 말풍선은 가운데, 입력창은 실제 화면처럼 창 맨 아래에(2026-12-20 사용자 지적: chat_input은 코드 위치와 상관없이 화면 하단에 붙음)
      const fx = x + 0.25, fy = by + BAR + 0.2, fw = cw - 0.5, fh = bh - BAR - 0.4;
      let iw = fw, ih = fw / c.r;
      if (ih > fh) { ih = fh; iw = fh * c.r; }
      const file = path.join(CAP, c.shot);
      s.addImage({ path: file, altText: relAlt(file), x: fx + (fw - iw) / 2, y: c.bottom ? fy + fh - ih : fy + (fh - ih) / 2, w: iw, h: ih });
    });
  }

  // ═════════ 4-02 라이브코딩 1: chat_message와 chat_input ═════════
  {
    const s = d.slide("4-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 1",
      title: "화면 UI 구성",
      subtitle: "`examples/02_echobot/echobot.py`",
    });
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "app.py", size: 15.5, lh: 1.4, name: "코드 app.py",
      lines: [
        "import streamlit as st",
        "",
        'st.title("에코봇")',
        "",
        'st.caption("내 말을 따라하는 따라쟁이입니다.")',
        "",
        'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
        '    with st.chat_message("user"):',
        "        st.markdown(prompt)",
        "",
        '    with st.chat_message("assistant"):',
        "        response = prompt",
        "        st.markdown(response)",
      ],
    });
  }

  // ═════════ 4-03 라이브코딩 2: messages 목록 만들기 ═════════
  {
    const s = d.slide("4-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 2",
      title: "대화 목록 만들기",
      subtitle: "`session_state`에 빈 목록 `messages`를 추가합니다.",
    });
    const hc = 2.15;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: "app.py", right: "더한 줄을 노랗게 표시", start: 7, size: 17, focus: [1, 2], name: "코드 app.py",
      lines: [
        'if "messages" not in st.session_state:',
        "    st.session_state.messages = []",
        "",
        'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
      ],
    });
    const y2 = T + hc + G;
    d.code(s, { light: true,
      x: M.L, y: y2, w: M.W, h: B - y2, file: "messages에 쌓일 모양", tab: "json", numbers: false, size: 18, name: "코드 messages 모양",
      lines: [
        "[",
        '    {"role": "user", "content": "안녕"},',
        '    {"role": "assistant", "content": "안녕"},',
        "]",
      ],
    });
  }

  // ═════════ 4-04 라이브코딩 3: messages에 대화 추가 ═════════
  {
    const s = d.slide("4-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 3",
      title: "대화 추가하기",
      subtitle: "입력한 글과 챗봇의 답을 대화 목록 `messages`에 차례로 저장합니다.",
    });
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "app.py", right: "더한 줄을 노랗게 표시", start: 10, size: 16, lh: 1.75, focus: [2, 9], name: "코드 app.py",
      lines: [
        'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
        '    st.session_state.messages.append({"role": "user", "content": prompt})',
        '    with st.chat_message("user"):',
        "        st.markdown(prompt)",
        "",
        '    with st.chat_message("assistant"):',
        "        response = prompt",
        "        st.markdown(response)",
        '    st.session_state.messages.append({"role": "assistant", "content": response})',
      ],
    });
  }

  // ═════════ 4-05 라이브코딩 4: 대화 출력하기 ═════════
  {
    const s = d.slide("4-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "직접 작성: app.py · 라이브코딩 4",
      title: "대화 출력하기",
      subtitle: "화면이 다시 실행돼도 앞선 대화가 남도록, 저장된 대화를 다시 그립니다.",
    });
    // 2026-12-10 사용자 요청으로 실행 확인 상자를 지우고(말로) 코드를 키움
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: H, file: "app.py", right: "더한 줄을 노랗게 표시", start: 7, size: 18, lh: 1.6, focus: [5, 6, 7], name: "코드 app.py",
      lines: [
        'if "messages" not in st.session_state:',
        "    st.session_state.messages = []",
        "",
        "",
        "for message in st.session_state.messages:",
        '    with st.chat_message(message["role"]):',
        '        st.markdown(message["content"])',
        "",
        "",
        'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
      ],
    });
  }

  // ═════════ 4-06 에코봇 전체 코드 ═════════
  {
    const s = d.slide("4-06", "CONTENT", SEC);
    d.header(s, { kicker: "직접 작성: app.py · 전체 코드", title: "에코봇 전체 코드" });
    d.code(s, { light: true,
      x: M.L, y: T0, w: M.W, h: B - T0, file: "examples/02_echobot/echobot.py", size: 11, lh: 1.25, name: "코드 echobot.py 전체", // 2026-12-20 사용자 요청: 탭을 참고 정답 경로로
      lines: [
        "import streamlit as st",
        "",
        'st.title("에코봇")',
        "",
        'st.caption("내 말을 따라하는 따라쟁이입니다.")',
        "",
        'if "messages" not in st.session_state:',
        "    st.session_state.messages = []",
        "",
        "",
        "for message in st.session_state.messages:",
        '    with st.chat_message(message["role"]):',
        '        st.markdown(message["content"])',
        "",
        "",
        'if prompt := st.chat_input("따라쟁이에게 물어보기"):',
        '    st.session_state.messages.append({"role": "user", "content": prompt})',
        '    with st.chat_message("user"):',
        "        st.markdown(prompt)",
        "",
        '    with st.chat_message("assistant"):',
        "        response = prompt",
        "        st.markdown(response)",
        '    st.session_state.messages.append({"role": "assistant", "content": response})',
      ],
    });
  }

  // ═════════ 4-07 원리 정리: 에코봇 실행 흐름 ═════════
  {
    const s = d.slide("4-07", "CONTENT", SEC);
    d.header(s, { kicker: "원리 정리", title: "에코봇 실행 흐름" });
    // 2026-12-21 사용자가 모션 시안 10개 중 I(코드 블록과 화면을 같은 색으로)를 골라 자리 표시 대신 넣음. 1920×852라 본문 자리에 꼭 맞는다.
    d.video(s, {
      file: path.join(REPO, MEDIA, "echobot-loop.mp4"), cover: path.join(REPO, MEDIA, "echobot-loop.png"),
      x: M.L, y: T0, w: M.W, h: (M.W * 852) / 1920, sec: 17, name: "모션 도해 M2",
      alt: "글을 세 번 입력하는 동안 코드의 for 블록이 저장된 대화를 파란 테두리로 다시 그리고 if 블록이 새 말풍선을 초록 테두리로 더하는 모습",
    });
  }
};
