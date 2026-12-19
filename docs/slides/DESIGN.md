## Overview

Streamlit 프레젠테이션 디자인 시스템은 `streamlit.io`(에디토리얼 홈), `streamlit.io/playground`(코드 에디터 + 라이브 앱 분할 실행기), `streamlit.io/cloud`(6색 피처 팔레트 및 배포 파이프라인)의 시각 언어를 **16:9 발표 슬라이드(PPT 및 HTML 슬라이드 덱)** 규격으로 정제한 단일 디자인 명세입니다. 따뜻한 오프화이트·화이트 캔버스 위에 짙은 차콜 잉크로 중심을 잡고, 표지와 본문 슬라이드에서는 시그니처 레드 계열 액센트(`{colors.brand-red}` / `{colors.brand-crimson}`)와 다크 코드 서피스(`{colors.dark-canvas}` / `{colors.code-bg}`)로 일관된 집중도를 유지하며, **섹션 오프너(챕터 전환 슬라이드)에서는 `/cloud`에서 추출한 6가지 솔리드 액센트 패널**로 장마다 경쾌하고 분명한 전환감을 부여합니다.

이 문서는 반응형 웹사이트가 아닌 **고정 비율(16:9) 프레젠테이션 슬라이드 시스템**을 정의합니다. 모바일 브레이크포인트나 세로 스크롤은 존재하지 않으며, HTML 슬라이드 덱과 PowerPoint(`.pptx`) 모두 동일한 단일 프레임 규칙을 따릅니다. 모든 본문 슬라이드에서 챕터 라벨(`kicker`), 제목, 부제목은 **완전히 동일한 마스터 좌표**에 고정되어 슬라이드를 넘길 때 흔들림 없는 안정감을 주며, 본문 영역은 강의실 뒷자리에서도 선명히 읽히는 큼직한 타이포그래피(`20–22px` 기준)와 구조화된 카드·분할 프레임으로 하단 마진까지 균형 있게 채웁니다.

서체는 본문·제목 전 영역에 **Pretendard** 단일 패밀리(한글·영문 통합)를 사용하고, 코드·터미널·파일 경로에만 **JetBrains Mono**(`Source Code Pro` 폴백)를 허용합니다. 이탤릭(기울임꼴)은 사용하지 않으며, 위계와 강조는 오직 굵기(`400 / 500 / 600 / 700`)와 지정된 브랜드 컬러로만 표현합니다.

**Key Characteristics:**
- **16:9 고정 슬라이드 전용** — HTML 슬라이드 덱(`1920×1080`)과 PowerPoint(`13.333×7.5 in`) 모두 `1280×720` 기준 그리드와 1:1 비례로 매핑되며 반응형 리플로우가 없습니다.
- **라이트 캔버스 + 다크 코드 대비** — 기본 배경은 선명한 `{colors.canvas}`(`#FFFFFF`)와 웜 스톤 `{colors.surface}`(`#F8F8F7`)를 쓰고, 코드 에디터(`{colors.code-bg}` `#262730`)·터미널·핵심 다크 인용 패널(`{colors.dark-canvas}` `#0E1117`)에만 어두운 면을 집중 배치합니다.
- **본문 단일 시그니처 액센트 + 6색 솔리드 섹션 오프너** — 표지와 모든 본문 슬라이드는 `{colors.brand-red}`(`#FF4B4B`) · `{colors.brand-crimson}`(`#C53948`) · `{colors.kicker-red}`(`#9E303B`)로 통일감을 유지하고, `section-opener` 패널에만 `/cloud` 6색(`#B27EFF` · `#24D4FF` · `#DEA816` · `#FF8700` · `#3DD56D` · `#FF6C6C`) 솔리드 면을 챕터별로 순환 적용합니다.
- **강의실 원거리 가독성 스케일** — `1280×720` 기준 본문 `20–22px`(`1080p` 환산 `30–33px`, PPT `15–16.5pt`), 슬라이드 제목 `42px`(`1080p` 환산 `63px`, PPT `32pt`) 이상을 유지해 프로젝터·대형 모니터 환경에서도 뭉개짐 없이 읽힙니다.
- **고정 슬라이드 마스터 & 좌하단 크라운 심볼** — 모든 본문 슬라이드의 헤더(키커·제목·부제목)와 푸터(좌하단 Streamlit 크라운 마크 + 우하단 페이지 번호)가 고정 좌표에 위치합니다.
- **Playground & Cloud 네이티브 컴포넌트** — 코드와 실행 화면을 나란히 보여주는 `playground-split`, 터미널 블록, 3단계 워크플로 카드 등 기술 발표와 라이브 데모 해설에 필요한 컴포넌트를 표준화합니다.

---

## Brand Logo

Streamlit 브랜드 마크는 세 개의 입체 면(좌측 전면 윙 `#FF4B4B`, 중앙 피크 `#BD4043`, 우측 쉐도우 윙 `#7D353B`)으로 이루어진 **오리가미 크라운(Crown) 심볼**입니다. 임의로 비율을 변형하거나 지정된 3가지 색상 처리 외의 그라디언트·그림자 효과를 추가하지 않습니다.

