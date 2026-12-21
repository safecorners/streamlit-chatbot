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
    s.addNotes(
      "[4-01 컴포넌트 소개] 화면 캡처: assets/captures/4-01-message.png, 4-01-input.png. 이 장의 예시 코드와 같은 작은 앱을 2026-12-20 맥 브라우저(좁은 창)에서 실제로 띄워 찍었다.\n" +
        "핵심(말로, 화면에는 없음, 2026-12-20 카드에서 옮김): 채팅 화면을 만드는 두 컴포넌트. st.chat_message(\"user\" / \"assistant\")는 아이콘이 붙은 말풍선 컨테이너로, with 블록 안에 쓴 내용이 말풍선 안에 그려진다. st.chat_input(...)은 입력창으로, 평소에는 None이고 글을 입력하고 Enter를 친 실행에서만 입력한 문자열을 돌려준다. 입력창은 코드에서 어디에 쓰든 화면 맨 아래에 붙는다(그래서 캡처도 창 아래에 둠, 2026-12-20 사용자 지적). if prompt := st.chat_input(...)은 값을 prompt에 담으면서 바로 if로 검사한다. 두 줄로 풀면 prompt = st.chat_input(\"메시지 입력\") 다음 줄에 if prompt: 와 같다(2026-12-20 이름 대신 두 줄 풀이로 바꿈).\n" +
        "다음 장(4-02)에서 이 두 컴포넌트로 app.py를 직접 작성한다."
    );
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
    s.addNotes(
      "[4-02 직접 작성: app.py · 라이브코딩 1] app.py에 작성 후 Ctrl + S. 앞 장(4-01)에서 소개한 st.chat_message와 st.chat_input을 쓴다.\n" +
        "옛 부제(말로, 2026-12-10 사용자 요청으로 부제를 echobot.py 경로로 바꿔 화면에는 없음): 화면이 다시 실행되면서 첫 번째 대화가 사라집니다. 두 번째 말을 입력하면 화면이 다시 실행되면서 첫 번째 대화가 사라진다. 다음 장(4-03)에서 세션 스테이트로 해결한다.\n" +
        "줄 배치는 examples/02_echobot/echobot.py와 같게 맞췄다(빈 줄 포함)."
    );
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
    s.addNotes(
      "[4-03 직접 작성: app.py · 라이브코딩 2] 이전 코드의 chat_input 위(7~8행)에 초기화 2줄을 더한다(노랗게 표시한 줄). 줄 번호는 app.py 위쪽 6줄(import·제목·캡션) 다음부터.\n" +
        "옛 부제(말로, 2026-12-10 사용자 요청으로 부제를 바꿔 화면에는 없음): 카운터에서 배운 방법으로 session_state에 빈 목록을 만듭니다.\n" +
        "messages 데이터 모양(말로): 대화 한 개는 role(누가)과 content(무슨 말)를 가진 사전이고, 목록에 순서대로 쌓인다. 1차시 카운터의 if \"count\" not in st.session_state와 같은 방법이다.\n" +
        "다음 장(4-04)에서 이 목록에 대화를 append로 넣는다."
    );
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
    s.addNotes(
      "옛 부제(말로, 2026-12-10 사용자가 B안을 골라 화면에는 없음): append 2줄을 더합니다.\n" +
        "[4-04 직접 작성: app.py · 라이브코딩 3] append 2줄(11행 사용자, 18행 챗봇)을 더한다(노랗게 표시한 줄). 7~9행은 앞 장(4-03)의 초기화 코드.\n" +
        "말로: 글을 두 번 입력해도 말풍선은 여전히 방금 것만 보인다. 저장은 되지만 아직 다시 그리지 않기 때문이다.\n" +
        "연결 멘트: “저장은 됐습니다. 이제 저장된 대화를 다시 그려 주기만 하면 됩니다.”"
    );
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
    s.addNotes(
      "옛 부제(말로, 2026-12-10 사용자가 A안을 골라 화면에는 없음): 저장된 대화를 위에서부터 다시 그리는 for 반복문 3줄을 더합니다.\n" +
        "[4-05 직접 작성: app.py · 라이브코딩 4] 초기화 코드와 chat_input 사이(11~13행)에 for 반복문 3줄을 더한다(노랗게 표시한 줄). 줄 번호는 examples/02_echobot/echobot.py와 같다.\n" +
        "말로: 실행될 때마다 messages에 쌓인 대화를 위에서부터 다시 그리므로, 화면이 다시 실행돼도 앞선 대화가 남는다.\n" +
        "실행 확인(말로, 2026-12-10 사용자 요청으로 확인 상자를 지워 화면에는 없음): \"여러 문장을 연달아 입력해도 이전 말풍선이 모두 남아 있나요?\""
    );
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
    s.addNotes(
      "[4-06 에코봇 전체 코드] examples/02_echobot/echobot.py 1~24행 전체. 지금까지 쓴 app.py와 같은지 맞춰 본다.\n" +
        "막혔을 때(말로): examples/02_echobot/echobot.py를 열어 전체 복사(Ctrl + A, Ctrl + C) → app.py에 전체 붙여 넣기(Ctrl + A, Ctrl + V) → Ctrl + S. app.py는 다음 구간부터 쓰지 않으므로 여기서 맞춰 두면 된다."
    );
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
    s.addNotes(
      "[4-07 원리 정리: 에코봇 실행 흐름] 말로: 채팅 앱의 본질은 ‘저장된 대화 다시 그리기 + 새 말풍선 덧붙이기’의 반복입니다. 이제 response = prompt 딱 이 한 자리(echobot.py 22행)를 제미나이 호출로 바꾸면 진짜 AI 챗봇이 됩니다!\n" +
        "영상(모션 도해 M2, 17초, 소리 없음): 다음(클릭·화살표)을 누르면 시작하고, 재생 중 영상을 누르면 멈춘다. 왼쪽은 앞 장(4-06)의 7~24행이고, 긴 append(...) 안쪽과 입력창 안내 글은 …로 줄였다.\n" +
        "색: 회색 = 빈 목록 준비, 파랑 = for 블록과 다시 그린 말풍선, 초록 = if 블록과 새 말풍선, 빨강 = 처음부터 다시 실행.\n" +
        "짚을 곳: ① 앱을 열 때 회색 블록이 빈 목록을 한 번 만든다. ② ‘안녕’을 보내면 저장된 대화가 없어 초록 말풍선 두 개만 생긴다. ③ ‘반가워’를 보내면 화면이 비워지고 파랑 블록이 ‘안녕’ 두 개를 먼저 다시 그린 뒤 초록 말풍선이 붙는다. ④ ‘잘 가’에서는 파랑이 네 개로 늘고 초록은 그대로 두 개다. 마지막 장면에서 멈춘다.\n" +
        "참고(말로): 회색 블록의 if 줄은 매번 확인하지만, 목록이 이미 있으면 안쪽 줄은 건너뛴다.\n" +
        `영상 파일 ${MEDIA}/echobot-loop.mp4`
    );
  }
};
