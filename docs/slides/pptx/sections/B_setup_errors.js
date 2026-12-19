"use strict";
/** 부록 B 설치 오류 표 (B-01) */
module.exports = (d, SEC) => {
  const { HEX, M, px } = d;

  // ═════════ B-01 부록: 오류 빠른 해결 ═════════
  {
    const s = d.slide("B-01", "CONTENT", SEC);
    d.header(s, { kicker: "부록 · 필요할 때 띄우는 참고 표", title: "환경 설정 중 자주 나는 오류 빠른 해결" });
    const rows = [
      ["VS Code 메뉴가 영어로 나옴", "`Ctrl + Shift + P` → `Configure Display Language` → 한국어 고르기 (영어 화면 그대로 써도 됨)"],
      ["터미널이 열리지 않거나 창 위쪽에 제한 모드(`Restricted Mode`) 띠가 보임", "띠에서 폴더를 신뢰하도록 바꾸기"],
      ["`uv`를 찾을 수 없음", "VS Code를 완전히 껐다 다시 켜기"],
      ["uv 설치 명령이 막히거나 다운로드 오류가 남", "강사에게 알리기 (강사는 README 참고 링크의 윈도우 uv 설치 안내에서 \"Fix a failed install\" 보기)"],
      ["`No pyproject.toml found`", "`README.md`와 `pyproject.toml`이 보이는 폴더를 열고 그 터미널에서 실행"],
      ["`uv sync` 인증서(`certificate`) 오류", "`uv sync --system-certs`"],
      ["`streamlit`을 찾을 수 없음", "명령어 맨 앞에 `uv run` 붙이기"],
      ["첫 실행 때 터미널이 이메일을 물어봄", "빈칸 그대로 `Enter`"],
      ["방화벽 허용 창이 뜸", "허용"],
      ["브라우저가 자동으로 열리지 않음", "터미널에 나온 `http://localhost:8501`을 직접 열기"],
      ["`import streamlit`에 노란 밑줄", "`Ctrl + Shift + P` → `Python: Select Interpreter` → `.venv`"],
    ];
    const SIZE = 13.5;
    const cell = (str, fill, extra = {}) => ({
      text: d.inline(str, { fontSize: SIZE, color: HEX.headingInk, bold: !!extra.bold }, { codeBg: fill === HEX.canvas ? HEX.surfaceSoft : HEX.canvas }),
      options: { fill: { color: fill }, valign: "middle", margin: [5, 12, 5, 12] },
    });
    const table = [[cell("증상", HEX.appChrome, { bold: true }), cell("해결", HEX.appChrome, { bold: true })]];
    rows.forEach((r, i) => {
      const fill = i % 2 === 1 ? HEX.surface : HEX.canvas;
      table.push([cell(r[0], fill), cell(r[1], fill)]);
    });
    const colW = [4.75, M.W - 4.75];
    const y = px(152);
    // 표 높이 어림 (칸 안쪽 여백 좌우 12pt, 위아래 5pt)
    let est = 0.4;
    rows.forEach((r) => {
      const lines = Math.max(...r.map((str, c) => d.estLines(d.inline(str, { fontSize: SIZE, color: HEX.headingInk }, {}), colW[c] - 24 / 72 - 0.02)));
      est += Math.max(0.39, (lines * SIZE * 1.2 + 10) / 72);
    });
    if (y + est > M.bodyB + 0.02) d.warn(`표가 본문 영역을 넘음: 끝 ${(y + est).toFixed(2)} > ${M.bodyB.toFixed(2)}in`);
    s.addTable(table, { x: M.L, y, w: M.W, colW, rowH: 0.39, border: { type: "solid", pt: 0.75, color: HEX.hairline }, objectName: "표 · 오류 빠른 해결" });
    s.addNotes("[B-01 부록] 본편 순서에는 넣지 않는다. 1차시 설치 중 오류가 났을 때 해당 줄을 띄운다. README ‘자주 나는 오류’ 표와 같은 내용이고, ‘방화벽 허용 창’ 줄과 ‘import streamlit 노란 밑줄’ 줄(2026-12-20, 2-10 옛 1단계에서 옮김)만 더했다. README 표를 고치면 여기도 같이 고친다.");
  }
};