**Color (default)** — 전면 `{colors.brand-red}`(`#FF4B4B`), 중앙 `{colors.crown-mid}`(`#BD4043`), 우측 `{colors.crown-deep}`(`#7D353B`). 밝은 배경(`{colors.canvas}`, `{colors.surface}`) 기본형.
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 301 165" fill="none" aria-hidden="true">
  <path d="m150.731 101.547-52.592-27.8-91.292-48.25c-.084-.083-.25-.083-.334-.083-3.333-1.584-6.75 1.75-5.5 5.083L47.53 149.139l.008.025c.05.117.092.233.142.35 1.909 4.425 6.075 7.158 10.609 8.233.383.084.657.159 1.117.251.459.102 1.1.241 1.65.283.09.008.174.008.266.016h.067c.066.009.133.009.2.017h.091c.059.008.125.008.184.008h.108c.067.009.133.009.2.009a817.728 817.728 0 0 0 177.259 0c.708 0 1.4-.034 2.066-.1l.634-.075c.025-.009.058-.009.083-.017.142-.017.283-.042.425-.067.208-.025.417-.066.625-.108.417-.092.606-.158 1.172-.353.565-.194 1.504-.534 2.091-.817.588-.283.995-.555 1.487-.863a26.566 26.566 0 0 0 1.774-1.216c.253-.194.426-.318.609-.493l-.1-.058-99.566-52.617Z" fill="#FF4B4B"/>
  <path d="M294.766 25.498h-.083l-91.326 48.25 50.767 75.609 46.4-118.859v-.167c1.167-3.5-2.416-6.666-5.758-4.833" fill="#7D353B"/>
  <path d="M155.598 2.556c-2.334-3.409-7.417-3.409-9.667 0L98.139 73.748l52.592 27.8 99.667 52.674c.626-.613 1.128-1.21 1.658-1.841a20.98 20.98 0 0 0 2.067-3.025l-50.767-75.608-47.758-71.192Z" fill="#BD4043"/>
</svg>
```

**Monochrome** — 세 경로 모두 `{colors.ink}`(`#171614`, 입체 면 구분 시 전면 `100%`, 중앙 `76%`, 우측 `54%` 불투명도)로 채웁니다. **6색 솔리드 섹션 오프너(`section-panel-accent`)** 좌하단 마크 및 흑백 인쇄물에 사용합니다.

**Reverse** — 세 경로 모두 `{colors.on-dark}`(`#FFFFFF`, 입체 면 구분 시 전면 `100%`, 중앙 `82%`, 우측 `64%` 불투명도)로 채웁니다. `{colors.dark-canvas}`(`#0E1117`) 다크 패널 위에 사용합니다.

**Lockups & Placement:**
- **Symbol-only (기본 푸터 마크)**: 모든 본문 슬라이드 좌하단 고정 위치(`x:64, y:678`, 높이 `20px`)에 배치합니다.
- **Horizontal Lockup**: 크라운 심볼 + 우측 `"Streamlit"` 워드마크(Pretendard `600`, `letter-spacing: -0.03em`, 심볼 높이의 `0.92배` 글자 크기, 간격 `11px`). 표지 상단 좌측 등에 사용합니다.
- **Stacked Lockup**: 크라운 심볼 아래 `"Streamlit"` 워드마크 배치. 중앙 정렬 표지 슬라이드에 사용합니다.
- 심볼 주변에는 최소 심볼 높이의 `0.5배` 이상 여백(clear space)을 확보합니다.

---

## Colors

> `streamlit.io`의 따뜻한 에디토리얼 뉴트럴(`stone-*`) 및 시맨틱 틴트(`tint-*`), `streamlit.io/cloud` 피처 섹션의 **6색 챕터 오프너 팔레트**, 그리고 `/playground` · `/cloud`의 **다크 코드/클라우드 토큰**을 하나의 슬라이드 팔레트로 통합했습니다.

### Brand & Accent (표지 · 본문 중심축)
- **Brand Red** (`{colors.brand-red}`) `#FF4B4B`: Streamlit의 상징색. 크라운 마크 전면, 모든 본문 슬라이드의 좌상단 키커 도트(`8px`), 차트 핵심 강조 시리즈에 사용합니다. 흰 바탕 위 작은 글자에는 직접 쓰지 않고 `{colors.brand-crimson}` 또는 `{colors.kicker-red}`를 씁니다.
- **Brand Crimson** (`{colors.brand-crimson}`) `#C53948`: `streamlit.io` 홈의 메인 프라이머리 액션 및 헤드라인 핵심 단어 강조색. 기본 CTA 버튼(`button-primary`), 대표 지표 수치 1개(`stat-row`), 핵심 콜아웃 좌측 보더를 담당합니다. (Active/Hover: `#AD2F3D`)
- **Kicker Red** (`{colors.kicker-red}`) `#9E303B`: 밝은 배경 위 챕터 키커(Eyebrow), 인라인 강조 텍스트, 레드 배지 텍스트용 고대비 컬러입니다.
- **Kicker Rose** (`{colors.kicker-rose}`) `#F2919A`: 다크 패널(`{colors.dark-canvas}`) 위에서 쓰는 코랄-로즈 키커 및 포인트 텍스트 컬러입니다.
- **Cloud Blue** (`{colors.cloud-blue}`) `#1C83E1`: `streamlit.io/cloud`의 시그니처 블루. 배포·클라우드·API 연결 등 보조 액션 버튼(`button-cloud`) 및 보조 데이터 인코딩에 사용합니다.
- **Deploy Green** (`{colors.deploy-green}`) `#079464`: 정상 연결, 실행 완료, 긍정 지표를 나타내는 보조 액센트입니다.
- **Crown Mid / Deep** (`{colors.crown-mid}` `#BD4043` · `{colors.crown-deep}` `#7D353B`): 크라운 로고 전용 입체 톤입니다.

