export const heroData = {
  title: "< SOHEE />",
  subtitle: "/* UI/UX Web Design · Publishing */",
  actions: [
    { label: "Project", to: "/#featured" },
    { label: "Publishing", to: "/publishing-cases" },
  ],
};

export const marqueeItems = [
  "UI/UX WEB DESIGN",
  "HTML5 · CSS3 · SCSS",
  "SEMANTIC MARKUP",
  "RESPONSIVE WEB",
  "BEM ARCHITECTURE",
  "JQUERY INTERACTION",
  "CROSS BROWSING",
  "WEB ACCESSIBILITY",
];

export const aboutData = {
  profile: {
    image: `${import.meta.env.BASE_URL}img/sohee-profile.png`,
    imageAlt: "한소희 증명사진",
    name: "한소희 (1999/03/04)",
    role: "UI/UX Design · Publishing",
  },
  skills: [
    "UI/UX 웹 · 앱 디자인",
    "HTML5/CSS3/SCSS 기반 웹 UI 마크업 구현 및 퍼블리싱",
    "jQuery 기반 인터랙션 구현",
    "반응형 대응",
  ],
  career: [
    {
      period: "2023 / 02 / 08 ~ 2026 / 02 / 28",
      title: "주식회사 플렉시즈 - UI/UX 디자인 및 퍼블리싱",
    },
  ],
  qualifications: [
    {
      period: "2023 / 07 / 05",
      title: "웹디자인개발기능사 취득",
    },
  ],
  educations: [
    {
      period: "2022 / 03 / 23 ~ 2022 / 07 / 29",
      title:
        "[디지털 디자인] 스마트-UI/UX 반응형 웹디자인/웹퍼블리셔 (디자인&코딩) 양성 A",
    },
    {
      period: "2021 / 06 / 15 ~ 2021 / 07 / 27",
      title: "포토샵(Photoshop CS5) 향상과정",
    },
    {
      period: "2021 / 10 / 20 ~ 2021 / 12 / 01",
      title: "사무자동화 엑셀(2016)프로그램 활용",
    },
    {
      period: "2018 / 02 / 28 ~ 2021 / 02 / 16",
      title: "대림대학교 - 컴퓨터소프트웨어전공",
    },
  ],
  stats: [
    {
      target: 3,
      suffix: "+",
      padZero: true,
      label: "Years Experience",
      sub: "2023.02 ~ 2026.02 실무 경력",
    },
    {
      target: 8,
      suffix: "",
      padZero: true,
      label: "Service Projects",
      sub: "웹·앱 서비스 및 공공기관 구축",
    },
    {
      target: 150,
      suffix: "+",
      padZero: false,
      label: "UI Pages Built",
      sub: "반응형 웹·앱·관리자 화면 구현",
    },
    {
      target: 100,
      suffix: "%",
      padZero: false,
      label: "Semantic & Responsive",
      sub: "라이브러리 의존 없는 직접 마크업",
    },
  ],
};

export const featuredProjects = [
  {
    slug: "chiikawa",
    to: "/project/chiikawa",
    image: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-thumb.png`,
    alt: "먼작귀 포켓 일기장 웹 화면",
    number: "01 / WEB",
    title: "먼작귀 포켓 일기장(바이브 코딩)",
    description: "바이브코딩(AI)을 활용한 먼작귀컨셉의 private한 포켓 일기장",
  },
  {
    slug: "mdem",
    to: "/project/mdem",
    image: `${import.meta.env.BASE_URL}img/port-folio__mdem-thumb.png`,
    alt: "메종드엠 의원 글로벌 서비스 화면",
    number: "01 / GLOBAL WEB",
    title: "메종드엠 의원",
    description: "글로벌 예약 시스템과 다국어 반응형 웹",
  },
  {
    slug: "id",
    to: "/project/id",
    image: `${import.meta.env.BASE_URL}img/port-folio__id-thumb.png`,
    alt: "아이디병원 글로벌 서비스 화면",
    number: "03 / GLOBAL WEB",
    title: "아이디병원",
    description: "다국어 콘텐츠와 예약 흐름을 담은 글로벌 웹",
  },
];

export const webAppProjects = [
  {
    slug: "mdem",
    to: "/project/mdem",
    title: "메종드엠 의원 (Global)",
    image: `${import.meta.env.BASE_URL}img/port-folio__mdem-thumb.png1`,
    alt: "메종드엠 의원",
    caption: "메종드엠 의원",
    type: "WEB",
    summary: "글로벌 시술 예약 시스템 및 웹 콘텐츠 페이지 구축",
  },
  {
    slug: "id",
    to: "/project/id",
    title: "아이디병원 (Global)",
    image: `${import.meta.env.BASE_URL}img/port-folio__id-thumb.png`,
    alt: "아이디병원",
    caption: "아이디 병원",
    type: "WEB",
    summary: "글로벌 시술 예약 시스템 및 웹 콘텐츠 페이지 구축",
  },
  {
    slug: "motionup",
    to: "/project/motionup",
    title: "모션업",
    image: `${import.meta.env.BASE_URL}img/port-folio__motionup-thumb.png`,
    alt: "모션업",
    caption: "모션업",
    type: "WEB",
    summary: "비대면 수영 강좌 플랫폼 웹",
  },
  {
    slug: "righthand",
    to: "/project/righthand",
    title: "오른손",
    image: `${import.meta.env.BASE_URL}img/port-folio__righthand-thumb.png`,
    alt: "오른손",
    caption: "오른손",
    type: "APP, WEB",
    summary: "요양병원매칭, 요양신청서 대리 접수 플랫폼",
  },
  {
    slug: "carehospi",
    to: "/project/carehospi",
    title: "CARE HOSPI (Global)",
    image: `${import.meta.env.BASE_URL}img/port-folio__carehospi-thumb.png`,
    alt: "CARE HOSPI",
    caption: "CARE HOSPI",
    type: "WEB",
    summary: "외국인 성형관광 사후관리 플랫폼",
  },
  {
    slug: "blingtalk",
    to: "/project/blingtalk",
    title: "블링톡",
    image: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-thumb.png`,
    alt: "블링톡",
    caption: "블링톡",
    type: "APP, WEB",
    summary: "피부과·성형외과 예약 및 커뮤니티 플랫폼",
  },
];

export const publicProjects = [
  {
    slug: "energy",
    to: "/project/energy",
    title: "에너지공단",
    image: `${import.meta.env.BASE_URL}img/port-folio__energy-thumb.png`,
    alt: "에너지공단",
    caption: "에너지공단",
    type: "WEB",
    summary: "시스템 문의 게시판 구축",
  },
  {
    slug: "komipo",
    to: "/project/komipo",
    title: "중부발전",
    image: `${import.meta.env.BASE_URL}img/port-folio__komipo-thumb.png`,
    alt: "중부발전",
    caption: "중부발전",
    type: "WEB",
    summary: "신재생에너지 태양광 풍력 발전량 예측 페이지 구축",
  },
];

export const sideProjects = [
  {
    slug: "chiikawa",
    to: "/project/chiikawa",
    title: "먼작귀 포켓 일기장",
    image: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-thumb.png`,
    alt: "먼작귀포켓일기장",
    caption: "먼작귀포켓일기장",
    type: "WEB",
    summary: "먼작귀 포켓 일기장 바이브 코딩",
  },
];
