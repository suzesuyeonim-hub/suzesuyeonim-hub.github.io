/* ==========================================================================
   SITE DATA — 이 파일 하나만 고치면 사이트 전체가 바뀝니다.
   ==========================================================================

   구조
     SITE      이름, 문장 슬라이드, 연락처, 푸터
     UI        메뉴 · 라벨 같은 짧은 단어들
     PROJECTS  프로젝트 5개 (홈 그리드 / 마퀴 / 상세 페이지 전부 여기서 나옴)
     ABOUT     소개 페이지 본문

   두 언어 (EN / KO)
     하단 바의 EN · KO 버튼으로 바꿉니다. 고른 언어는 브라우저에 기억됩니다.
     주소 뒤에 ?lang=ko 를 붙이면 처음부터 한국어로 열립니다.

       { en: "영어", ko: "한국어" }   고른 언어로 나옵니다
       "그냥 문자열"                  두 언어에서 똑같이 나옵니다
       ko 를 빼먹으면                 영어가 대신 나옵니다

     일부러 영어로 둔 것 — 프로젝트 제목, 하단 바 메뉴, 작은 대문자 라벨
     (WHO · WHY …, 스킬 키워드, EMAIL · INSTA …).
     라벨 서체인 New Letter Gothic 에는 한글 글자가 없어서, 한글로 바꾸면 그 자리만
     다른 서체로 바뀌어 i-D 식 라벨의 느낌이 깨집니다. 그래도 바꾸고 싶으면
     그 자리를 { en, ko } 로 적기만 하면 됩니다.

   프로젝트 하나는 두 덩어리입니다
     brief     WHO / WHY / WHAT / HOW / RESULT — 상세 페이지 위쪽의 "기획" 블록
     media     그 아래 쌓이는 사진과 영상

   이미지 · 영상 넣는 법
     assets/img/ 안에 아래 `src` 에 적힌 이름 그대로 파일을 넣으면 자동으로 붙습니다.
     파일이 없으면 `tone` 색으로 채워진 카드가 보입니다 (그대로 둬도 디자인은 완성됩니다).
     .mp4 / .webm / .mov 로 적으면 소리 없이 반복 재생되는 영상으로 붙습니다.
   ========================================================================== */

const SITE = {
  name: "Suyeon Im",   // 맨 위 이름 (Cavalhatriz). 두 언어 공통.
  role: "Brand Experience & Communications",
  city: "Seoul",

  /* 히어로 중간에 한 장 끼어드는 문장 슬라이드 */
  statement: {
    en: "Fashion, from how it's made to why it sells.",
    ko: "패션이 어떻게 만들어지고, 왜 팔리는지까지.",
  },
  heroStatement: false,   // true 면 첫 화면 슬라이드에 위 문장 한 장을 끼워 넣습니다 (지금은 사진 3장만)

  contact: [
    { label: "Email", value: "suzesuyeonim@gmail.com", href: "mailto:suzesuyeonim@gmail.com" },
    { label: "Phone", value: "+82 10 5374 0243", href: "tel:+821053740243" },
    { label: "LinkedIn", value: "Suyeon Im", href: "https://www.linkedin.com/in/iisuze/" },
  ],

  footNote: "Suyeon Im ©2026",
  footCredit: "Seoul, Korea",
};

/* --------------------------------------------------------------------------
   UI — 메뉴와 라벨. 지금은 전부 영어로 고정해 두었습니다 (위 설명 참고).
-------------------------------------------------------------------------- */

const UI = {
  nav: { home: "Home", projects: "Projects", about: "About", contact: "Contact" },
  /* 상세 페이지 칸 이름 — [큰 줄, 그 밑 작은 줄]. 언어를 바꿔도 영어 */
  brief: {
    overview: "Project Overview",
    why:      ["01 — Why", "The Challenge"],
    what:     ["02 — What", "My Role"],
    how:      ["03 — How", "Creative Decisions"],
    result:   ["04 — Result", "Impact"],
  },
  decision: "Decision",                                            // HOW 결정마다 붙는 번호 "Decision 01"
  moodboard: ["Moodboard", "References"],                       // 무드보드 칸 이름 (POVSSI)

  projectsKicker: "Projects",                                      // 목록 위 작은 라벨 "PROJECTS — 5"
  projectsHeading: "Selected work.",                               // 목록 페이지 큰 제목 — 한국어로 바꿔도 항상 영어
  seeMore: "See more projects",
  index: "← Index",
  next: "Next",
  experience: "Experience",
  education: "Education",
  languages: "Languages",
  skills: "Skills",
  close: "Close",
};