### Section Opener 6-Color Palette (`section-opener` 전용)

눈에 부담을 주는 원색 빨강 풀블리드 배경 대신, `streamlit.io/cloud` 피처 섹션(`Everything you need`) 아이콘에서 추출한 **6가지 중·고명도 솔리드 컬러**를 챕터 전환 패널(`section-panel-accent`) 배경으로 순환 사용합니다.
- 여섯 색상 모두 상대 휘도가 `0.32 ~ 0.55` 구간에 고르게 분포하므로, 패널 위 텍스트와 크라운 심볼은 흰색 대신 **`{colors.ink}`(`#171614`) 차콜 블랙**으로 통일해 전 색상에서 `6.3:1 ~ 10.3:1`의 선명한 원거리 가독성을 유지합니다.

| 챕터 순번 | Token | Hex | 원본 모티프 (`/cloud`) | 권장 배정 예시 |
| --- | --- | --- | --- | --- |
| **Section 01** | `{colors.sec-violet}` | `#B27EFF` | `rocket.svg` — Deploy | 도입, 핵심 원리, 첫 번째 챕터 |
| **Section 02** | `{colors.sec-cyan}` | `#24D4FF` | `branch.svg` — Code & Repo | 코드 구조, 상태 분기, 두 번째 챕터 |
| **Section 03** | `{colors.sec-gold}` | `#DEA816` | `arrows.svg` — Live Updates | 반응형 루프, 실시간 갱신, 세 번째 챕터 |
| **Section 04** | `{colors.sec-orange}` | `#FF8700` | `database.svg` — Data | 외부 API, 데이터 연동, 네 번째 챕터 |
| **Section 05** | `{colors.sec-green}` | `#3DD56D` | `lock.svg` — Security | 환경 변수(`.env`), 보안·검증, 다섯 번째 챕터 |
| **Section 06** | `{colors.sec-coral}` | `#FF6C6C` | `share.svg` — Community | 에이전트 확장, 배포·공유, 여섯 번째 챕터 |

### Surface (Light Default)
- **Canvas** (`{colors.canvas}`) `#FFFFFF`: 모든 기본 슬라이드 배경 및 기본 카드(`card-base`) 표면.
- **Surface** (`{colors.surface}`) `#F8F8F7`: 따뜻한 오프화이트(`stone-10`). 보조 패널, 비교 구역 배경, 코드/브라우저 창 상단 타이틀 바에 사용합니다.
- **Surface Soft** (`{colors.surface-soft}`) `#F5F4F2`: 인라인 코드(`code`) 배경, 비활성 태그, 테이블 짝수 행 구분에 쓰는 부드러운 표면(`stone-20`).
- **App Chrome** (`{colors.app-chrome}`) `#F0F2F6`: Streamlit 앱 고유 세컨더리 배경(`gray-20`). `app-preview-frame` 내부 사이드바 및 데이터 테이블 헤더 행에 사용합니다.
- **Hairline** (`{colors.hairline}`) `#E8E5E2`: 기본 카드 테두리(`1px`) 및 섹션 구분선(`stone-30`).
- **Border Strong** (`{colors.border-strong}`) `#DCD8D4`: 보조 버튼 외곽선, 앱 프리뷰 프레임 링, 강조 카드 테두리(`stone-40`).

### Dark & Code Surfaces (Partial Dark)
- **Dark Canvas** (`{colors.dark-canvas}`) `#0E1117`: Streamlit 딥 다크 배경(`gray-100`). 터미널 카드(`terminal-card`) 및 인용 슬라이드(`accent-card-dark`)에 사용합니다.
- **Code Background** (`{colors.code-bg}`) `#262730`: `/playground` CodeMirror 에디터 표면(`gray-90`). 파이썬 코드 블록(`code-editor-card`) 전용 배경입니다.
- **Code Bar** (`{colors.code-bar}`) `#171614`: 다크 코드 에디터 상단 파일 탭 바 배경(`stone-100`).
- **Dark Ring** (`{colors.dark-ring}`) `#3A3834`: 다크 패널 및 터미널 외곽 `1px` 보더(`stone-85`).

### Text
- **Ink** (`{colors.ink}`) `#171614`: 슬라이드 대제목, 표지 타이틀, 6색 섹션 오프너 타이틀, 핵심 숫자(`stone-100`).
- **Heading Ink** (`{colors.heading-ink}`) `#2F2D2B`: 카드 제목, 서브 헤더, 강한 본문 텍스트(`stone-90`).
- **Slate** (`{colors.slate}`) `#686255`: 밝은 배경 위 기본 본문 및 부제목 텍스트(`stone-70`).
- **Steel** (`{colors.steel}`) `#808495`: 보조 설명, 화살표 기호, 비활성 탭 텍스트(`gray-70`).
- **Stone** (`{colors.stone}`) `#A9A5A0`: 슬라이드 푸터 마이크로카피, 페이지 번호, 코드 줄 번호(`stone-60`).
- **On Dark** (`{colors.on-dark}`) `#FFFFFF`: 다크 패널, 코드 에디터, 크림슨/블루 버튼 위 기본 텍스트.
- **On Dark Muted** (`{colors.on-dark-muted}`) `#A3A8B8`: 다크 코드/터미널 내 주석, 출력 보조 설명, 프롬프트 기호(`gray-60`).

