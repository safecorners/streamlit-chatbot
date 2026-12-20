"use strict";
/** 5 API 개념과 키 설정 (5-01 ~ 5-06) */
const { T, T0, B, H, G } = require("./area");

module.exports = (d, SEC) => {
  const { K, HEX, M, px } = d;

  // ═════════ 5-01 개념 해부: API와 .env ═════════
  {
    const s = d.slide("5-01", "CONTENT", SEC);
    d.header(s, { kicker: "개념 해부 · 제미나이 API", title: "제미나이 API와 API 키" });
    // 2026-12-11 사용자 요청: 도해만 남기고 API·API 키 뜻풀이 상자와 핵심 띠는 말로(노트로 옮김).
    d.placeholder(s, {
      kind: "static", id: "S4", x: M.L, y: T0, w: M.W, h: B - T0,
      title: "내 노트북 ↔ API ↔ 구글 서버",
      desc: ["내 노트북(`chatbot.py` + `.env`)", "↔ 인터넷 창구(API) ↔ 구글 서버(제미나이 모델)"],
      note: "경계와 역할: 제미나이 챗봇부터 인터넷이 꼭 필요한 이유, API 키의 역할",
    });
    s.addNotes(
      "[5-01 개념 해부] 도해만 보여 주는 장(2026-12-11 사용자 요청, 뜻풀이 상자 2개와 핵심 띠는 화면에서 뺌).\n" +
        "핵심(말로, 화면에는 없음): 모델은 구글 서버에서 돌고, 우리 코드는 열쇠(API 키)를 붙여 요청만 보낸다.\n" +
        "말로: API = 구글 서버에서 실행되는 제미나이에게 글을 보내고 답을 받는 창구(2차시부터 인터넷 필수). API 키 = 내 이름으로 요청을 보낸다는 비밀번호(Google AI Studio https://aistudio.google.com/apikey 발급 화면 안내). .env에 따로 두는 이유는 구간 5의 5-03에서 다룬다.\n" +
        "자리 표시 S4(정적 도해): 내 노트북(파이썬 코드 + 깃 업로드에서 제외되는 .env), 인터넷 API 요청·응답 구간, 구글 서버(제미나이 모델) 사이의 경계와 역할."
    );
  }

  // ═════════ 5-02 개념 해부: 환경 변수란 ═════════
  // 2026-12-10 사용자 요청으로 넣은 장: .env를 만들기 전에 환경 변수부터 설명한다.
  {
    const s = d.slide("5-02", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · 환경 변수",
      title: "환경 변수란?",
      subtitle: "프로그램 바깥에 `이름=값`으로 두고, 코드가 이름으로 꺼내 쓰는 설정입니다.",
    });
    const hc = 1.6;
    d.code(s, { light: true,
      x: M.L, y: T, w: M.W, h: hc, file: ".env", tab: "env", // 2026-12-20 사용자 요청: 탭 이름 "환경 변수 한 개" → ".env"
      numbers: false, plain: true, size: 28, name: "코드 환경 변수 예시",
      lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"],
    });
    const y2 = T + hc + G;
    const cw = (M.W - 2 * G) / 3;
    const cards = [
      { label: "이름", tone: "blue", body: ["`GEMINI_API_KEY`", "코드가 값을 찾을 때 부르는 이름"] },
      { label: "값", tone: "violet", body: ["**실제 API 키**", "코드에는 적지 않고 바깥에 둡니다"] },
      { label: "코드에서는", tone: "orange", body: ["**이름만** 적고", "실행할 때 값을 꺼내 씁니다"] },
    ];
    cards.forEach((c, i) => d.card(s, { x: M.L + i * (cw + G), y: y2, w: cw, h: B - y2, size: 23, gap: 18, lh: 1.45, pad: 0.4, ...c }));
    s.addNotes(
      "[5-02 개념 해부: 환경 변수] 2026-12-10 사용자 요청으로 넣은 장. .env(다음 장 5-03)를 만들기 전에 환경 변수가 무엇인지부터 설명한다.\n" +
        "말로: 환경 변수는 프로그램 바깥에서 프로그램에 건네는 '이름=값' 설정이다. 코드에는 이름(GEMINI_API_KEY)만 적고, 실행할 때 그 이름으로 값을 꺼내 쓴다. 그래서 키 값을 코드에 직접 적지 않아도 된다. 값을 꺼내는 코드(load_dotenv(), os.getenv())는 구간 6 6-03에서 본다.\n" +
        "화면의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
        "다음 장 연결: “이 환경 변수를 적어 두는 파일이 .env입니다.”"
    );
  }

  // ═════════ 5-03 개념 해부: .env 파일이란 ═════════
  {
    const s = d.slide("5-03", "CONTENT", SEC);
    d.header(s, {
      kicker: "개념 해부 · .env 파일",
      title: "`.env` 파일이란?",
      subtitle: "API 키 같은 환경 변수를 `이름=값`으로 적어 두는 파일입니다.",
    });
    const lw = 6.9;
    d.placeholder(s, {
      kind: "image", x: M.L, y: T, w: lw, h: H,
      title: "`.env` 파일 아이콘·그림",
      desc: ["코드와 따로 놓인 `.env` 파일", "(예: 열쇠가 든 파일 → 코드가 꺼내 씀)"],
      note: "아이콘이나 그림이 준비되면 이 상자를 지우고 넣습니다",
    });
    const rx = M.L + lw + G;
    d.card(s, {
      x: rx, y: T, w: M.R - rx, h: H, label: "왜 따로 두나요?", tone: "orange", size: 17, gap: 14, lh: 1.45,
      body: [
        "코드에 키를 적으면, 코드를 나누거나 깃허브에 올릴 때 **키도 함께 새어 나갑니다.**",
        "`.env`는 `.gitignore`에 들어 있어 **깃에 올라가지 않습니다.**",
        { t: "`.env.example`은 키 자리만 적힌 견본이라 깃에 올라가 있습니다.", color: K.slate, size: 15 },
      ],
    });
    s.addNotes(
      "옛 부제(말로, 2026-12-10 앞에 환경 변수 장 5-02를 넣으며 부제를 바꿔 화면에는 없음): API 키처럼 코드에 적으면 안 되는 값을 따로 적어 두는 설정 파일입니다.\n" +
        "[5-03 개념 해부: .env 파일] .env는 프로그램이 읽을 설정 값을 이름=값 꼴로 적어 두는 글 파일이다. 코드에는 키를 직접 적지 않고, chatbot.py 15~16행처럼 load_dotenv()로 .env를 읽은 뒤 os.getenv(\"GEMINI_API_KEY\")로 이름에 맞는 값을 꺼내 쓴다(자세한 코드 해설은 구간 6에서).\n" +
        "왜 따로 두나: 코드에 직접 적으면 공유하거나 깃허브에 올릴 때 키가 새어 나간다. 이 저장소의 .gitignore에 .env가 들어 있어 깃에 올라가지 않는다. .env.example은 키 자리(your_api_key_here)만 적힌 견본이라 저장소에 들어 있고, 다음 장들에서 이것을 복사해 .env를 만든다.\n" +
        "자리 표시(이미지): 왼쪽에 .env 파일을 나타내는 아이콘이나 그림을 넣을 자리. 사용자가 직접 넣는다."
    );
  }

  // ═════════ 5-04 키 설정 1단계: .env 파일 만들기 ═════════
  {
    const s = d.slide("5-04", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 1/3",
      title: "1단계: `.env` 파일 만들기",
      subtitle: "탐색기 빈 곳 우클릭 → **[새 파일(New File)]** → 파일 이름 `.env` 입력",
    });
    const hk = 0.72;
    d.placeholder(s, {
      kind: "capture", x: M.L, y: T, w: M.W, h: H - hk - 0.2,
      title: "탐색기에 놓인 `.env`",
      desc: "`README.md` 옆에 보이는 `.env`",
    });
    d.callout(s, { tone: "orange", label: "주의", x: M.L, y: B - hk, w: M.W, h: hk, body: "반드시 `README.md`와 **같은 최상위 위치**에 만듭니다." });
    s.addNotes(
      "[5-04 키 설정 1단계] VS Code 왼쪽 탐색기 빈 곳 우클릭 → [새 파일(New File)] → 파일 이름 .env 입력. .env는 반드시 README.md와 같은 최상위 위치에 만든다(폴더 안에 만들면 앱이 키를 찾지 못한다).\n" +
        "자리 표시(화면 캡처): 기획안에 없던 자리. 탐색기에서 .env가 README.md 옆에 있는 모습. 필요 없으면 지운다."
    );
  }

  // ═════════ 5-05 키 설정 2단계: 견본 붙여 넣기 ═════════
  {
    const s = d.slide("5-05", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 2/3",
      title: "2단계: 견본 내용 붙여 넣기",
      subtitle: "`.env.example` 내용을 복사해 `.env`에 붙여 넣습니다.",
    });
    // 2026-12-10 사용자가 A안을 골라 나란히 놓던 두 상자를 위아래로 쌓았다(코드를 키우고 단축키를 상자 탭 바에 붙임).
    const hc = 1.5, ga = 0.8;
    const y1 = T + (H - hc * 2 - ga) / 2; // 묶음을 본문 영역 가운데에
    const y2 = y1 + hc + ga;
    const line = ["GEMINI_API_KEY=your_api_key_here"];
    d.code(s, { light: true, x: M.L, y: y1, w: M.W, h: hc, file: ".env.example", numbers: false, plain: true, size: 28, lines: line, name: "코드 .env.example" });
    d.code(s, { light: true, x: M.L, y: y2, w: M.W, h: hc, file: ".env", numbers: false, plain: true, size: 28, lines: line, name: "코드 .env" });
    // 탭 바 오른쪽 단축키: code()의 right(11.5pt)보다 크게 직접 쓴다.
    const barH = px(40);
    [[y1, "① 복사   Ctrl + A  →  Ctrl + C"], [y2, "② 붙여 넣기   Ctrl + V"]].forEach(([y, label]) => {
      d.txt(s, [{ t: [{ text: label, options: { fontSize: 17, bold: true, color: HEX.slate } }], align: "right" }], { x: M.L + M.W / 2, y, w: M.W / 2 - px(18), h: barH, valign: "middle", align: "right" });
    });
    d.txt(s, [{ t: "↓", size: 34, bold: true, color: K.slate, align: "center" }], { x: M.L, y: y1 + hc, w: M.W, h: ga, valign: "middle", align: "center" });
    s.addNotes("[5-05 키 설정 2단계] 탐색기에서 .env.example을 열어 내용 한 줄(GEMINI_API_KEY=your_api_key_here)을 전부 복사(Ctrl + A, Ctrl + C)해 1단계에서 만든 .env에 붙여 넣는다(Ctrl + V).");
  }

  // ═════════ 5-06 키 설정 3단계: 키 붙여 넣고 저장 ═════════
  {
    const s = d.slide("5-06", "CONTENT", SEC);
    d.header(s, {
      kicker: "환경 설정 · 키 설정 3/3",
      title: "3단계: 키 붙여 넣고 저장",
      subtitle: "`your_api_key_here`를 지우고 받은 키를 붙여 넣은 뒤 `Ctrl + S`로 저장합니다.",
    });
    const hc = 1.5, ho = 1.75;
    const y1 = T + (H - hc - 0.3 - ho) / 2; // 묶음을 본문 영역 가운데에
    d.code(s, { light: true, x: M.L, y: y1, w: M.W, h: hc, file: ".env", numbers: false, plain: true, size: 20, lines: ["GEMINI_API_KEY=AQ.Ab8RN6I***************"], name: "코드 .env" });
    const y2 = y1 + hc + 0.3;
    d.callout(s, {
      tone: "orange", label: "따옴표나 공백 없이", stack: true, x: M.L, y: y2, w: M.W, h: ho, size: 17, gap: 8,
      body: ["`GEMINI_API_KEY=\"받은 키\"` → 따옴표를 넣지 않습니다", "`GEMINI_API_KEY = 받은 키` → `=` 앞뒤에 띄어쓰기를 넣지 않습니다"],
    });
    s.addNotes(
      "[5-06 키 설정 3단계] your_api_key_here를 지우고 강사가 나눠 준 키를 따옴표나 공백 없이 = 바로 뒤에 붙여 넣은 뒤 Ctrl + S로 저장한다. 슬라이드의 키(AQ.Ab8RN6I***************)는 앞부분만 보이고 나머지를 가린 예시다. 실제 키를 화면에 띄우지 않는다.\n" +
        "강사 준비: 수업 당일에는 강사가 키를 나눠 준다(확정, 직접 발급 방법은 A-01~A-06). 전달 수단(확정 필요) = 수강생이 복사해 붙여 넣을 수 있는 방법(손으로 옮겨 적으면 오타가 나기 쉬움). 키 개수 = 키 하나를 모두가 같이 쓰면 요청 한도도 같이 써서 429가 날 수 있음(05 예제는 글 하나에 요청이 두 번 나감)."
    );
  }
};
