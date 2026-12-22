"use strict";
/** 0 표지와 전체 로드맵 (0-01 ~ 0-02) */
const { T0, B } = require("./area");


module.exports = (d, SEC) => {
  const { M, PANEL, COVER, HEX, TINT, R } = d;

  // ═════════ 0-01 표지 ═════════
  // 2026-12-17 다시 디자인: 챗봇이 고른 팔레트 색(코랄 #FF7F50)이 표지 전체로 번진 모습.
  // 화면 그림은 motion/tools/capture_cover.py 로 찍는다. 차시·시간 배지와 '시작 전 확인'은 노트로 옮겼다.
  {
    const s = d.slide("0-01", "COVER", SEC);
    s.addText(
      [
        { text: "Streamlit", options: { lineSpacing: 76, breakLine: true } },
        { text: "Chatbot", options: { lineSpacing: 76, breakLine: true } },
        { text: "파이썬으로 완성하는", options: { fontSize: 30, charSpacing: -0.7, lineSpacing: 40, paraSpaceBefore: 18, breakLine: true } },
        { text: "나만의 챗봇 프로젝트", options: { fontSize: 30, charSpacing: -0.7, lineSpacing: 40 } },
      ],
      { placeholder: "title" }
    );
    s.addText("화면 한 줄부터 내 감정을 알아주는 AI 에이전트까지", { placeholder: "subtitle" });
    s.addImage({ ...d.asset("cover-app.png"), x: COVER.appX, y: PANEL.y + PANEL.h - COVER.appH, w: COVER.appW, h: COVER.appH });
  }

  // ═════════ 0-02 전체 로드맵 ═════════
  {
    const s = d.slide("0-02", "CONTENT", SEC);
    d.header(s, { kicker: "전체 로드맵", title: "프로젝트 로드맵" });
    // 2026-12-19 사용자 요청: 제목을 "프로젝트 로드맵"으로, 로드맵을 개발 환경부터 시작하는 6단계로 바꿈(예제 번호 01~05는 칸에서 뺌).
    // 2026-12-19 사용자 요청: 로드맵(S1)만 남김. 완성 챗봇 데모(R1)·미리보기 배지·설명·핵심 문구는 노트(말로)로 옮겼다.
    // 2026-12-21 사용자 결정(시안 10개 중 D, "지금 여기" 배지만 뺌): 자리 표시 S1을 단계마다 부품이 하나씩 늘어나는 그림으로 바꿈.
    // 빨간 칸 = 그 단계에서 새로 붙는 부품, 회색 칸 = 앞 단계에서 만든 부품.
    const steps = [
      ["개발 환경", "준비"],
      ["Streamlit 소개", "화면"],
      ["에코봇", "채팅"],
      ["제미나이 챗봇", "두뇌"],
      ["페르소나", "성격"],
      ["감정 챗봇", "도구"],
    ];
    const gap = 0.09, nameW = 3.35, chip = 0.52;
    const rowH = (B - T0 - gap * 5) / 6, partW = (M.W - nameW - gap * 5) / 6;
    const cell = (text, x, y, w, h, o) => {
      d.box(s, { x, y, w, h, fill: o.fill, line: o.line || null, radius: o.radius });
      d.txt(s, [{ t: text, align: "center" }], { x, y, w, h, size: o.size, bold: o.bold, color: o.color, valign: "middle", align: "center", lh: 1.2, wrap: false });
    };
    steps.forEach(([name], i) => {
      const y = T0 + i * (rowH + gap), first = i === 0;
      cell(String(i + 1), M.L, y + (rowH - chip) / 2, chip, chip, { fill: first ? HEX.crimson : TINT.red.bg, color: first ? HEX.canvas : TINT.red.fg, size: 20, bold: true, radius: R.lg });
      d.txt(s, name, { x: M.L + 0.7, y, w: nameW - 0.7, h: rowH, size: 19, bold: true, color: first ? HEX.crimson : HEX.ink, valign: "middle", lh: 1.2, wrap: false });
      steps.slice(0, i + 1).forEach(([, part], k) => {
        const fresh = k === i;
        cell(part, M.L + nameW + k * (partW + gap), y, partW, rowH, { fill: fresh ? HEX.crimson : HEX.surfaceSoft, line: fresh ? null : HEX.borderStrong, color: fresh ? HEX.canvas : HEX.slate, size: 19, bold: fresh, radius: R.md });
      });
    });
  }
};