### Semantic & Syntax
`streamlit.io`의 시맨틱 `tint-*` 쌍(본문 배지·아이콘 박스용)과 `/playground` · `/cloud`의 다크 신택스 하이라이트 토큰입니다.

| 역할 / 토큰 | Background | Text / Foreground | 주요 용도 |
| --- | --- | --- | --- |
| **Tint Red** (`{colors.tint-red-bg}` / `{colors.tint-red-text}`) | `#FFF1F2` | `#9E303B` | 핵심 규칙 콜아웃, 활성 예제 칩, 초기화 경고 배지 |
| **Tint Blue** (`{colors.tint-blue-bg}` / `{colors.tint-blue-text}`) | `#EDF5FF` | `#244FB4` | API·클라우드·세션 보존 배지, 단계 아이콘 박스 |
| **Tint Green** (`{colors.tint-green-bg}` / `{colors.tint-green-text}`) | `#F1FBF6` | `#0C5A44` | 완료 체크포인트, 전역 재사용/성공 배지 |
| **Tint Violet** (`{colors.tint-violet-bg}` / `{colors.tint-violet-text}`) | `#F8F2FF` | `#6F33B8` | AI 모델·에이전트·가상환경 동기화 배지 |
| **Tint Orange** (`{colors.tint-orange-bg}` / `{colors.tint-orange-text}`) | `#FFF6ED` | `#9B4519` | 설정/환경 변수 주의 포인트 |
| **Tint Yellow** (`{colors.tint-yellow-bg}` / `{colors.tint-yellow-text}`) | `#FFFAE5` | `#956B0F` | 실습 팁(Tip), 사용자 역할 칩 |
| **Code Syntax (Dark)** | `{colors.code-bg}` `#262730` | Keyword `#60B4FF` · String `#A6DCFF` · Literal `#7DEFA1` · Focus `#FFFF59` · CLI `#5CE488` | `code-editor-card` 및 `terminal-card` 내부 구문 강조 |

---

## Typography

### Font Family
- **Primary Sans (`Pretendard`)**: 제목·본문·배지·표·푸터 등 코드 외 **모든 텍스트에 Pretendard 단일 서체**만 사용합니다. 한글과 영문이 한 줄에 섞여도 시각적 두께와 자간이 균일하게 맞물립니다.
  - CSS 스택: `'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif`
- **Code Mono (`JetBrains Mono`)**: 코드 에디터, 터미널 명령, 파일명(`app.py`), 인라인 함수/변수(`st.session_state`)에만 허용되는 유일한 예외 서체입니다.
  - CSS 스택: `'JetBrains Mono', 'Source Code Pro', ui-monospace, SFMono-Regular, Consolas, monospace`

### Hierarchy (Classroom Readability Scale)

모든 수치는 기본 설계 그리드인 **`1280 × 720 px`** 기준이며, 우측 열에 **HTML 덱(`1920 × 1080`, 1.5×)** 및 **PowerPoint(`pt`, ×0.75)** 환산치를 함께 표기합니다.

| Token | 1280×720 | 1920×1080 (HTML) | PPT (pt) | Weight | Line Height | Letter Spacing | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `{typography.cover-display}` | `60px` | `90px` | `45pt` | `700` | `1.08` | `-0.035em` | 표지 슬라이드 메인 타이틀 |
| `{typography.display-lg}` | `50px` | `75px` | `38pt` | `700` | `1.10` | `-0.03em` | 섹션 오프너 타이틀, `stat-row` 대표 수치 |
| `{typography.slide-title}` | `42px` | `63px` | `32pt` | `600` | `1.16` | `-0.025em` | 표준 본문 슬라이드 제목 (고정 마스터 위치) |
| `{typography.heading-md}` | `30px` | `45px` | `22.5pt` | `600` | `1.25` | `-0.02em` | 인용문, 다크 패널 핵심 선언문 |
| `{typography.card-title}` | `24px` | `36px` | `18pt` | `600` | `1.30` | `-0.015em` | 카드 제목, 단계별 헤더 |
| `{typography.subtitle}` | `22px` | `33px` | `16.5pt` | `500` | `1.42` | `-0.01em` | 슬라이드 부제목 / 리드 문장 (고정 마스터 위치) |
| `{typography.body-lg}` | `22px` | `33px` | `16.5pt` | `400` | `1.50` | `0` | 핵심 설명 본문, 단독 리스트 항목 |
| `{typography.body-md}` | `20px` | `30px` | `15pt` | `400` | `1.50` | `0` | 기본 카드 본문 (강의실 가독성 기준선) |
| `{typography.body-md-bold}` | `20px` | `30px` | `15pt` | `700` | `1.50` | `0` | 본문 내 핵심 키워드 강조 |
| `{typography.body-sm}` | `18px` | `27px` | `13.5pt` | `400` | `1.48` | `0` | 데이터 테이블 셀, 카드 보조 설명 (본문 하한선) |
| `{typography.body-sm-semibold}` | `18px` | `27px` | `13.5pt` | `600` | `1.40` | `0` | 버튼 라벨, 활성 칩, 테이블 컬럼 헤더 |
| `{typography.code-block}` | `18px` | `27px` | `13.5pt` | `400` | `1.50` | `0` | 코드 에디터 및 터미널 본문 (`JetBrains Mono`) |
| `{typography.kicker}` | `15px` | `22.5px` | `11.5pt` | `600` | `1.30` | `0.10em` | 좌상단 고정 챕터 키커 (영문 대문자 권장) |
| `{typography.badge}` | `15px` | `22.5px` | `11.5pt` | `600` | `1.35` | `0` | 상태 배지, 카테고리 필, 창 타이틀 라벨 |
| `{typography.micro}` | `14px` | `21px` | `10.5pt` | `500` | `1.35` | `0.02em` | 슬라이드 푸터 캡션 및 페이지 번호 전용 |