/* --------------------------------------------------------------------------
   PROJECTS — 3개 (Timpla · GONGDID · POVSSI)
   --------------------------------------------------------------------------
   slug      work/<slug>.html 파일명과 같아야 합니다
   client    작게 표시되는 클라이언트 / 브랜드 이름
   title     히어로와 상세 페이지에 크게 나오는 제목 (이름이라 영어로 둠)
   tagline   목록 카드 밑 · 첫 화면 맨 아래 흐르는 띠에 나오는 한 줄 — "프로젝트 이름 — 분야"
             (예: "Timpla — Pop-up Visual Direction"). 두 언어에서 똑같이 영어로 나옵니다
   year      연도 (목록 카드에 나옵니다)
   tone      사진이 아직 없을 때 카드를 채우는 색
   ratio     그리드 카드 비율 (작을수록 세로로 긴 카드)
   src       대표 이미지 — 히어로 · 그리드 · 마퀴 · 상세 첫 화면에 함께 쓰입니다

   ── 상세 페이지 맨 위 (모든 프로젝트 같은 형식) ──────────────────
   category  제목 위 작은 라벨 — 분야 2개 안팎. 언어를 바꿔도 영어
             예: ["Brand Experience", "Event Planning & Visual Direction"]
   place     장소 — "도시, 나라 · 장소 이름"
   when      시기 — 월까지만 (예: { en: "June 2026", ko: "2026.06" }). 없으면 year

   brief     Project Overview → 01 Why → 02 What → 03 How → 04 Result
             사실은 불렛, 생각은 문장 — 칸마다 쓰는 모양이 다릅니다
             overview 무엇을 · 어디서 · 누구와 — 두 문장
             why      { lead: 질문 한 문장(크게), body: 핵심 과제 설명(작게) }
             what     내가 한 일 — 불렛 3–5개  [ {en,ko}, … ]
                      영어는 동사로 시작 (Led / Developed / Ran), 한국어는 개조식 (~ 총괄, ~ 기획)
             how      ★ 어떻게 판단했나 — 결정 2–3개  [ { lead: 결정 한 줄, body: 이유 }, … ]
                      "Decision 01, 02 …" 번호는 자동으로 붙습니다
             result   숫자의 의미를 한 문장으로 (숫자 자체는 figures 에)
   figures   RESULT 칸 맨 위의 큰 숫자 — { value, label, note }
             예: { value: "100%", label: "Guest attendance", note: "10 of 10 invited" }
             실제 수치로만 채워 주세요.
   moodboard (선택) Why 옆 오른쪽 좁은 칸에 작게 세로로 쌓이는 레퍼런스 사진 — 휴대폰에서는 한 줄
             { caption: {en,ko}, images: [ { src, ratio }, … ] }
   (예전 형식 who · services 도 그대로 나옵니다 — who 는 Overview 로, services 는 분야 라벨로)

   media     상세 페이지에 쌓이는 사진 · 영상
             size: "full"  전체폭
                   "half"  2장씩 나란히
                   "inset" 가운데 좁게
                   "reel"  세로 영상 (9:16) — 1장이면 가운데, 2장이면 나란히
             poster: 영상 첫 장면 사진 (선택) — 영상이 뜨기 전이나
                     자동재생이 막힌 휴대폰(저전력 모드 등)에서 대신 보입니다
             tone:   (선택) 그 사진 한 장만 로딩 바탕색을 바꿉니다 — 흰 바탕 로고는 "#ffffff"
-------------------------------------------------------------------------- */

