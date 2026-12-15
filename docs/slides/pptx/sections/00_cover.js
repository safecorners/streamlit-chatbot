"use strict";
/** 0 표지와 전체 로드맵 (0-01 ~ 0-02) */
const { T, B, G } = require("./area");

const MEDIA = "docs/slides/deck/assets/media/lesson1";

module.exports = (d, SEC) => {
  const { K, HEX, M, px } = d;

  // ═════════ 0-01 표지 ═════════
  {
    const s = d.slide("0-01", "COVER", SEC);
    d.badge(s, "3차시 과정 · 차시별 40분", { x: M.L, y: 1.62, tone: "red" });
    s.addText(
      [
        { text: "AI × Streamlit", options: { lineSpacing: 52, breakLine: true } },
        { text: "파이썬으로 완성하는 ", options: { fontSize: 25, lineSpacing: 36, paraSpaceBefore: 8 } },
        { text: "나만의 챗봇", options: { fontSize: 25, color: K.crimson } },
        { text: " 프로젝트", options: { fontSize: 25 } },
      ],
      { placeholder: "title" }
    );
    // 2026-12-15 내용별로 묶으면서 차시 이름 줄("1차시: 파이썬 Streamlit 웹 앱 기초")은 뺐다. 표지는 이 한 장뿐이다.
    s.addText("화면 한 줄부터 내 감정을 알아주는 AI 에이전트까지", { placeholder: "subtitle" });

    // 시작 전 확인
    const y = 6.02;
    d.txt(s, [{ t: "시작 전 확인", size: 11.5, bold: true, color: HEX.steel }], { x: M.L, y: y - 0.36, w: 3, h: 0.28, valign: "middle", boldColor: HEX.steel });
    let x = M.L;
    ["✓ 윈도우 노트북 전원 연결", "✓ 와이파이 접속 확인"].forEach((label) => {
      const w = d.badge(s, label, { x, y, h: px(38), size: 13.5, fill: HEX.canvas, line: HEX.borderStrong, color: HEX.headingInk });
      x += w + 0.14;
    });

    d.placeholder(s, {
      kind: "image", x: 7.45, y: 1.35, w: M.R - 7.45, h: 4.72,
      title: "표지 그림: 완성 챗봇 실행 화면",
      desc: "기분을 말하면 사이드바 팔레트 색이 바뀌는 ‘내 감정을 알아주는 챗봇’ 화면 한 장",
      note: "녹화 R1의 정지 화면을 써도 됨",
    });
    s.addNotes(
      "[0-01 표지] 시작 전 확인: 윈도우 노트북 전원 연결, 와이파이 접속.\n" +
        `자리 표시(표지 그림): 완성 챗봇 실행 화면. 이미 있는 파일 ${MEDIA}/r1-demo.png`
    );
  }

  // ═════════ 0-02 전체 로드맵 ═════════
  {
    const s = d.slide("0-02", "CONTENT", SEC);
    d.header(s, { kicker: "전체 로드맵 · 개발 환경 설정 ~ Function tools", title: "오늘 우리가 순서대로 만들 4가지" });
    const h1 = 1.72;
    d.placeholder(s, {
      kind: "static", id: "S1", x: M.L, y: T, w: M.W, h: h1,
      title: "4단계 제작 로드맵",
      desc: "[01 카운터: 기억하기] → [02 에코봇: 채팅 화면] → [03·04 제미나이·페르소나: 두뇌와 성격] → [05 감정 챗봇: 도구로 행동하기]",
      note: "현재 위치 표시: 01 카운터",
    });
    const y2 = T + h1 + G;
    const h2 = B - y2;
    const w2 = (h2 * 16) / 9;
    d.placeholder(s, {
      kind: "video", id: "R1", x: M.L, y: y2, w: w2, h: h2,
      title: "완성 챗봇 데모",
      desc: "기분을 말하면 왼쪽 사이드바 팔레트 색이 바뀌는 실행 화면",
    });
    const rx = M.L + w2 + 0.45;
    const rw = M.R - rx;
    d.badge(s, "최종 완성작 미리보기", { x: rx, y: y2 + 0.08, tone: "blue" });
    d.txt(s, "기분을 말하면 왼쪽 사이드바 팔레트 색이 바뀌는 ‘내 감정을 알아주는 챗봇’", { x: rx, y: y2 + 0.5, w: rw, h: 0.68, size: 15, color: K.slate });
    d.txt(
      s,
      [{ t: "파이썬 함수가 ==화면==이 되고," }, { t: "기억이 ==대화==가 되고," }, { t: "도구가 ==행동==이 됩니다." }],
      { x: rx, y: y2 + 1.36, w: rw, h: 1.5, size: 22.5, bold: true, color: K.ink, lh: 1.32 }
    );
    s.addNotes(
      "[0-02 전체 로드맵] 핵심 문구: 파이썬 함수가 화면이 되고, 기억이 대화가 되고, 도구가 행동이 됩니다.\n" +
        "자리 표시 S1(정적 도해): 4단계 제작 로드맵. 단계별 진행 구조와 현재 차시 위치 표시(현재 구간: 01 카운터: 기억하기). 지금 만드는 코드가 최종 결과물의 어느 부품인지 위치 감각을 준다.\n" +
        `자리 표시 R1(녹화 영상): 완성 챗봇 데모. 이미 있는 파일 ${MEDIA}/r1-demo.mp4`
    );
  }
};