### Principles
- **원거리 시인성 하한선 엄수**: 학습·발표 정보를 담은 본문과 코드는 절대 `{typography.body-sm}`(`18px` / `1080p 27px`) 미만으로 줄이지 않습니다. `{typography.micro}`(`14px`)는 슬라이드 하단 크롬에만 제한됩니다.
- **타이트한 타이틀, 여유 있는 본문**: `42px` 이상의 큰 제목은 자간을 `-0.025em ~ -0.035em`, 행간을 `1.08 ~ 1.16`으로 조여 단단한 에디토리얼 인상을 만들고, 본문 행간은 `1.50`을 유지합니다.
- **No Italics & Keep-All**: 이탤릭체는 일절 쓰지 않으며, 강조는 굵기(`700`) 또는 `{colors.brand-crimson}` 색상 변환으로 처리합니다. 한국어 문장에는 `word-break: keep-all`을 기본 적용합니다.

---

## Layout

### Slide Format
- **화면 비율: 16:9 고정 전용.** `4:3`, 세로형, 가변 높이는 허용하지 않습니다.
- **기준 캔버스: `1280 × 720 px`**
  - **HTML 덱 출력**: `1920 × 1080 px` 고정 무대(`1.5×` 정비례 스케일)를 뷰포트 중앙에 `transform: scale()`로 맞춰 렌더링합니다.
  - **PowerPoint 출력**: 표준 와이드스크린 `13.333 × 7.5 in`(`33.867 × 19.05 cm`, `96 DPI` 기준 `1280 × 720 px`와 일치)을 사용합니다.
- **외곽 여백(Safe Margins)**: 좌·우 `64px` · 상단 `52px` · 하단 `48px` (유효 콘텐츠 폭 `1152px`).

### Slide Master (고정 좌표 — 모든 본문 슬라이드 동일)

모든 일반 본문 슬라이드(`content-slide`, `playground-slide`, `workflow-slide`)에서 키커·제목·부제목·푸터는 동일한 좌표에 고정됩니다.

| Element | Position (`1280×720` 기준) | HTML (`1920×1080`) | PPT (`inch`) | Style |
| --- | --- | --- | --- | --- |
| **Chapter label (`kicker`)** | `x: 64, y: 52` | `x: 96, y: 78` | `0.67", 0.54"` | `8px` `{colors.brand-red}` 원형 도트 + `{typography.kicker}` `{colors.kicker-red}` |
| **Title** | `x: 64, y: 80` | `x: 96, y: 120` | `0.67", 0.83"` | `{typography.slide-title}` (`42px`) `{colors.ink}`, 한 줄 원칙 |
| **Subtitle** | `x: 64, y: 136` | `x: 96, y: 204` | `0.67", 1.42"` | `{typography.subtitle}` (`22px`) `{colors.slate}`, 최대 폭 `980px` |
| **Body zone** | `x: 64, y: 196 → y: 664` | `x: 96, y: 294 → y: 996` | `0.67", 2.04"` (높이 `4.88"`) | 폭 `1152px` × 높이 `468px` 구조화 콘텐츠 영역 |
| **Logo (symbol)** | `x: 64, y: 678` | `x: 96, y: 1017` | `0.67", 7.06"` | Streamlit 크라운 심볼 단독, 높이 `20px` (`1080p: 30px`) |
| **Page number** | 우측 끝 `x: 1216, y: 681` | 우측 끝 `x: 1824, y: 1022` | 우측 마진 정렬, `7.09"` | `{typography.micro}` (`14px`) `{colors.stone}` |

표지(`cover-slide`), 섹션 오프너(`section-opener`), 전면 인용(`quote-slide`)만 마스터 그리드를 예외적으로 벗어날 수 있으며, 직후 본문 슬라이드부터 즉시 마스터 좌표로 복귀합니다.

### Density Philosophy (원거리 가독성 × 프레임 균형)
본문 영역(`y: 196 → y: 664`, 높이 `468px`)은 **글자를 빽빽이 우겨넣지 않으면서도 시각적 구조가 하단 마진(`y: 664`)까지 안정감 있게 닿아야 합니다.**
- **정보량 상한**: 본문이 `20–22px`이므로 한 카드 안의 불릿은 **최대 3개(항목당 1~2줄)**, 코드 에디터는 **최대 10~11줄**, 병렬 텍스트 카드는 **최대 3열**로 제한합니다.
- **하단 여백 방치 금지**: `2~3열 카드 높이 정렬`, 좌우 `playground-split`(코드 + 앱 화면), 하단 핵심 요약 바(`callout-strip`), 또는 `stat-row`를 조합해 프레임 상하 균형을 맞춥니다.