const PROJECTS = [
  /* ------------------------------------------------- 01 — Timpla (실제) */
  {
    slug: "timpla",
    client: "Munimuni Studio · Kaia · Andanté",
    title: "Timpla",
    tagline: "Timpla — Pop-up Visual Direction",
    year: "2026",
    tone: "#a88a9c",
    hero: true,
    ratio: 0.75,
    src: "assets/img/timpla-03.jpg",       // 목록 카드 — 매장 외관
    heroSrc: "assets/img/timpla-hero.jpg",  // 첫 화면 슬라이드 — 길에서 본 쇼윈도 (세로 사진 그대로, 화면에 맞게 가운데가 보임)
    lead: { src: "assets/img/timpla-04.jpg", ratio: 1.333 },   // 상세 첫 이미지 — 쇼윈도 진열 (가로 사진)

    /* 상세 맨 위 — 분야 · 장소 · 시기 */
    category: ["Brand Experience", "Pop-up Planning & Visual Direction", "Visual Merchandising"],
    place: { en: "Seoul, Korea · Plein de Mirabelle, Seochon", ko: "서울 · 서촌 편집숍 미라벨" },
    when:  { en: "June 2026", ko: "2026.06" },

    brief: {
      overview: {
        en: "A seven-day pop-up introducing three Philippine brands — Munimuni Studio, Kaia and Andanté — to Korean customers at Plein de Mirabelle, a small select shop in Seochon. Clothing, shoes and jewelry came together as one scene: a small, whimsical Southeast Asian spa.",
        ko: "서촌의 작은 편집숍 미라벨에서 7일간 열린, 필리핀 브랜드 세 곳(Munimuni Studio · Kaia · Andanté)을 한국 고객에게 소개한 팝업. 의류·신발·주얼리를 ‘동화 같은 동남아의 작은 스파’라는 하나의 장면으로 엮은 공간 프로젝트입니다.",
      },
      why: {
        lead: {
          en: "Clothing, shoes and jewelry, each with its own mood — how could three brands read as a single scene in one small shop?",
          ko: "의류, 신발, 주얼리 — 품목도 분위기도 다른 세 브랜드를, 작은 편집숍 안에서 어떻게 하나의 장면으로 보여줄 수 있을까?",
        },
        body: {
          en: "The core task was to keep them from reading as three separate displays sharing a room, and make them feel like one place.",
          ko: "세 브랜드가 한 공간에 따로 놓인 세 개의 진열로 보이지 않고, 하나의 장소처럼 느껴지게 하는 것이 핵심 과제였습니다.",
        },
      },
      what: [
        { en: "Created the floor plan and moodboard for the space",
          ko: "도면과 무드보드로 공간 기획" },
        { en: "Directed the space styling and floral compositions — the window, the center table, the plinth and the sheer fabric over the shelves",
          ko: "공간 스타일링과 플로럴 구성 디렉팅 — 쇼윈도, 센터 테이블, 플린스, 선반을 덮은 패브릭" },
        { en: "Planned product placement across the three brands and supported inventory",
          ko: "세 브랜드의 상품 배치 기획 및 재고 관리 지원" },
        { en: "Managed a 155-person guest list — invitations and RSVPs — and the opening-day guest experience",
          ko: "게스트 155명 초청·RSVP 관리 및 오픈 당일 게스트 경험 운영" },
      ],
      how: [
        { lead: { en: "One scene, not three displays.", ko: "세 개의 진열 대신, 하나의 장면." },
          body: { en: "I framed the whole room as a small, whimsical Southeast Asian spa, so the three brands would read as one place rather than three separate stands.",
                  ko: "공간 전체를 ‘동화 같은 동남아의 작은 프리미엄 스파’로 설정해, 세 브랜드가 각자의 매대가 아니라 하나의 공간으로 읽히게 했습니다." } },
        { lead: { en: "Color and material set the temperature.", ko: "색과 소재로 공간의 온도를." },
          body: { en: "Flowers stayed in green and pink; sheer draped fabric and wood made the room feel warm, green and a little vintage.",
                  ko: "꽃은 그린과 핑크로 맞추고, 시어한 패브릭과 나무 소재로 따뜻하고 푸르면서도 빈티지한 스파의 분위기를 만들었습니다." } },
        { lead: { en: "A space to take part in, not just look at.", ko: "보는 공간이 아니라, 직접 경험하는 공간." },
          body: { en: "On opening day, every guest who came received a floral hair piece made from fresh flowers, with grapes served as spa-style wellness food and fruit-scented green tea.",
                  ko: "오픈 당일 찾아온 게스트 모두에게 생화로 만든 플로럴 헤어피스를 선물하고, 스파의 웰니스 푸드처럼 포도와 과일향 그린티를 대접했습니다." } },
      ],
      /* 숫자는 figures 가 보여 주고, 여기는 숫자에 없는 결과를 한 문장으로.
         오프닝 참석(155명 초청 중 23명)은 비율로 보면 약해 보여서 일부러 뺐습니다.
         면접에서 물으면 맥락과 함께 솔직하게 — 그리고 다음엔 무엇을 다르게 할지로 연결하세요. */
      result: {
        en: "Beyond the sales, representatives of the brands visited Korea in person and gave positive feedback.",
        ko: "판매와 함께, 직접 방한한 브랜드 관계자들로부터 긍정적인 피드백을 받았습니다.",
      },
    },
    /* RESULT 칸 맨 위의 큰 숫자 (74 ÷ 7일 = 10.6) */
    figures: [
      { value: "74",   label: { en: "Items sold", ko: "판매 수량" },        note: { en: "Over 7 days", ko: "7일간" } },
      { value: "10.6", label: { en: "Items per day", ko: "하루 평균 판매" }, note: { en: "On average", ko: "평균" } },
    ],

    media: [
      /* 기획 — 도면과 무드보드 */
      { src: "assets/img/timpla-plan.webp", ratio: 1.776, size: "full",
        caption: { en: "Floor plan for Plein de Mirabelle, Seochon.", ko: "서촌 미라벨 공간 도면." } },
      { src: "assets/img/timpla-mood-1.webp", ratio: 1.779, size: "half" },
      { src: "assets/img/timpla-mood-2.webp", ratio: 1.775, size: "half",
        caption: { en: "Moodboard — Whimsy Shopping Day.", ko: "무드보드 — Whimsy Shopping Day." } },

      /* 실제 공간 — 길에서 안으로 */
      { src: "assets/img/timpla-03.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/timpla-06.jpg", ratio: 0.75, size: "half",
        caption: { en: "From the street: the window and the poster on the door.", ko: "길에서 본 쇼윈도와 유리문의 포스터." } },
      { src: "assets/img/timpla-01.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/timpla-07.jpg", ratio: 0.75, size: "half",
        caption: { en: "The center table, in green and pink.", ko: "그린과 핑크로 맞춘 센터 테이블." } },
      { src: "assets/img/timpla-flowers.jpg", ratio: 0.756, size: "half" },
      { src: "assets/img/timpla-flowers-2.jpg", ratio: 0.75, size: "half",
        caption: { en: "Floral compositions planned around the misty warmth of Southeast Asia — soft and green, with a vintage touch.",
                   ko: "수증기를 머금은 듯한 동남아의 포근하고 따뜻한 무드를, 그리너리와 빈티지 톤으로 담아 기획한 플로럴 구성." } },
      { src: "assets/img/timpla-02.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/timpla-08.jpg", ratio: 0.75, size: "half",
        caption: { en: "Sheer fabric over the shelves, and a capiz shell curtain.", ko: "선반을 덮은 시어한 패브릭과 카피스 조개 커튼." } },
      { src: "assets/img/timpla-09.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/timpla-10.jpg", ratio: 0.75, size: "half",
        caption: { en: "The window ledge from above.", ko: "위에서 본 쇼윈도." } },

      /* 마무리 — 오픈 주간을 담은 세로 영상 (9:16, 약 15초) */
      { src: "assets/img/timpla-reel.mp4", poster: "assets/img/timpla-reel-poster.jpg", size: "reel",
        caption: { en: "The week, from the window to the floral hair pieces.", ko: "쇼윈도부터 플로럴 헤어피스까지, 팝업의 일주일." } },
    ],
  },

  /* ------------------------------------- 02 — GONGDID 26SS 프라이빗 디너 (실제) */
  {
    slug: "gongdid-dinner",
    client: "GONGDID",
    title: "GONGDID 26SS — Private Dinner",
    tagline: "GONGDID 26SS — Private Dinner Planning",
    year: "2026",
    tone: "#bfb3c9",
    hero: true,
    ratio: 0.75,
    src: "assets/img/gongdid-cover.jpg",       // 목록 카드 · 움직이는 띠 — 월남쌈 · 메뉴 카드가 놓인 테이블 (게스트 · 네임 카드 흐리게)
    heroSrc: "assets/img/gongdid-sunset.jpg",  // 첫 화면 슬라이드 — 해 질 녘 루프탑 (사람 없음)
    lead: { src: "assets/img/gongdid-lead.jpg", ratio: 1.5 },   // 상세 첫 이미지 — 같은 장면을 가로로 자름

    /* 사진 속 게스트 얼굴(옆얼굴 포함)과 네임 카드의 이름은 흐리게 처리했습니다 (원본은 그대로) */

    /* 상세 맨 위 — 분야 · 장소 · 시기 (행사는 6월 17일, 표기는 월까지만) */
    category: ["Brand Experience", "Event Planning & Visual Direction", "Influencer Marketing"],
    place: { en: "Seoul, Korea · GINN LAOO Rooftop", ko: "서울 · GINN LAOO 루프탑" },
    when:  { en: "June 2026", ko: "2026.06" },

    /* 무드보드 — POVSSI 와 같이 01 Why 옆 오른쪽 좁은 칸에 작게 세로로 (휴대폰에서는 한 줄).
       다른 사람이 찍은 레퍼런스 사진이라 가로 400px 로 작게만 씁니다 */
    moodboard: {
      caption: {
        en: "Backyard stages, ribbon garlands, hand fans and string lights — the childhood summer party the dinner started from.",
        ko: "뒷마당 무대, 리본 가랜드, 부채, 전구 불빛 — 이 디너가 출발한 어린 시절의 여름 파티.",
      },
      images: [
        { src: "assets/img/gongdid-ref-1.jpg", ratio: 0.75 },
        { src: "assets/img/gongdid-ref-2.jpg", ratio: 0.765 },
        { src: "assets/img/gongdid-ref-3.jpg", ratio: 0.75 },
        { src: "assets/img/gongdid-ref-4.jpg", ratio: 0.75 },
      ],
    },

    /* 이 디너의 두 가지 축 — ① 내가 기획한 콘셉트 'A Letter to Our Innocent Days'
       (한여름 밤, 잊지 못할 어린 시절의 파티) ② 뒤이은 백화점 팝업 4곳을 알리는 사전 마케팅 */
    brief: {
      overview: {
        en: "An intimate dinner for ten invited guests on the rooftop of GINN LAOO, an Isan Thai bistro. Ahead of four department-store pop-ups, it gave guests who fit the brand a first taste of GONGDID's 26SS season, under the concept 'A Letter to Our Innocent Days'.",
        ko: "태국 이싼 요리 비스트로 GINN LAOO의 루프탑에서 진행된 GONGDID 26SS 프라이빗 디너. 이어질 백화점 팝업 4곳에 앞서, 브랜드와 어울리는 게스트 10명에게 ‘A Letter to Our Innocent Days’라는 콘셉트로 시즌 무드를 소개한 소규모 브랜드 이벤트입니다.",
      },
      why: {
        lead: {
          en: "How could we introduce GONGDID's 26SS season — and its upcoming department-store pop-ups — not as a product launch, but as an experience guests would want to share?",
          ko: "GONGDID의 26SS 시즌과 곧 열릴 백화점 팝업을, 단순한 제품 소개가 아니라 게스트가 직접 경험하고 공유하고 싶은 이야기로 어떻게 알릴 것인가?",
        },
        body: {
          en: "The key was to use the intimacy of a small invite-only dinner to build real touchpoints with the brand, and let the experience travel through the guests' own channels to Korean consumers.",
          ko: "소규모 초청 디너의 특성을 살려 브랜드와 게스트 사이의 접점을 만들고, 현장의 경험이 게스트들의 소셜 채널을 통해 한국 소비자층으로 자연스럽게 퍼지게 하는 것이 핵심 과제였습니다.",
        },
      },
      what: [
        { en: "Led the project and its brand communications",
          ko: "프라이빗 디너 프로젝트 총괄 및 브랜드 커뮤니케이션" },
        { en: "Created the concept, 'A Letter to Our Innocent Days', and its visual direction",
          ko: "‘A Letter to Our Innocent Days’ 콘셉트 기획 및 비주얼 디렉팅" },
        { en: "Curated the guest list for brand fit and audience reach",
          ko: "브랜드 핏과 팔로워 규모를 기준으로 한 게스트 큐레이션" },
        { en: "Designed the spatial styling and guest experience details",
          ko: "공간 스타일링 및 게스트 경험 요소 기획" },
        { en: "Coordinated event execution and on-site operations",
          ko: "현장 실행 및 운영 조율" },
      ],
      how: [
        { lead: { en: "An unforgettable childhood party, on a midsummer night.", ko: "한여름 밤, 잊지 못할 어린 시절의 파티처럼." },
          body: { en: "Under the concept 'A Letter to Our Innocent Days', I layered pastel fabric streamers and GONGDID's flower motif over the sunset rooftop and framed the menu as a letter, so guests felt they had stepped back into a childhood summer night.",
                  ko: "‘A Letter to Our Innocent Days’라는 콘셉트로, 노을이 지는 루프탑에 파스텔 패브릭 가랜드와 GONGDID의 꽃 모티프를 더하고 메뉴 카드를 한 통의 편지처럼 구성해, 게스트가 어린 날의 여름밤으로 돌아간 듯한 장면을 만들었습니다." } },
        { lead: { en: "Guests chosen as the channel.", ko: "게스트가 곧 채널이 되도록." },
          body: { en: "I built the guest list around strong followings and a natural fit with the brand, so their content would carry GONGDID and its upcoming department-store pop-ups to Korean consumers.",
                  ko: "팔로워 규모가 크고 브랜드 무드와 잘 어울리는 게스트로 구성해, 이들의 콘텐츠가 이어질 백화점 팝업과 브랜드를 한국 소비자층에 알리는 통로가 되도록 했습니다." } },
        { lead: { en: "Designing moments worth sharing.", ko: "게스트가 직접 참여하는 디테일 설계." },
          body: { en: "Corsages, wooden fans, Polaroids and fun facts drew guests into conversation and gave them natural moments to photograph and share.",
                  ko: "코사지, 우드 팬, 폴라로이드, Fun Facts 같은 요소로 게스트의 참여와 대화를 이끌고, 자연스럽게 촬영하고 공유할 수 있는 순간을 만들었습니다." } },
      ],
      /* 숫자는 figures 가, 여기는 그 숫자가 Why 에 어떻게 답했는지를 한 문장으로
         (스토리 47 + 게시물 8 = 55건 ÷ 참석 게스트 10명 = 1인당 5.5건 — 모두 게스트 업로드 기준) */
      result: {
        en: "Every invited guest came, and the experience carried into their own social content — introducing GONGDID to their followers ahead of the department-store pop-ups.",
        ko: "초청 게스트 전원이 참석했고, 현장의 경험은 게스트들의 소셜 콘텐츠로 이어져 백화점 팝업에 앞서 각자의 팔로워에게 브랜드를 알렸습니다.",
      },
    },
    /* RESULT 칸 맨 위의 큰 숫자 */
    figures: [
      { value: "100%", label: { en: "Guest attendance", ko: "게스트 참석률" },     note: { en: "10 of 10 invited", ko: "초청 10명 중 10명" } },
      { value: "55",   label: { en: "Instagram uploads", ko: "인스타그램 콘텐츠" }, note: { en: "47 stories + 8 posts", ko: "스토리 47 + 게시물 8" } },
      { value: "5.5",  label: { en: "Uploads per guest", ko: "1인당 콘텐츠" },      note: { en: "On average", ko: "평균" } },
    ],

    media: [
      /* 브랜드의 꽃 — 보드에서 메뉴까지 */
      { src: "assets/img/gongdid-01.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/gongdid-02.jpg", ratio: 0.75, size: "half",
        caption: { en: "GONGDID's flower, from the hand-painted board to the menu — A Letter to Our Innocent Days.",
                   ko: "손으로 그린 보드부터 메뉴 ‘A Letter to Our Innocent Days’까지 이어지는 GONGDID의 꽃." } },

      /* 테이블 */
      { src: "assets/img/gongdid-03.jpg", ratio: 0.5625, size: "half" },
      { src: "assets/img/gongdid-04.jpg", ratio: 0.5625, size: "half",
        caption: { en: "The table in lavender and cream — loose garden flowers, tapered candles and shells beside the place cards.",
                   ko: "라벤더와 크림 톤의 테이블 — 자연스럽게 꽂은 꽃, 테이퍼 캔들, 네임 카드 옆의 조개." } },
      { src: "assets/img/gongdid-05.jpg", ratio: 0.5625, size: "inset",
        caption: { en: "Paper coasters cut into spirals and suns.", ko: "나선과 태양 모양으로 오린 종이 코스터." } },

      /* 음료와 음식 */
      { src: "assets/img/gongdid-06.jpg", ratio: 0.5625, size: "half" },
      { src: "assets/img/gongdid-07.jpg", ratio: 0.5625, size: "half",
        caption: { en: "Thai beers and natural wines, served from purple crates.", ko: "보라색 크레이트 위에 차린 태국 맥주와 내추럴 와인." } },
      { src: "assets/img/gongdid-08.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/gongdid-09.jpg", ratio: 0.75, size: "half",
        caption: { en: "Dishes finished with edible flowers.", ko: "식용 꽃으로 마무리한 요리." } },

      /* 게스트 — 얼굴은 흐리게 */
      { src: "assets/img/gongdid-10.jpg", ratio: 0.75, size: "half" },
      { src: "assets/img/gongdid-11.jpg", ratio: 0.75, size: "half",
        caption: { en: "Guests under the pastel fabric streamers and the GONGDID board.", ko: "파스텔 패브릭 가랜드와 GONGDID 보드 아래의 게스트들." } },
      { src: "assets/img/gongdid-12.jpg", ratio: 0.75, size: "inset",
        caption: { en: "Dinner on the GINN LAOO rooftop, as the sun went down.", ko: "해 질 무렵, GINN LAOO 루프탑에서의 디너." } },
    ],
  },

  /* ------------------------------------------- 03 — POVSSI (자체 브랜드 · 실제) */
  {
    slug: "povssi",
    client: { en: "Own brand", ko: "자체 브랜드" },
    title: "POVSSI",
    tagline: "POVSSI — Womenswear Brand Building",
    year: "2021",
    tone: "#58231d",                          // 로고의 딥 버건디
    hero: true,                               // 첫 화면 슬라이드 세 번째
    heroSrc: "assets/img/povssi-lead.jpg",   // 첫 화면 — 가로로 자른 버건디 클로즈업
    heroDark: true,                           // 배경이 밝은 사진이라 이 슬라이드에서는 로고 · 점을 검게
    ratio: 0.8,
    src: "assets/img/povssi-05.jpg",          // 목록 카드 — 딥 버건디 재킷 클로즈업
    lead: { src: "assets/img/povssi-lead.jpg", ratio: 1.5 },   // 상세 첫 이미지 — 같은 사진을 가로로 자름

    /* 룩북 모델 사진은 공개된 캠페인 이미지라 얼굴을 흐리게 하지 않았습니다 */

    category: ["Brand Building", "Design & Production", "Art Direction"],
    place: { en: "Korea", ko: "한국" },
    when:  { en: "2021 F/W", ko: "2021 F/W" },   // 2021 F/W 시즌을 목표로 1년간 진행

    /* 무드보드 — 01 Why 옆 오른쪽 좁은 칸에 작게 세로로 (i-D 첫 화면 오른쪽 칸처럼), 휴대폰에서는 한 줄.
       다른 사람이 찍은 레퍼런스 사진이라 작게(가로 400px)만 쓰고 "References" 라고 밝혀 둡니다 */
    moodboard: {
      caption: {
        en: "'90s and early-2000s red-carpet and street style — the ease and restraint POVSSI started from.",
        ko: "90년대~2000년대 초 레드카펫과 스트리트 스타일 — POVSSI가 출발한 여유와 절제.",
      },
      images: [
        { src: "assets/img/povssi-ref-1.jpg", ratio: 0.577 },
        { src: "assets/img/povssi-ref-2.jpg", ratio: 0.615 },
        { src: "assets/img/povssi-ref-3.jpg", ratio: 0.704 },
        { src: "assets/img/povssi-ref-4.jpg", ratio: 0.78 },
      ],
    },

    brief: {
      overview: {
        en: "A womenswear brand I built from the ground up over one year — from the name and positioning to a four-piece 2021 F/W capsule and its debut lookbook. Its identity rests on three words, movement, restraint and minimalism, for women in their twenties.",
        ko: "1년에 걸쳐 브랜드 네이밍과 포지셔닝부터 2021 F/W 4피스 캡슐 컬렉션, 데뷔 룩북까지 직접 만든 여성복 브랜드. ‘움직임 · 절제 · 미니멀리즘’을 핵심 키워드로 20대 여성을 위한 브랜드 아이덴티티를 구축했습니다.",
      },
      why: {
        lead: {
          en: "Why are beautiful, minimal silhouettes so often uncomfortable to wear?",
          ko: "왜 아름다운 미니멀 실루엣의 옷은 입기에 불편할까?",
        },
        body: {
          en: "With New York as the backdrop, I explored a woman who moves freely without losing her own aura and silhouette — and set out to reinterpret a personal classic, made to be worn for years rather than for a trend.",
          ko: "뉴욕을 배경으로, 자유롭게 움직이면서도 자신만의 아우라와 실루엣을 잃지 않는 여성을 탐구했습니다. 유행이 아니라 오래도록 입을 수 있는 ‘나만의 클래식’을 다시 해석하는 것이 출발점이었습니다.",
        },
      },
      what: [
        { en: "Defined the concept, positioning and name — POV (point of view) + my initials, SSI",
          ko: "브랜드 콘셉트 · 포지셔닝 · 네이밍 (POV + 이니셜 SSI)" },
        { en: "Built the tone of voice and a visual identity around deep burgundy",
          ko: "절제된 톤앤보이스와 딥 버건디 중심의 비주얼 아이덴티티 구축" },
        { en: "Designed a four-piece capsule collection for 2021 F/W",
          ko: "2021 F/W 4피스 캡슐 컬렉션 디자인" },
        { en: "Led design, sampling and production, managing creative direction, schedule and budget",
          ko: "디자인부터 샘플링 · 생산까지 총괄 — 크리에이티브 방향, 일정, 예산 관리" },
        { en: "Art directed and styled the debut lookbook campaign",
          ko: "데뷔 룩북 캠페인 아트 디렉팅 및 스타일링" },
      ],
      how: [
        { lead: { en: "A personal classic, not a trend.", ko: "트렌드가 아닌, 오래 입는 나만의 클래식." },
          body: { en: "Instead of chasing trends, I reinterpreted classics meant to last, positioning POVSSI as womenswear with a refined, urban femininity.",
                  ko: "유행을 좇기보다 오래 입을 수 있는 클래식을 재해석해, 세련되고 도시적인 여성미를 담은 여성복으로 포지셔닝했습니다." } },
        { lead: { en: "A point of view, in the name and the color.", ko: "이름과 컬러에 담은 시선." },
          body: { en: "The name joins POV (point of view) with my initials, SSI — a personal view on movement, form and identity. A deep burgundy palette and a restrained tone of voice carry its quiet confidence.",
                  ko: "POV(Point of View)와 이니셜 SSI를 결합해 ‘움직임과 형태, 정체성에 대한 개인적인 시선’을 이름에 담고, 딥 버건디 팔레트와 절제된 톤앤보이스로 움직임 속의 조용한 강인함을 표현했습니다." } },
        { lead: { en: "Movement that is easy, yet restrained.", ko: "편안하지만 절제된 움직임." },
          body: { en: "The capsule focused on form, flow and silhouette, and the debut lookbook held tension and softness in the same frame to carry the brand's mood and message.",
                  ko: "캡슐은 형태와 흐름, 실루엣에 집중했고, 데뷔 룩북은 공간의 긴장감과 부드러움을 함께 담아 브랜드의 무드와 메시지를 시각적으로 풀어냈습니다." } },
      ],
      /* 판매 · 팔로워 · 반응 같은 숫자를 받으면 figures 와 이 문장을 바꿉니다 */
      result: {
        en: "A complete brand, taken from a single question to its debut — name, identity, a four-piece capsule and the launch lookbook, all led end to end.",
        ko: "하나의 질문에서 데뷔까지 — 이름, 아이덴티티, 4피스 캡슐, 런칭 룩북을 처음부터 끝까지 직접 완성했습니다.",
      },
    },
    figures: [],

    media: [
      /* 이름과 컬러 */
      { src: "assets/img/povssi-logo.jpg", ratio: 1.997, size: "inset", tone: "#ffffff",
        caption: { en: "The name: POV (point of view) + SSI, set on deep burgundy.",
                   ko: "POV(Point of View)와 이니셜 SSI를 결합한 이름, 딥 버건디 위의 워드마크." } },

      /* 데뷔 룩북 */
      { src: "assets/img/povssi-01.jpg", ratio: 0.6665, size: "half" },
      { src: "assets/img/povssi-02.jpg", ratio: 0.6665, size: "half",
        caption: { en: "From the debut lookbook — the F/W capsule, styled for movement.",
                   ko: "데뷔 룩북 — 움직임을 위해 스타일링한 F/W 캡슐." } },
      { src: "assets/img/povssi-03.jpg", ratio: 0.6665, size: "half" },
      { src: "assets/img/povssi-04.jpg", ratio: 0.6665, size: "half",
        caption: { en: "Tension and softness in the same frame.", ko: "공간의 긴장감과 부드러움을 한 프레임에." } },
      { src: "assets/img/povssi-05.jpg", ratio: 0.8, size: "inset",
        caption: { en: "Deep burgundy, worn with quiet confidence.", ko: "조용한 자신감을 담은 딥 버건디." } },
    ],
  },
];

