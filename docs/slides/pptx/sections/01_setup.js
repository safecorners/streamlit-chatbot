"use strict";
/** 1 개발 환경 설정 (1-01 ~ 1-07) */
const path = require("path");
const fs = require("fs");
const { relAlt } = require("../lib");
const { T, B, H } = require("./area");

module.exports = (d, SEC) => {
  const { K, M, R } = d;
  const CAPTURES = path.join(__dirname, "..", "assets", "captures");

  /** PNG 머리에서 가로·세로 픽셀을 읽는다. */
  function pngSize(f) {
    const buf = fs.readFileSync(f);
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }

  /**
   * 화면 캡처를 본문 가득 넣고, 아래에 회색 캡션을 단다. 1-01 ~ 1-07이 같은 짜임(2026-12-19).
   * 그림은 비율을 지켜 상자 안에 가운데로 맞춘다. 파일이 없으면 자리 표시(desc)를 둔다.
   */
  function siteShot(s, file, caption, ph) {
    const capH = 0.33;
    const shotH = H - capH - 0.11;
    const f = path.join(CAPTURES, file);
    if (!fs.existsSync(f)) {
      d.placeholder(s, { kind: "capture", x: M.L, y: T, w: M.W, h: shotH, title: `윈도우 화면 캡처: ${file}`, desc: ph, note: "윈도우 리허설 때 찍어 assets/captures/에 넣고 다시 빌드" });
    } else {
      const pad = 0.04;
      const bw = M.W - pad * 2;
      const bh = shotH - pad * 2;
      const { w: iw, h: ih } = pngSize(f);
      const k = Math.min(bw / iw, bh / ih);
      const w = iw * k;
      const h = ih * k;
      const x = M.L + (M.W - w) / 2;
      d.box(s, { x: x - pad, y: T, w: w + pad * 2, h: h + pad * 2, radius: R.sm });
      s.addImage({ path: f, altText: relAlt(f), x, y: T + pad, w, h });
    }
    d.txt(s, [{ t: [{ text: caption, options: { fontSize: 13, color: K.stone } }] }], { x: M.L, y: B - capH, w: M.W, h: capH, align: "center", valign: "middle" });
  }

  // ═════════ 1-01 VS Code 설치 ═════════
  // 2026-12-19 사용자 요청: 제목 "VS Code 설치", 부제는 다운로드 링크. 다운로드 주소 상자·단계 설명·녹화 자리(R3)를 빼고
  // VS Code 사이트 화면 캡처와 회색 캡션(사이트 주소)을 넣었다. 뺀 내용은 노트(말로)로 옮겼다.
  {
    const s = d.slide("1-01", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 1단계: VS Code 설치",
      title: "VS Code 설치",
      subtitle: "`https://code.visualstudio.com/`",
    });
    siteShot(s, "1-01.png", "https://code.visualstudio.com/");
    s.addNotes(
      "[1-01 환경 설정 1단계] 설치 단계 번호는 README ‘개발 환경 설정’의 1~5단계와 같다. 설치 과정은 한 가지로만 안내한다(2026-12-15 사용자 결정): 1. VS Code 설치 → 2. Git 설치(git-scm.com) → 3. VS Code에서 원본 저장소 복제.\n" +
        "말로(2026-12-19 화면에서 뺀 단계 설명): ① 위 주소에서 [Download for Windows]로 설치 파일을 받아 기본 선택 사항 그대로 끝까지 설치한다. 관리자 권한은 필요 없다. ② 처음 켜면 오른쪽 아래 한국어 언어 팩 알림을 눌러 설치하고 재시작한다. 알림이 안 뜨면 Ctrl + Shift + P → Configure Display Language → 한국어(ko).\n" +
        "말로(안내): 영어 메뉴 그대로 따라와도 기능은 똑같다(File → Open Folder, Terminal → New Terminal).\n" +
        "화면 캡처: assets/captures/1-01.png. code.visualstudio.com 첫 화면(윈도우 브라우저로 보이게 찍음, 2026-12-19). 위쪽 행사 홍보 띠는 찍을 때 닫았다.\n" +
        "녹화 영상 R3의 VS Code 설치 자리는 이 장에서 뺐다(2026-12-19). 화면에 R3 자리가 남은 곳은 1-03(프로젝트 복제)뿐이다."
    );
  }

  // ═════════ 1-02 Git 설치 ═════════
  // 2026-12-15 사용자 결정: 설치 과정 일원화. Git은 git-scm.com 한 곳에서만 받는다(옛 '경로 2 · VS Code'와 ZIP 대안은 뺌).
  // 2026-12-19 사용자 요청: 1-01과 같은 짜임으로. 제목 "Git 설치", 부제는 다운로드 링크, 사이트 화면 캡처 + 회색 캡션.
  // 다운로드 주소 상자·단계 설명·필수 상자(VS Code 다시 켜기)는 노트(말로)로 옮겼다.
  {
    const s = d.slide("1-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 2단계: Git 설치",
      title: "Git 설치",
      subtitle: "`https://git-scm.com/install/windows`",
    });
    siteShot(s, "1-02.png", "https://git-scm.com/install/windows");
    s.addNotes(
      "[1-02 환경 설정 2단계] Git은 git-scm.com에서 받아 설치한다(2026-12-15 사용자 결정: 설치 과정 일원화).\n" +
        "말로(2026-12-19 화면에서 뺀 단계 설명): ① 위 주소에서 Git for Windows/x64 Setup을 누른다. ② 내려받은 설치 파일을 실행해 기본 선택 사항 그대로 끝까지 설치한다.\n" +
        "말로(필수, 2026-12-19 화면에서 뺀 빨간 상자): 설치가 끝나면 VS Code 창을 완전히 닫았다가(X) 다시 켠다. 왼쪽 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 보이면 준비 끝.\n" +
        "말로: 이미 Git이 설치된 PC는 [소스 제어(Source Control)]에 [리포지토리 복제(Clone Repository)]가 바로 보인다. 이때는 설치를 건너뛰고 다음 장으로 간다. 폴더를 열지 않은 VS Code에서 본다. 이미 다른 폴더를 열어 두었다면 [파일(File)] → [폴더 닫기(Close Folder)]를 먼저 한다.\n" +
        "ARM 노트북이면 x64 대신 Git for Windows/ARM64 Setup을 받는다.\n" +
        "화면 캡처: assets/captures/1-02.png. git-scm.com/install/windows의 Windows 탭(2026-12-19 찍음, 최신 2.56.1). 버전과 날짜는 받을 때마다 다를 수 있다.\n" +
        "윈도우 리허설에서 확인: 관리자 권한 창이 뜨는지, Git 설치에 걸리는 시간. 녹화 R3(Git 설치)도 이때 촬영."
    );
  }

  // ═════════ 1-03 ~ 1-07 프로젝트 복제 (단계마다 한 장) ═════════
  // 2026-12-19 사용자 요청: 옛 1-03(단계 5개 + 녹화 자리 R3)의 단계마다 한 장씩, 1-01·1-02와 같은 짜임(캡처 + 회색 캡션)으로 나눴다.
  // 캡처는 윈도우 VS Code 화면이라 리허설 때 찍는다. 파일이 없으면 자리 표시가 들어간다. 1장 → 5장.
  const CLONE_URL = "https://github.com/safecorners/streamlit-chatbot.git";
  const steps = [
    {
      id: "1-03", n: 1, title: "리포지토리 복제",
      subtitle: "왼쪽 **[소스 제어]** → **[리포지토리 복제(Clone Repository)]**를 누르고, 위쪽 입력창에 주소를 넣어 Enter",
      caption: CLONE_URL,
      ph: ["[소스 제어] 화면의 [리포지토리 복제] 단추와", "위쪽 입력창에 주소를 넣은 모습"],
      notes:
        "말로: 원본 저장소를 그대로 복제한다. 포크는 하지 않으므로 GitHub 계정이나 로그인이 필요 없다.\n" +
        "말로: 주소는 캡션의 주소(" + CLONE_URL + ")를 그대로 넣는다. 수업 때 채팅방 등에 주소를 붙여 두면 복사해 쓸 수 있다.\n" +
        "[리포지토리 복제]가 안 보이면 Git 설치 뒤 VS Code를 다시 켜지 않은 것이다(앞 장 1-02).",
    },
    {
      id: "1-04", n: 2, title: "저장할 폴더 고르기",
      subtitle: "`C:\\projects` 폴더를 만들어 고르고 **[리포지토리 대상으로 선택]** 클릭",
      caption: "C:\\projects  →  C:\\projects\\streamlit-chatbot",
      ph: ["위치를 고르는 창에서 C:\\에 projects 폴더를 만들어 고른 모습", "[리포지토리 대상으로 선택] 단추"],
      notes:
        "말로: C:\\projects에 복제하면 그 안에 streamlit-chatbot 폴더가 생긴다.\n" +
        "말로: C:\\Users\\내이름 대신 C:\\projects에 두는 까닭 = 사용자 이름이 한글이거나 공백이 있으면 경로를 제대로 읽지 못하는 도구가 있음. 바탕화면·문서 폴더는 OneDrive가 가상환경 파일 수천 개를 동기화하느라 느려지거나 파일이 잠겨 설치가 실패할 수 있음.\n" +
        "말로: 위치를 고르는 창에서 C:\\로 간 뒤 projects 폴더를 새로 만들어 고른다. 영어 화면의 단추 이름은 Select as Repository Destination.",
    },
    {
      id: "1-05", n: 3, title: "열고 신뢰하기",
      subtitle: "**[열기(Open)]** → **신뢰한다(Yes, I trust the authors)** 선택",
      caption: "Yes, I trust the authors",
      ph: ["복제가 끝나고 뜨는 [열기] 알림과", "작성자를 신뢰하는지 묻는 창"],
      notes:
        "말로: 위쪽에 제한 모드 띠가 보이면 신뢰로 바꾼다.\n" +
        "[열기]를 묻는 알림을 놓쳤으면 [파일(File)] → [폴더 열기(Open Folder)]로 C:\\projects\\streamlit-chatbot을 연다.",
    },
    {
      id: "1-06", n: 4, title: "권장 확장 설치",
      subtitle: "오른쪽 아래 권장 확장 알림이 뜨면 **설치(Install)** 클릭",
      caption: "Python 확장",
      ph: ["오른쪽 아래 권장 확장 설치 알림", "(Python 확장)"],
      notes: "말로: 권장 확장은 Python 확장이다. 알림을 놓쳤으면 왼쪽 [확장(Extensions)]에서 Python을 찾아 설치한다.",
    },
    {
      id: "1-07", n: 5, title: "터미널 열기", checkpoint: "①",
      subtitle: "`Ctrl + ¬` 또는 **[터미널(Terminal)]** → **[새 터미널(New Terminal)]**",
      caption: "C:\\projects\\streamlit-chatbot>",
      ph: ["아래쪽에 터미널이 열리고", "왼쪽 탐색기에 README.md와 pyproject.toml이 보이는 모습"],
      notes:
        "체크포인트 ①: 왼쪽 탐색기(Explorer)에 README.md와 pyproject.toml이 바로 보이는지 전원 확인(옛 1-03 초록 상자, 2026-12-19 말로 옮김).\n" +
        "말로: 터미널의 경로가 C:\\projects\\streamlit-chatbot인지 본다. 다음 구간(2-01)에서 이 터미널에 uv를 설치한다.",
    },
  ];
  steps.forEach((st) => {
    const s = d.slide(st.id, "CONTENT", SEC);
    d.header(s, {
      kicker: `환경 설정 · 3단계: 프로젝트 복제 (${st.n}/5)`,
      title: st.title,
      subtitle: st.subtitle,
      ...(st.checkpoint ? { checkpoint: st.checkpoint } : {}),
    });
    siteShot(s, `${st.id}.png`, st.caption, st.ph);
    s.addNotes(
      `[${st.id} 환경 설정 3단계: 프로젝트 복제 ${st.n}/5] (2026-12-19 사용자 요청: 옛 1-03의 단계마다 한 장으로 나눔)\n` +
        st.notes + "\n" +
        `화면 캡처: assets/captures/${st.id}.png (윈도우 VS Code 화면, 리허설 때 찍음). 파일이 없으면 자리 표시가 들어간다.`
    );
  });
};