### Spacing System & Grid
- **Base unit**: `4px` (`8px` 주요 단위).
- **Tokens**: `{spacing.xxs}` (`4px`) · `{spacing.xs}` (`8px`) · `{spacing.sm}` (`12px`) · `{spacing.md}` (`16px`) · `{spacing.lg}` (`20px`) · `{spacing.xl}` (`24px`) · `{spacing.xxl}` (`28px`) · `{spacing.xxxl}` (`36px`) · `{spacing.gap-lg}` (`48px`) · `{spacing.gap-xl}` (`64px`).
- **Grid**: 유효 폭 `1152px` 12컬럼 그리드(`24px` 거터) — 2단(`6 / 6`), 비대칭(`7 / 5`), 3단(`4 / 4 / 4`).

---

## Elevation & Depth

| Level | Treatment | Use |
| --- | --- | --- |
| **0 (flat)** | 그림자 없음; `1px solid {colors.hairline}` (`#E8E5E2`) | 기본 콘텐츠 카드(`card-base`), 테이블, 요약 바 |
| **1 (card)** | `0px 0px 12px 4px rgba(38, 39, 48, 0.05)` | 선택/강조된 카드, 플로팅 배지 (`streamlit.io` `.shadow-card`) |
| **2 (window)** | `0 1px 2px rgba(23,22,20,0.04), 0 16px 40px -12px rgba(23,22,20,0.16)` | `app-preview-frame`, 표지 히어로 프리뷰 창 (`streamlit.io` `.shadow-window`) |
| **3 (hero media)** | `0 24px 48px -12px rgba(14, 17, 23, 0.22)` | 독립 데모 영상 프레임 (`/cloud` 히어로 미디어) |

### Decorative Depth
- `section-panel-accent`(6색 솔리드 오프너 패널)와 `{colors.dark-canvas}`(`#0E1117`) 패널은 면 자체의 색상·명도 대비로 충분한 존재감을 가지므로 별도 외부 그림자를 넣지 않습니다.
- 표지(`cover-slide`)는 섹션 오프너와 같은 솔리드 패널을 쓰되, 색은 표지에 실린 챗봇 화면의 팔레트 색(코랄 `#FF7F50`)으로 맞춥니다(2026-12-17). 본문 슬라이드에는 이 색을 쓰지 않습니다.

---

## Shapes

### Border Radius Scale

| Token | Value (`1280×720`) | HTML (`1920×1080`) | Use |
| --- | --- | --- | --- |
| `{rounded.xs}` | `4px` | `6px` | 인라인 `code` 칩, 키보드 단축키(`<kbd>`) |
| `{rounded.sm}` | `6px` | `9px` | `/cloud` 보조 버튼, 파일 경로 칩 |
| `{rounded.md}` | `8px` | `12px` | 기본 버튼(`button-primary`, `button-secondary`), 테이블 외곽 |
| `{rounded.lg}` | `12px` | `18px` | 시맨틱 아이콘 컨테이너(`40×40px`), 콜아웃 바, 내부 캡처 이미지 |
| `{rounded.xl}` | `16px` | `24px` | 표준 카드(`card-base`), `code-editor-card`, `app-preview-frame` |
| `{rounded.xxl}` | `24px` | `36px` | 6색 섹션 오프너 패널(`section-panel-accent`), 다크 인용 패널(`accent-card-dark`) |
| `{rounded.full}` | `9999px` | `9999px` | 키커 도트, 카테고리 태그, 상태 배지, `/playground` 예제 선택 칩 |

---

## Components

### Pills, Tags & Buttons

**`kicker`** — 모든 본문 슬라이드 좌상단(`64, 52`) 고정 챕터 라벨.
- 좌측 `8px` 원형 도트(`{colors.brand-red}` `#FF4B4B`, `{rounded.full}`) + `9px` 간격 + `{typography.kicker}` 텍스트(`{colors.kicker-red}` `#9E303B`, 다크 패널 위에서는 `{colors.kicker-rose}` `#F2919A`).

**`button-primary`** — `streamlit.io` 홈의 메인 액션 버튼.
- 배경 `{colors.brand-crimson}`(`#C53948`), 텍스트 `{colors.on-dark}`, `{typography.body-sm-semibold}`, 패딩 `10px 22px`, `{rounded.md}`(`8px`).

**`button-cloud`** — `/cloud` 스타일 보조 액션 버튼.
- 배경 `{colors.cloud-blue}`(`#1C83E1`), 텍스트 `{colors.on-dark}`, `{typography.body-sm-semibold}`, 패딩 `10px 22px`, `{rounded.sm}`(`6px`).

**`button-secondary`** — 아웃라인 버튼.
- 배경 `{colors.canvas}`, 텍스트 `{colors.ink}`, 테두리 `1px solid {colors.border-strong}`(`#DCD8D4`), 패딩 `10px 22px`, `{rounded.md}`(`8px`).