/* --------------------------------------------------------------------------
   ABOUT — 소개 페이지
   --------------------------------------------------------------------------
   lead    맨 위 큰 한 문장
   intro   그 밑의 소개 문단
-------------------------------------------------------------------------- */

const ABOUT = {
  /* 자기소개 — 맨 위 큰 문장(lead) 한 단락 + 그 아래 본문(intro).
     본문이 여러 문단이면 [ { en, ko }, { en, ko } ] 처럼 문단마다 하나씩 적습니다.
     한국어는 본인이 쓴 글 그대로, 영어는 직역이 아니라 영어 이력서에서 자연스러운 표현으로 */
  lead: {
    en: "From how a product is made, to how a brand expresses itself, to why people are moved by it. I'm drawn to the many connections that surround fashion.",
    ko: "상품이 만들어지는 과정부터 브랜드가 표현되는 방식, 그리고 사람들이 그것에 마음을 움직이는 이유까지. 패션을 둘러싼 다양한 연결에 관심이 있습니다.",
  },

  intro: [
    { en: "I studied and worked in advertising and marketing in New York. Now based in Seoul, I handle a wide range of marketing and visual direction for global fashion and beauty brands.",
      ko: "뉴욕에서 광고와 마케팅을 공부하고 일했으며, 현재 서울에서 글로벌 패션·뷰티 브랜드의 다양한 마케팅과 비주얼 디렉팅을 담당하고 있습니다." },
    { en: "Having handled everything from brand planning to sampling, production and sales myself, I've broadened my view of both product and market. I love spotting emerging trends across different cultures and lifestyles, and connecting them to new possibilities for brands and products.",
      ko: "브랜드 기획부터 샘플링, 생산, 판매까지 직접 경험하며 상품과 시장을 바라보는 시야를 넓혀왔습니다. 서로 다른 문화와 라이프스타일 속에서 새로운 흐름을 발견하고, 이를 브랜드와 상품의 가능성으로 연결하는 일을 좋아합니다." },
  ],

  blocks: [
    {
      label: "Focus",
      body: {
        en: "Fashion Business · Trend & Product Strategy · Brand Strategy · Visual Direction",
        ko: "패션 비즈니스 · 트렌드 & 상품 기획 · 브랜드 전략 · 비주얼 디렉팅",
      },
    },
  ],

  /* 경력 — when(기간) · what(회사 — 역할) · notes(한 일, 줄마다 하나) */
  experience: [
    {
      when: "2025.12 — Now",
      what: { en: "Croin — Project Manager, PR agency", ko: "주식회사 크로인 — PR 에이전시 · Project팀 Project Manager" },
      notes: [
        { en: "Korean marketing for global fashion and beauty brands — influencer and content marketing, pop-ups and private events",
          ko: "글로벌 패션·뷰티 브랜드 국내 마케팅 — 인플루언서·콘텐츠 마케팅, 팝업 및 프라이빗 이벤트" },
        { en: "Year-round influencer content marketing for a Korean skincare brand",
          ko: "국내 스킨케어 브랜드 인플루언서 콘텐츠 마케팅 연간 담당" },
        { en: "Influencer seeding (150 as standard) and RSVPs (around 200), with English communication to global headquarters and partners",
          ko: "인플루언서 시딩(기본 150명)·RSVP(약 200명) 운영, 글로벌 본사·파트너사 영어 커뮤니케이션 직접 담당" },
      ],
    },
    {
      when: "2025.06 — 2025.08",
      what: { en: "The Beauty Wisdom LLC, New York — Social Media Assistant", ko: "The Beauty Wisdom LLC, 뉴욕 — Social Media Assistant" },
      notes: [
        { en: "Instagram from 0 to 650+ followers in one week, on a positioning-led content strategy",
          ko: "인스타그램 팔로워 1주 만에 0명 → 650명+ — 브랜드 포지셔닝 기반 콘텐츠 전략" },
        { en: "Reels for founder Haley Kim averaging 80K+ views — planned, shot and edited",
          ko: "창업자 Haley Kim 채널 릴스 평균 조회수 8만 회+ — 기획·촬영·편집" },
        { en: "Creative briefs, shoot art direction, and content and commerce direction from product analysis",
          ko: "크리에이티브 브리프, 촬영 아트 디렉팅, 제품 분석 기반 콘텐츠·커머스 방향 제안" },
      ],
    },
  ],

  /* 학력 */
  education: [
    { when: "2024.08 — 2025.05",
      what: { en: "Fashion Institute of Technology (FIT), New York — A.A.S. in Advertising and Marketing Communications · Dean's List",
              ko: "Fashion Institute of Technology (FIT) — Advertising and Marketing Communications (AAS) 졸업 · Dean's List" } },
    { when: "2022.01 — 2022.12",
      what: { en: "State University of New York at Oswego — Exchange student, one year",
              ko: "State University of New York at Oswego — 교환학생 1년 수료" } },
    { when: "2019.03 — 2023.08",
      what: { en: "Keimyung University — Bachelor's in Fashion Marketing",
              ko: "계명대학교 — 패션마케팅 전공 학사 졸업" } },
  ],

  /* 언어 — 왼쪽 이름(라벨), 오른쪽 수준, 그 아래 근거 (notes 는 없어도 됩니다)
     영어 · 한국어 문장은 직역이 아니라 각 언어에서 자연스러운 이력서 표현으로 씁니다.
     (예: OPIc 은 한국 시험이라 영어 쪽에만 "최고 등급" 설명을 붙였습니다) */
  languages: [
    { name: "Korean", level: { en: "Native", ko: "모국어" } },
    { name: "English",
      level: { en: "Fluent", ko: "비즈니스 영어 능통" },
      notes: [
        { en: "About two and a half years in the US — studied and worked in New York",
          ko: "미국 약 2년 반 거주 — 뉴욕에서 학업 및 실무 경험" },
        { en: "English as a working language with global headquarters and partners",
          ko: "글로벌 본사·파트너사와의 업무 커뮤니케이션을 영어로 직접 진행" },
        { en: "OPIc AL, the highest grade (2026.09)",
          ko: "OPIc AL (2026.09)" },
      ] },
  ],

  /* 자격 · 툴 */
  skills: [
    { when: "Certification", what: "MOS Master 2016 (Excel Expert, Word Expert, PowerPoint, Access) · Microsoft · 2024.03" },
    { when: "Tools", what: "Canva, Adobe Illustrator, CapCut, Microsoft Office, Google Workspace" },
  ],

  portrait: "assets/img/portrait.jpg",
  portraitTone: "#e3e2de",   // 사진 배경색 — 사진이 뜨기 전 잠깐 보이는 색
};