**`chip-selector`** — `/playground` 상단 템플릿/단계 전환 필.
- 기본: 배경 `{colors.surface}`, 텍스트 `{colors.slate}`, `{typography.badge}`, 패딩 `6px 14px`, `{rounded.full}`.
- 활성 `chip-selector-active`: 배경 `{colors.tint-red-bg}`(`#FFF1F2`), 텍스트 `{colors.kicker-red}`(`#9E303B`), 테두리 `1px solid rgba(197,57,72,0.22)`.

**`tag`** — 중립 카테고리/키워드 필 (`{colors.surface-soft}`, `1px solid {colors.hairline}`, `{rounded.full}`).

### Opener & Dark Panels

**`section-panel-accent`** — 6색 솔리드 섹션 오프너 전용 패널.
- 슬라이드 외곽에서 `32px` 인셋(`1216 × 656 px`), `{rounded.xxl}`(`24px`), 패딩 `52px 56px`.
- 배경은 챕터 번호에 맞춰 `{colors.sec-violet}`(`#B27EFF`), `{colors.sec-cyan}`(`#24D4FF`), `{colors.sec-gold}`(`#DEA816`), `{colors.sec-orange}`(`#FF8700`), `{colors.sec-green}`(`#3DD56D`), `{colors.sec-coral}`(`#FF6C6C`) 중 하나를 솔리드로 채웁니다.
- 대형 챕터 번호(`86px`, `700`)는 `rgba(255, 255, 255, 0.56)` 반투명 화이트로 얹고, 타이틀(`{typography.display-lg}`)·부제(`rgba(23,22,20,0.84)`)·좌하단 Monochrome 크라운 마크는 모두 `{colors.ink}`(`#171614`) 계열로 통일합니다. 패널 내부 인라인 코드는 `rgba(255, 255, 255, 0.36)` 반투명 배경 칩으로 감쌉니다.

**`accent-card-dark`** — Streamlit 다크 하이라이트 패널 (`quote-slide` 및 아키텍처 선언용).
- 슬라이드 외곽 `32px` 인셋, 배경 `{colors.dark-canvas}`(`#0E1117`), 테두리 `1px solid {colors.dark-ring}`(`#3A3834`), 텍스트 `{colors.on-dark}`, 키커 및 핵심 어구 `{colors.kicker-rose}`(`#F2919A`), 인라인 함수 `#5CE488`, 좌하단 Reverse 크라운 마크, `{rounded.xxl}`(`24px`), 패딩 `52px 56px`.

### Cards & Containers

**`card-base`** — 본문 영역 기본 콘텐츠 타일 (`{colors.canvas}`, `1px solid {colors.hairline}`, `{rounded.xl}` `16px`, 패딩 `24px`, 상단 좌측 `40×40px` `{rounded.lg}` 시맨틱 숫자/아이콘 박스 선택 배치).

**`card-surface`** — 따뜻한 오프화이트 보조 타일 (`{colors.surface}` `#F8F8F7`, `1px solid {colors.hairline}`, `{rounded.xl}`, 패딩 `24px`).

**`callout-strip`** — 본문 하단을 단단히 받쳐 주는 한 줄 핵심 규칙/체크포인트 바 (`{colors.tint-red-bg}` 배경 + 좌측 `4px solid {colors.brand-crimson}`, 패딩 `14px 20px`, `{rounded.lg}` `12px`).

### Code, Terminal & Playground Frames

**`code-editor-card`** — `/playground` CodeMirror 테마 기반 파이썬 코드 카드 (`{colors.code-bg}` `#262730`, 상단 바 `#171614` + `app.py` 탭, `18px` `JetBrains Mono`, 포커스 줄 `rgba(255,255,89,0.12)` + 좌측 `3px solid #FFFF59`, `{rounded.xl}`).

**`terminal-card`** — CLI 명령 및 실행 출력 카드 (`{colors.dark-canvas}` `#0E1117`, `1px solid {colors.dark-ring}`, 입력 명령 `#5CE488`, 출력 로그 `{colors.on-dark-muted}`, `{rounded.xl}`).

**`app-preview-frame`** — 실행 중인 Streamlit 웹 앱 브라우저 프레임 (`{colors.canvas}`, `1px solid {colors.border-strong}`, `Level 2 shadow-window`, 상단 바 `#F8F8F7` + `localhost:8501` 필, 사이드바 `#F0F2F6`, `{rounded.xl}`).

**`playground-split`** — 좌측 `code-editor-card` + `24px` 거터 + 우측 `app-preview-frame` 1:1 분할 구성.

### Workflow, Data & Stats

**`step-flow-card`** — 3열(`4 / 4 / 4`) 단계 카드 + 카드 간 `→` 화살표 + 상단 `40×40px` 시맨틱 번호 박스(`01`, `02`, `03`) + 하단 모노 파일 칩(`pyproject.toml`, `.venv`, `localhost:8501`).

**`stat-row`** — 3~4열 핵심 수치 카드 (`{typography.display-lg}` `50px` 숫자; 대표 지표 1개만 `{colors.brand-crimson}`, 나머지는 `{colors.ink}`).

**`data-table`** — 외곽 `1px solid {colors.hairline}` `{rounded.md}`, 헤더 `{colors.app-chrome}`(`#F0F2F6`), 행 패딩 `13px 18px`, 짝수 행 `{colors.surface}` 교차 배경.

**`badge-red` / `badge-blue` / `badge-green` / `badge-violet` / `badge-orange` / `badge-yellow`** — 시맨틱 상태 배지 (`{typography.badge}` `15px`, 패딩 `4px 12px`, `{rounded.full}`).

### Slide Chrome & Signature Layouts

- **`slide-header` & `slide-footer`**: 본문 슬라이드 좌상단 마스터 헤더(`64,52` / `64,80` / `64,136`)와 좌하단 컬러 크라운 심볼(`64,678`), 우하단 페이지 번호(`1216,681`).
- **`cover-slide`**: 라이트 수직 워시 배경 + 좌측 Horizontal 크라운 잠금 및 타이틀(핵심 어구 `{colors.brand-crimson}`) + 우측 `app-preview-frame`.
- **`section-opener`**: `section-panel-accent` 6색 솔리드 패널(`01 Violet` → `02 Cyan` → `03 Gold` → `04 Orange` → `05 Green` → `06 Coral`) + 반투명 화이트 대형 번호 + `{colors.ink}` 타이틀 및 Monochrome 크라운 마크.
- **`content-slide`** / **`playground-slide`** / **`workflow-slide`** / **`quote-slide`**.

---

## Do's and Don'ts

### Do
- 모든 본문 슬라이드에서 키커(`64,52`), 제목(`64,80`), 부제목(`64,136`), 좌하단 크라운 심볼(`64,678`) 좌표를 오차 없이 고정하십시오.
- 표지와 본문 슬라이드에서는 `{colors.brand-red}` / `{colors.brand-crimson}` 단일 중심 액센트로 통일감을 지키고, **챕터 전환(`section-opener`)에서만 `/cloud` 6색 솔리드 패널**을 사용하여 장의 흐름을 구분하십시오.
- 6색 솔리드 섹션 오프너 위에서는 흰 글씨 대신 반드시 `{colors.ink}`(`#171614`) 텍스트와 Monochrome 크라운 마크를 사용해 밝은 시안·그린·골드 배경에서도 완벽한 명도 대비를 확보하십시오.
- 본문 `20px+`, 표·코드 `18px+` 가독성 기준선과 하단 마진(`y: 664`) 균형을 유지하십시오.

### Don't
- 섹션 오프너에 채도 높은 빨간색(`#C53948` / `#FF4B4B`) 풀블리드 배경을 사용하지 마십시오.
- 본문 슬라이드의 키커 도트나 기본 버튼에 섹션 오프너용 6색을 섞어 쓰지 마십시오 — 본문은 시그니처 레드/크림슨으로 차분히 통일합니다.
- `16:9` 외의 비율이나 이탤릭체를 사용하지 마십시오.
- 한 슬라이드에 내용을 과밀하게 우겨넣지 말고, 넘치면 동일 마스터 헤더를 유지한 채 다음 슬라이드로 분할하십시오.

---

## Slide Format Rules

### Aspect Ratio & PPT/HTML Mapping
- **16:9 단일 비율**: 설계 기준 `1280 × 720 px` → HTML 슬라이드 덱 `1920 × 1080 px` (`×1.5`) → PowerPoint `13.333 × 7.5 in` (`px ÷ 96 = inch`, `px × 0.75 = pt`).

### Safe Area & Overflow Handling
- 모든 본문 요소는 좌·우 `64px` · 상단 `52px` · 하단 `48px` 안전 영역 안쪽에 배치하며, `section-panel-accent`와 `accent-card-dark`는 슬라이드 외곽 `32px` 인셋 안에 `52px 56px` 내부 패딩을 둡니다.
- 본문 영역(`468px` 높이) 초과 시 글자 크기를 `18px` 미만으로 줄이지 않고 슬라이드를 분할합니다.

---

## Iteration Guide

1. 한 번에 슬라이드 한 장 또는 컴포넌트 하나씩 집중해 검수합니다.
2. 토큰 이름(`{colors.brand-crimson}`, `{colors.sec-violet}`, `{typography.slide-title}`)을 직접 참조합니다.
3. 본문 슬라이드의 마스터 좌표(`64,52` / `64,80` / `64,136` / `y:196` / `64,678`) 일치 여부를 확인합니다.
4. 본문 `20px+`, 코드·표 `18px+`, 코드 최대 `11줄` 기준과 하단 마진(`y:664`) 균형을 확인합니다.
5. 본문은 크림슨 단일 포커스인지, 섹션 오프너는 6색 솔리드 + `#171614` 잉크 대비 규칙을 지켰는지 최종 점검합니다.

---

## Known Gaps

- **전체 다크 모드 슬라이드 덱 미정의**: 기본 슬라이드는 라이트 캔버스(`#FFFFFF`) 전용이며, 다크 표면은 코드 에디터(`#262730`), 터미널, 인용 패널(`#0E1117`)에만 부분 적용합니다.
- **복합 데이터 차트 팔레트**: 다중 시리즈 차트가 필요한 경우 `{colors.brand-red}`(핵심 강조 시리즈 1개) 외 보조 시리즈에 섹션 6색(`#B27EFF`, `#24D4FF`, `#3DD56D`, `#FF8700`, `#DEA816`) 및 `{colors.border-strong}`(`#DCD8D4`)을 배정할 수 있습니다.
- **슬라이드 전환 효과**: `220ms` 이하의 단순 페이드(`opacity`) 또는 즉시 전환(`none`)만 권장합니다.
