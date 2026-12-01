export const projectDetailsData = {
  mdem: {
    slug: "mdem",
    pageTitle: "한소희 | 메종드엠 대표 프로젝트",
    isCaseStudy: true,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__mdem-main.png`,
    mainImageAlt: "메종드엠 의원 메인 화면",
    name: "메종드엠 의원 (WEB)",
    period: "2025.06.11 — 2026.02.19",
    subtitle: "글로벌 시술 예약 시스템 및 웹 콘텐츠 페이지 구축",
    externalUrl: {
      href: "https://global-mdem.com/",
      label: "global-mdem.com",
    },
    specs: [
      { label: "· 담당 업무", value: "웹디자인, 퍼블리싱(반응형)" },
      {
        label: "· 주요 작업",
        value:
          "웹페이지 약 8개 디자인 및 반응형 퍼블리싱 · 4개국 언어별 텍스트 적용",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "HTML, SCSS, CSS, JS, jQuery" },
      { label: "· 디자인 툴", value: "Figma, Photoshop, Illustrator" },
    ],
    comment: [
      "글로벌 유저를 위한 시술 예약 시스템과 콘텐츠 페이지를 구축한 프로젝트입니다. 사용자 UI/UX 디자인과 관리자 시스템의 디자인·퍼블리싱을 함께 담당했으며, 시술 상세 페이지는 반복 활용 가능한 공통 구조로 구성했습니다.",
    ],
    sections: [
      {
        number: "01 / DESIGN ANALYSIS & HTML",
        title:
          "시안을 먼저 그룹화하고, 그 안의 역할에 맞춰 HTML 구조를 설계합니다.",
        lead: "Tailwind·Bootstrap 같은 UI 라이브러리를 사용하지 않고 시안의 UI를 직접 구현했습니다. 화면을 만들기 전 반복 단위와 의미 단위로 나누고, 이후 태그와 클래스 구조를 결정했습니다.",
        checklist: [
          {
            num: "01",
            text: "시안에서 함께 움직이거나 같은 목적을 가진 요소를 기준으로 그룹화합니다.",
          },
          {
            num: "02",
            text: "그룹화된 요소의 의미와 기능을 보고 시맨틱 태그와 일반 태그를 선택합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 01",
                description:
                  "이 부분은 시안을 보고 화면을 어떻게 1차 그룹화했는지 이미지와 함께 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 02",
                description:
                  "이 부분은 반복 영역과 공통 UI를 어떻게 나눴는지 이미지와 함께 채워 넣으세요.",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 03",
                description:
                  "이 부분은 그룹화한 뒤 선택한 시맨틱 태그와 일반 태그의 이유를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "02 / STYLE & CLASS NAME",
        title:
          "비슷한 화면은 다시 쓸 수 있도록, 클래스 이름부터 범용적으로 설계합니다.",
        detailCards: [
          {
            title: "CSS 재사용",
            description:
              "비슷한 레이아웃을 가진 페이지에는 특정 화면에만 묶이지 않는 클래스명을 사용해 스타일을 재사용합니다.",
          },
          {
            title: "BEM 네이밍",
            description:
              "블록·요소·상태의 관계가 이름에서 읽히도록 BEM 방식으로 작성해 가독성과 계층 구조를 유지합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 04",
                description:
                  "이 부분은 재사용한 클래스 또는 BEM 네이밍 사례 이미지를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "03 / INTERACTION & CUSTOM UI",
        title:
          "이벤트 바인딩과 기능 로직을 나누어, 동작도 유지보수할 수 있게 만듭니다.",
        lead: "여러 페이지에서 쓰이거나 다시 쓰일 가능성이 있는 UI는 같은 역할의 클래스명을 유지하고, 외부 JavaScript 파일에서 동작을 관리합니다.",
        checklist: [
          {
            num: "01",
            text: "공통으로 쓰이는 UI는 역할이 드러나는 동일한 클래스명으로 연결합니다.",
          },
          {
            num: "02",
            text: "이벤트 바인딩 대상에는 <code>js-</code> 접두사를 사용해 스타일 클래스와 구분합니다.",
          },
          {
            num: "03",
            text: "이벤트 처리와 기능 로직을 함수로 분리해 독립성과 재사용성을 높입니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 05",
                description:
                  "이 부분은 여러 페이지에서 공통으로 쓴 UI와 클래스명 사례를 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 06",
                description:
                  "이 부분은 <code>js-</code> 접두사로 이벤트 대상을 구분한 사례를 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 07",
                description:
                  "이 부분은 이벤트 처리와 함수 로직을 분리한 JavaScript 사례를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "04 / RESPONSIVE & ACCESSIBILITY",
        title:
          "화면 크기와 사용 환경이 달라져도, 같은 목적의 UI를 제공하도록 점검합니다.",
        lead: "미디어 쿼리로 화면 구조와 요소 크기를 조정하고, 이미지 대체 텍스트와 웹 표준을 점검합니다. 크로스브라우징 과정에서 확인한 내용은 프로젝트별로 기록합니다.",
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 08",
                description:
                  "이 부분은 노트북 또는 태블릿 가로 화면의 반응형 비교 이미지를 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 09",
                description:
                  "이 부분은 태블릿 세로 또는 모바일 가로 화면의 반응형 비교 이미지를 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 10",
                description:
                  "이 부분은 모바일 세로 화면의 반응형 비교 이미지를 넣으세요.",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 11",
                description:
                  "이 부분은 alt 텍스트·웹 표준·브라우저 확인 사례를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
    ],
    sliders: [
      {
        id: "mobile",
        title: "최종 구현 결과 · 모바일",
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-mobile-01.png`,
            alt: "메종드엠 모바일 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-mobile-02.png`,
            alt: "메종드엠 모바일 구현 화면 02",
          },
        ],
      },
      {
        id: "desktop",
        title: "최종 구현 결과 · 데스크탑",
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-01.png`,
            alt: "메종드엠 데스크탑 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-02.png`,
            alt: "메종드엠 데스크탑 구현 화면 02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-03.png`,
            alt: "메종드엠 데스크탑 구현 화면 03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-04.png`,
            alt: "메종드엠 데스크탑 구현 화면 04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-05.png`,
            alt: "메종드엠 데스크탑 구현 화면 05",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-06.png`,
            alt: "메종드엠 데스크탑 구현 화면 06",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-07.png`,
            alt: "메종드엠 데스크탑 구현 화면 07",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-cust-web-08.png`,
            alt: "메종드엠 데스크탑 구현 화면 08",
          },
        ],
      },
      {
        id: "banner",
        title: "최종 구현 결과 · 메인 배너",
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-10-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-10-kor.png`,
            alt: "메종드엠 국문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-12-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-12-kor.png`,
            alt: "메종드엠 국문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-density-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-density-kor.png`,
            alt: "메종드엠 국문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-membership-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-membership-kor.png`,
            alt: "메종드엠 국문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-pre-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-pre-kor.png`,
            alt: "메종드엠 국문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-year-eng.png`,
            alt: "메종드엠 영문 배너",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__mdem-banner-year-kor.png`,
            alt: "메종드엠 국문 배너",
          },
        ],
      },
    ],
    issues: [
      {
        heading: "해결한 문제 · 이슈",
        body: "이 부분은 구현 중 발생한 문제, 원인, 해결 과정을 채워 넣으세요.",
      },
      {
        heading: "개선 사항 · 다음 시도",
        body: "이 부분은 이후 개선하고 싶은 점이나 다음 작업에서 적용할 기준을 채워 넣으세요.",
      },
    ],
    nextLinks: [
      { label: "퍼블리싱 업무 방식 보기", to: "/publishing-cases" },
      { label: "대표 프로젝트 목록으로", to: "/#featured" },
    ],
  },

  motionup: {
    slug: "motionup",
    pageTitle: "한소희 | 모션업 대표 프로젝트",
    isCaseStudy: true,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__motionup-main.png`,
    mainImageAlt: "모션업 메인 화면",
    name: "모션업 (WEB)",
    period: "2025.07.08 — 2025.12.01",
    subtitle: "비대면 수영 강좌 플랫폼 웹",
    specs: [
      { label: "· 담당 업무", value: "웹디자인, 퍼블리싱" },
      { label: "· 주요 작업", value: "웹페이지 약 44개 디자인 및 퍼블리싱" },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "HTML, SCSS, CSS, JS, jQuery" },
      { label: "· 디자인 툴", value: "Figma" },
    ],
    comment: [
      "비대면 환경에서 수영 강좌를 진행할 수 있는 웹 기반 플랫폼입니다. 일반 사용자와 강사 환경을 구분하고, 모바일 해상도를 기준으로 UI/UX 디자인과 웹 퍼블리싱을 진행했습니다.",
    ],
    sections: [
      {
        number: "01 / DESIGN ANALYSIS & HTML",
        title:
          "시안을 먼저 그룹화하고, 그 안의 역할에 맞춰 HTML 구조를 설계합니다.",
        lead: "Tailwind·Bootstrap 같은 UI 라이브러리를 사용하지 않고 시안의 UI를 직접 구현했습니다. 화면을 만들기 전 반복 단위와 의미 단위로 나누고, 이후 태그와 클래스 구조를 결정했습니다.",
        checklist: [
          {
            num: "01",
            text: "시안에서 함께 움직이거나 같은 목적을 가진 요소를 기준으로 그룹화합니다.",
          },
          {
            num: "02",
            text: "그룹화된 요소의 의미와 기능을 보고 시맨틱 태그와 일반 태그를 선택합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 01",
                description:
                  "이 부분은 시안을 보고 화면을 어떻게 1차 그룹화했는지 이미지와 함께 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 02",
                description:
                  "이 부분은 반복 영역과 공통 UI를 어떻게 나눴는지 이미지와 함께 채워 넣으세요.",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 03",
                description:
                  "이 부분은 그룹화한 뒤 선택한 시맨틱 태그와 일반 태그의 이유를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "02 / STYLE & CLASS NAME",
        title:
          "비슷한 화면은 다시 쓸 수 있도록, 클래스 이름부터 범용적으로 설계합니다.",
        detailCards: [
          {
            title: "CSS 재사용",
            description:
              "비슷한 레이아웃을 가진 페이지에는 특정 화면에만 묶이지 않는 클래스명을 사용해 스타일을 재사용합니다.",
          },
          {
            title: "BEM 네이밍",
            description:
              "블록·요소·상태의 관계가 이름에서 읽히도록 BEM 방식으로 작성해 가독성과 계층 구조를 유지합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 04",
                description:
                  "이 부분은 재사용한 클래스 또는 BEM 네이밍 사례 이미지를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "03 / INTERACTION & CUSTOM UI",
        title:
          "이벤트 바인딩과 기능 로직을 나누어, 동작도 유지보수할 수 있게 만듭니다.",
        lead: "여러 페이지에서 쓰이거나 다시 쓰일 가능성이 있는 UI는 같은 역할의 클래스명을 유지하고, 외부 JavaScript 파일에서 동작을 관리합니다.",
        checklist: [
          {
            num: "01",
            text: "공통으로 쓰이는 UI는 역할이 드러나는 동일한 클래스명으로 연결합니다.",
          },
          {
            num: "02",
            text: "이벤트 바인딩 대상에는 <code>js-</code> 접두사를 사용해 스타일 클래스와 구분합니다.",
          },
          {
            num: "03",
            text: "이벤트 처리와 기능 로직을 함수로 분리해 독립성과 재사용성을 높입니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 05",
                description:
                  "이 부분은 여러 페이지에서 공통으로 쓴 UI와 클래스명 사례를 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 06",
                description:
                  "이 부분은 <code>js-</code> 접두사로 이벤트 대상을 구분한 사례를 채워 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 07",
                description:
                  "이 부분은 이벤트 처리와 함수 로직을 분리한 JavaScript 사례를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
      {
        number: "04 / RESPONSIVE & ACCESSIBILITY",
        title:
          "화면 크기와 사용 환경이 달라져도, 같은 목적의 UI를 제공하도록 점검합니다.",
        lead: "미디어 쿼리로 화면 구조와 요소 크기를 조정하고, 이미지 대체 텍스트와 웹 표준을 점검합니다. 크로스브라우징 과정에서 확인한 내용은 프로젝트별로 기록합니다.",
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 08",
                description:
                  "이 부분은 노트북 또는 태블릿 가로 화면의 반응형 비교 이미지를 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 09",
                description:
                  "이 부분은 태블릿 세로 또는 모바일 가로 화면의 반응형 비교 이미지를 넣으세요.",
              },
              {
                type: "placeholder",
                label: "IMAGE 10",
                description:
                  "이 부분은 모바일 세로 화면의 반응형 비교 이미지를 넣으세요.",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "placeholder",
                label: "IMAGE 11",
                description:
                  "이 부분은 alt 텍스트·웹 표준·브라우저 확인 사례를 채워 넣으세요.",
              },
            ],
          },
        ],
      },
    ],
    sliders: [
      {
        id: "cust-mobile",
        title: "최종 구현 결과 · 사용자 모바일 화면",
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__motionup-cust-mobile-01.png`,
            alt: "모션업 사용자 모바일 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__motionup-cust-mobile-02.png`,
            alt: "모션업 사용자 모바일 구현 화면 02",
          },
        ],
      },
      {
        id: "coach-mobile",
        title: "최종 구현 결과 · 강사 모바일 화면",
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__motionup-coach-mobile-01.png`,
            alt: "모션업 강사 모바일 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__motionup-coach-mobile-02.png`,
            alt: "모션업 강사 모바일 구현 화면 02",
          },
        ],
      },
    ],
    issues: [
      {
        heading: "해결한 문제 · 이슈",
        body: "이 부분은 구현 중 발생한 문제, 원인, 해결 과정을 채워 넣으세요.",
      },
      {
        heading: "개선 사항 · 다음 시도",
        body: "이 부분은 이후 개선하고 싶은 점이나 다음 작업에서 적용할 기준을 채워 넣으세요.",
      },
    ],
    nextLinks: [
      { label: "퍼블리싱 업무 방식 보기", to: "/publishing-cases" },
      { label: "대표 프로젝트 목록으로", to: "/#featured" },
    ],
  },

  id: {
    slug: "id",
    pageTitle: "한소희 | 아이디병원 대표 프로젝트",
    isCaseStudy: true,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__id-main.png`,
    mainImageAlt: "아이디병원 메인 화면",
    name: "아이디병원 (WEB)",
    period: "2024.08.02 — 2025.08.02",
    subtitle: "글로벌 시술 예약 시스템 및 웹 콘텐츠 페이지 구축",
    specs: [
      { label: "· 담당 업무", value: "퍼블리싱(반응형)" },
      {
        label: "· 주요 작업",
        value:
          "웹페이지 약 35개 퍼블리싱 · 6개국 언어별 콘텐츠 적용\n미국 이벤트 약 9개 · 일본 이벤트 약 9개 · 대만 이벤트 약 5개",
      },
      { label: "· 참여도", value: "퍼블리싱 100%" },
      { label: "· 기술 스택", value: "HTML, SCSS, CSS, JS, jQuery" },
    ],
    comment: [
      "글로벌 유저를 위한 시술 예약 시스템과 콘텐츠 페이지를 구축한 프로젝트입니다. 시술 상세 페이지는 텍스트와 이미지를 분리한 시맨틱 마크업으로 구현하고, 다양한 디바이스 환경에 맞춰 반응형으로 작업했습니다.",
    ],
    sections: [
      {
        number: "01 / DESIGN ANALYSIS & HTML",
        title: "시안을 먼저 그룹화하고, 그 안의 역할에 맞춰 HTML 구조를 설계",
        lead: "Tailwind·Bootstrap 같은 UI 라이브러리를 사용하지 않고, 전달받은 시안의 레이아웃과 UI를 그대로 구현해야 했습니다. 본격적인 마크업에 앞서 화면을 구성하는 요소를 기능과 역할에 따라 세분화하고, 반복되는 UI는 별도의 블록 단위로 구분했습니다.",
        checklist: [
          {
            num: "01",
            text: "시안 분석 후 UI 요소를 독립적인 블록 단위로 세분화",
          },
          {
            num: "02",
            text: "그룹화된 요소의 의미와 기능을 보고 시맨틱 태그 및 일반 태그를 선택합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "image",
                label: "퍼블리싱 시안 세분화 하기 전",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-01.png`,
                alt: "아이디병원 예약페이지 시안 퍼블리싱 세분화 하기 전",
              },
              {
                type: "image",
                label: "시안을 블록 단위로 세분화 작업 후",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-02.png`,
                alt: "아이디병원 예약페이지 블록 단위로 세분화 작업 후",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "시멘틱 태그 ul 사용",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-03.png`,
                alt: "아이디병원 예약페이지 시술 카테고리 UI와 태그 작업",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "시멘틱 태그 ul 사용",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-04.png`,
                alt: "아이디병원 예약페이지 시술 항목 UI와 태그 작업",
              },
            ],
          },
        ],
      },
      {
        number: "02 / STYLE & CLASS NAME",
        title: "비슷한 UI는 다시 쓸 수 있도록, 클래스 이름부터 범용적으로 설계",
        detailCards: [
          {
            title: "CSS 재사용",
            description:
              "비슷한 레이아웃을 가진 페이지에는 특정 화면에만 묶이지 않는 클래스명을 사용해 스타일을 재사용합니다.",
          },
          {
            title: "BEM 네이밍",
            description:
              "블록·요소·상태의 관계가 이름에서 읽히도록 BEM 방식으로 작성해 가독성과 계층 구조를 유지합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "서로 다른 페이지에서 재사용중인 클래스명과 SCSS파일",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-05.png`,
                alt: "서로 다른 페이지에서 동일한 클래스명과 scss파일 사용",
              },
            ],
          },
        ],
      },
      {
        number: "03 / INTERACTION",
        title: "JS 인터렉션 코드는 기능단위로 파일을 생성하여 관리",
        lead: "<code>datepicker.js</code>, <code>swiper.js</code>, <code>messenger.js</code>처럼 기능단위로 파일을 분리하여 코드의 재사용성을 높이고, 유지보수가 용이하도록 구성하였습니다.",
        checklist: [
          {
            num: "01",
            text: "재사용이 높은 코드는 함수로 만들어 호출하는 형태로 구현합니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "재사용을 위해 함수로 작성한 코드",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-re.png`,
                alt: "함수로 작성한 js 코드",
              },
            ],
          },
        ],
      },
      {
        number: "03-2 / INTERACTION",
        title: "디바이스 사이즈에 맞춰 GNB를 각각 다른 방식으로 제어",
        detailCards: [
          {
            title: "PC 메뉴",
            description:
              "CSS hover만으로는 내부 스크롤에 가려지는 중메뉴 문제가 있어, <code>jQuery mouseenter</code> 이벤트와 클래스 제어로 메뉴를 노출했습니다.",
          },
          {
            title: "모바일 메뉴",
            description:
              "대메뉴 클릭 시 연결된 중메뉴로 이동하고, 중메뉴 스크롤 위치에 따라 현재 대메뉴가 활성화되도록 구현했습니다.",
          },
        ],
        mediaBlocks: [
          {
            layout: "two",
            items: [
              {
                type: "video",
                label: "PC사이즈",
                src: `${import.meta.env.BASE_URL}video/아이디병원피씨네비게이션.mp4`,
                ariaLabel: "PC GNB 동작 영상",
                fallbackText:
                  "PC GNB 동작 시연 (데스크탑 마우스오버 중메뉴 제어)",
              },
              {
                type: "video",
                label: "Mobile사이즈",
                src: `${import.meta.env.BASE_URL}video/아이디병원모바일네비게이션.mp4`,
                ariaLabel: "모바일 GNB 동작 영상",
                fallbackText: "모바일 GNB 동작 시연",
              },
            ],
          },
        ],
      },
      {
        number: "04 / RESPONSIVE & ACCESSIBILITY",
        title:
          "화면 크기와 사용 환경이 달라져도, 동일한 UI를 제공하도록 크로스브라우징 테스트",
        lead: "미디어 쿼리로 화면 구조와 요소 크기를 조정하고, 이미지 대체 텍스트와 웹 표준을 점검합니다. 크로스브라우징 과정에서 확인한 내용은 프로젝트별로 기록합니다.",
        mediaBlocks: [
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "반응형 PC사이즈",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-pc.png`,
                alt: "아이디병원 메인페이지 PC사이즈",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "반응형 TAB과 MOBILE사이즈",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-tabMob.png`,
                alt: "아이디병원 메인페이지 TAB, MOBILE사이즈",
              },
            ],
          },
          {
            layout: "one",
            items: [
              {
                type: "image",
                label: "이미지 대체텍스트 적용",
                src: `${import.meta.env.BASE_URL}img/port-folio__id-desc-alt.png`,
                alt: "대체텍스트 적용",
              },
            ],
          },
        ],
      },
    ],
    sliders: [
      {
        id: "mobile",
        title: "최종 구현 결과 · 모바일",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-mobile-01.png`,
            alt: "아이디병원 모바일 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-mobile-02.png`,
            alt: "아이디병원 모바일 구현 화면 02",
          },
        ],
      },
      {
        id: "desktop",
        title: "최종 구현 결과 · 데스크탑",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-01.png`,
            alt: "아이디병원 데스크탑 구현 화면 01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-02.png`,
            alt: "아이디병원 데스크탑 구현 화면 02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-03.png`,
            alt: "아이디병원 데스크탑 구현 화면 03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-04.png`,
            alt: "아이디병원 데스크탑 구현 화면 04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-05.png`,
            alt: "아이디병원 데스크탑 구현 화면 05",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-06.png`,
            alt: "아이디병원 데스크탑 구현 화면 06",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-07.png`,
            alt: "아이디병원 데스크탑 구현 화면 07",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__id-cust-web-08.png`,
            alt: "아이디병원 데스크탑 구현 화면 08",
          },
        ],
      },
    ],
    issues: [
      {
        heading: "해결한 문제 · 이슈",
        subHeading: "기능에 맞춘 태그 개선",
        body: "jQuery UI Datepicker가 생성하는 월 이동 링크를 분석해, 페이지 이동이 아닌 제어 기능에 맞게 <code>button</code> 요소로 수정했습니다. 기존 클래스와 동작은 유지했습니다.",
        image: {
          src: `${import.meta.env.BASE_URL}img/아이디병원-제이쿼리button태그.png`,
          alt: "Datepicker의 월 이동 요소를 button 태그로 개선한 코드",
        },
      },
      {
        heading: "개선 사항 · 다음 시도",
        subHeading: "SCSS 폴더 구조 세분화 및 JS 이벤트 바인딩·기능 로직 분리",
        body: "대규모 프로젝트를 지속적으로 유지보수하면서 여러 페이지에서 중복으로 사용되는 스타일이 많다는 점을 확인했습니다. 이를 개선하기 위해 SCSS 폴더를 base, components, pages로 세분화하고, 공통 스타일과 페이지별 스타일을 구분하여 관리한다면 코드 재사용성과 유지보수 효율을 높일 수 있다고 생각합니다. JavaScript 역시 이벤트 바인딩과 기능 로직을 분리하고, 기능별로 함수를 구성하여 작성한다면 수정이 필요한 부분을 빠르게 파악할 수 있습니다. 또한 공통 기능을 재사용할 수 있어 코드 관리와 유지보수 효율을 높일 수 있다고 생각합니다.",
      },
    ],
    nextLinks: [
      { label: "퍼블리싱 업무 방식 보기", to: "/publishing-cases" },
      { label: "대표 프로젝트 목록으로", to: "/#featured" },
    ],
  },

  righthand: {
    slug: "righthand",
    pageTitle: "오른손 프로젝트",
    isCaseStudy: false,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__righthand-main.png`,
    mainImageAlt: "오른손 메인 이미지",
    name: "오른손 (APP, WEB)",
    period: "(2023/02/08 ~ 2023/07/31)",
    subtitle: "요양병원매칭, 요양신청서 대리 접수 플랫폼",
    specs: [
      { label: "· 담당 업무", value: "웹·앱 디자인, 퍼블리싱(반응형)" },
      {
        label: "· 주요 작업",
        value:
          "사용자 앱 화면 약 67개 디자인 및 일부 웹뷰 화면 퍼블리싱 / 사용자 웹 페이지 약 30개 디자인 및 퍼블리싱 / 앱등록 스크린샷 디자인 약 9개",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 85%" },
      { label: "· 기술 스택", value: "html, scss, css, js, Jquery" },
      { label: "· 디자인 툴", value: "Figma, illustrator" },
    ],
    comment: [
      "요양신청서 대리접수 및 등급에 맞춰 요양 병원 매칭까지 이르는 일련의 과정을 쉽게 이용할 수 있게 만든 프로젝트입니다.",
      "다양한 디바이스 환경을 아우르는 APP과 WEB의 UI/UX 디자인을 전담하여 수행했습니다. 앱스토어 및 구글 플레이 등록을 위한 마케팅 스크린샷 리소스는 일러스트레이터를 활용하여 서비스의 핵심 기능을 한눈에 파악할 수 있도록 시각화했습니다.",
      "퍼블리싱 영역에서는 앱 내부에 하이브리드 기능을 위한 웹뷰 페이지를 마크업했으며, 별도의 웹은 일반 사용자, 병원, 요양보호사 3개로 타겟을 나누어 웹 퍼블리싱을 진행했습니다.",
    ],
    sliders: [
      {
        id: "app",
        title: "앱디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-app-01.png`,
            alt: "오른손 앱 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-app-02.png`,
            alt: "오른손 앱 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-app-03.png`,
            alt: "오른손 앱 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-app-04.png`,
            alt: "오른손 앱 스크린샷04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-app-05.png`,
            alt: "오른손 앱 스크린샷05",
          },
        ],
      },
      {
        id: "web",
        title: "웹디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-web-01.png`,
            alt: "오른손 웹 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-web-02.png`,
            alt: "오른손 웹 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-web-03.png`,
            alt: "오른손 웹 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-web-04.png`,
            alt: "오른손 웹 스크린샷04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-web-05.png`,
            alt: "오른손 웹 스크린샷05",
          },
        ],
      },
      {
        id: "screen",
        title: "앱 등록 미리보기 스크린샷 디자인",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-screen-01.png`,
            alt: "오른손 앱 등록 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-screen-02.png`,
            alt: "오른손 앱 등록 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__righthand-screen-03.png`,
            alt: "오른손 앱 등록 스크린샷03",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "다음 프로젝트 · CARE HOSPI", to: "/project/carehospi" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },

  carehospi: {
    slug: "carehospi",
    pageTitle: "CAREHOSPI 프로젝트",
    isCaseStudy: false,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__carehospi-main.png`,
    mainImageAlt: "케어호스피 메인 이미지",
    name: "CARE HOSPI (Solution, WEB)",
    period: "(2024/03/01 ~ 2024/06/28)",
    subtitle: "외국인 성형관광 사후관리 플랫폼",
    specs: [
      {
        label: "· 담당 업무",
        value: "웹 디자인(병원 관리자, 사용자), 퍼블리싱",
      },
      {
        label: "· 주요 작업",
        value:
          "병원 관리자 페이지 약 11개 디자인 및 퍼블리싱 / 사용자 모바일 앱 디자인 약 12개",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "html, css, js, Jquery" },
      { label: "· 디자인 툴", value: "Figma" },
    ],
    comment: [
      "글로벌 환자를 유치하는 피부과 및 성형외과 대상의 B2B 영업 및 제안을 목적으로 진행된 메디컬 플랫폼 구축 프로젝트입니다.",
      "다국적 환자가 이용하는 모바일 환경 중심의 사용자페이지와 현업 병원 코디네이터가 사용하는 관리자 페이지 전체의 UI/UX 디자인 및 웹 퍼블리싱 전 과정을 전담하여 진행했습니다.",
      "사용자페이지는 글로벌유저가 본인의 사후관리를 직관적으로 이용할 수 있는 UX로 설계했습니다. 관리자페이지는 사후관리 데이터와 QnA상담내용을 신속하게 처리할 수 있도록 직관적인 UX와 작업 효율성을 높일 수 있는 방향으로 작업했습니다.",
    ],
    sliders: [
      {
        id: "mobile",
        title: "모바일 웹 디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-mobile-01.png`,
            alt: "케어호스피 모바일 웹 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-mobile-02.png`,
            alt: "케어호스피 모바일 웹 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-mobile-03.png`,
            alt: "케어호스피 모바일 웹 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-mobile-04.png`,
            alt: "케어호스피 모바일 웹 스크린샷04",
          },
        ],
      },
      {
        id: "admin",
        title: "관리자 웹 디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-01.png`,
            alt: "케어호스피 어드민 웹 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-02.png`,
            alt: "케어호스피 어드민 웹 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-03.png`,
            alt: "케어호스피 어드민 웹 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-04.png`,
            alt: "케어호스피 어드민 웹 스크린샷04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-05.png`,
            alt: "케어호스피 어드민 웹 스크린샷05",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-06.png`,
            alt: "케어호스피 어드민 웹 스크린샷06",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-07.png`,
            alt: "케어호스피 어드민 웹 스크린샷07",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__carehospi-web-08.png`,
            alt: "케어호스피 어드민 웹 스크린샷08",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "다음 프로젝트 · 블링톡", to: "/project/blingtalk" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },

  blingtalk: {
    slug: "blingtalk",
    pageTitle: "Blingtalk 프로젝트",
    isCaseStudy: false,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-main.png`,
    mainImageAlt: "블링톡 메인 이미지",
    name: "블링톡 (Solution, WEB, APP)",
    period: "(2024/01/01 ~ 2024/07/31)",
    subtitle: "피부과·성형외과 예약 및 커뮤니티 플랫폼",
    specs: [
      { label: "· 담당 업무", value: "웹·앱 디자인, 퍼블리싱(반응형)" },
      {
        label: "· 주요 작업",
        value:
          "사용자 앱 디자인 약 40개 / 병원 관리자 페이지 약 7개 디자인 및 퍼블리싱 / 사용자 웹 페이지 약 8개 디자인 및 퍼블리싱 / 앱 등록 스크린샷 디자인 약 5개",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "html, css, js, Jquery" },
      { label: "· 디자인 툴", value: "Figma" },
    ],
    comment: [
      "피부과 및 성형외과 대상의 B2B 영업 및 제안을 목적으로 진행된 시술 예약 플랫폼 구축 프로젝트입니다.",
      "병원 코디네이터가 수많은 예약 및 고객 상담 데이터를 직관적이고 빠르게 처리할 수 있도록 업무 효율성에 초점을 맞춘 관리자 페이지의 UI/UX 디자인과 퍼블리싱을 전담했습니다. 이와 함께 일반 고객이 사용하는 모바일 APP의 UI/UX 디자인을 담당했으며, 개발자가 디자인 시안과 에셋을 확인할 수 있도록 Zeplin을 활용해 공유하며 협업했습니다.",
    ],
    sliders: [
      {
        id: "app",
        title: "앱 디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-app-01.png`,
            alt: "블링톡 앱 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-app-02.png`,
            alt: "블링톡 앱 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-app-03.png`,
            alt: "블링톡 앱 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-app-04.png`,
            alt: "블링톡 앱 스크린샷04",
          },
        ],
      },
      {
        id: "admin",
        title: "관리자 웹 디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-web-01.png`,
            alt: "블링톡 어드민 웹 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-web-02.png`,
            alt: "블링톡 어드민 웹 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-web-03.png`,
            alt: "블링톡 어드민 웹 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-web-04.png`,
            alt: "블링톡 어드민 웹 스크린샷04",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__blingtalk-web-05.png`,
            alt: "블링톡 어드민 웹 스크린샷05",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "다음 프로젝트 · 에너지공단", to: "/project/energy" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },

  energy: {
    slug: "energy",
    pageTitle: "에너지공단 프로젝트",
    isCaseStudy: false,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__energy-main.png`,
    mainImageAlt: "에너지공단 메인 이미지",
    name: "에너지공단 (WEB)",
    period: "(2025/02/11 ~ 2025/03/12)",
    subtitle: "공공기관 시스템 문의 게시판 구축",
    specs: [
      { label: "· 담당 업무", value: "웹 디자인, 퍼블리싱" },
      {
        label: "· 주요 작업",
        value: "사용자 웹 페이지 약 6개 디자인 및 퍼블리싱",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "html, css, js, Jquery" },
      { label: "· 디자인 툴", value: "Figma" },
    ],
    comment: [
      "매수자(일반 사업자), 매도자(발전 사업자)가 사이트를 이용하면서 생기는 시스템 문의를 처리하는 게시판입니다.",
      "문의 케이스는 미답변, 답변, 추가문의, 추가문의의 답변 총4가지 케이스로 디자인 작업을 진행하였습니다.",
    ],
    sliders: [
      {
        id: "web",
        title: "웹디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__energy-web-01.png`,
            alt: "에너지공단 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__energy-web-02.png`,
            alt: "에너지공단 스크린샷02",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "다음 프로젝트 · 중부발전", to: "/project/komipo" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },

  komipo: {
    slug: "komipo",
    pageTitle: "중부발전 프로젝트",
    isCaseStudy: false,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__komipo-main.png`,
    mainImageAlt: "중부발전 메인 이미지",
    name: "중부발전 (WEB)",
    period: "(2023/02/08 ~ 2023/06/30)",
    subtitle: "공기업 사내 신재생에너지(태양광·풍력) 발전량 예측 대시보드 구축",
    specs: [
      { label: "· 담당 업무", value: "웹 디자인, 퍼블리싱" },
      {
        label: "· 주요 작업",
        value: "사내용 웹 페이지 약 3개 디자인 및 퍼블리싱",
      },
      { label: "· 참여도", value: "디자인 100%, 퍼블리싱 100%" },
      { label: "· 기술 스택", value: "html, css, js, Jquery" },
      { label: "· 디자인 툴", value: "Photoshop" },
    ],
    comment: [
      "한국중부발전 사내 직원용 웹페이지로, 태양광·풍력 발전량 예측 및 통계 데이터를 비교·조회할 수 있도록 구축한 대시보드입니다.",
      "상단에는 막대그래프와 하단에는 도표로 대시보드를 구성하였습니다.",
    ],
    sliders: [
      {
        id: "web",
        title: "웹 디자인 화면",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__komipo-web-01.png`,
            alt: "중부발전 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__komipo-web-02.png`,
            alt: "중부발전 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__komipo-web-03.png`,
            alt: "중부발전 스크린샷03",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "대표 프로젝트 · 아이디병원", to: "/project/id" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },
  chiikawa: {
    slug: "chiikawa",
    pageTitle: "먼작귀 포켓 일기장 프로젝트",
    isCaseStudy: true,
    mainImage: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-main.png`,
    mainImageAlt: "먼작귀 포켓 일기장 메인 이미지",
    name: "먼작귀 포켓 일기장 (WEB)",
    period: "2026/11/21 ~ 2026/11/30",
    subtitle: "바이브코딩을 활용한 먼작귀컨셉의 private한 포켓 일기장",
    externalUrl: {
      href: "https://sohee-diary.vercel.app/",
      label: "sohee-diary.vercel.app",
    },
    specs: [
      { label: "· 사용한 바이브 코딩 AI", value: "구글 스튜디오 AI" },
      {
        label: "· 프론트엔드",
        value:
          "React 19, Vite 8, Tailwind CSS v4, Motion, Web Audio API, Canvas API",
      },
      {
        label: "· Auth & Cloud API",
        value:
          "Firebase Authentication, Google Cloud (OAuth 2.0, Google Drive API v3), LocalStorage",
      },
      {
        label: "· Dev & Deploy",
        value: "Node.js / Express (Dev Middleware), Vercel (Production SPA)",
      },
      {
        label: "· 별도 백엔드 DB 없음",
        value:
          "서버에서 데이터를 저장하지 않고, 인증된 클라이언트가 사용자 본인의 Google Drive에 직접 읽고 쓰는 서버리스 아키텍처",
      },
    ],
    comment: [
      "바이브 코딩(구글 스튜디오 AI)를 활용하여 먼작귀 컨셉의 포켓 일기장 개인 일기장 웹을 구현하였습니다.",
      "일기의 경우 개인적인 내용이므로 DB에 보관하기보다 자신의 구글 드라이브에 저장하는 방식으로 아이디어를 생각해냈습니다.",
      "Firebase, google cloud를 연결하였고 무료 웹 호스팅 서비스인 Vercel에 배포하였습니다. 현재 인증된 사용자만 구글 드라이브 이용이 가능하도록 해두었습니다.",
    ],
    sliders: [
      {
        id: "mobile",
        title: "최종 구현 결과 · 모바일 웹",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-mobWeb-01.png`,
            alt: "먼작귀 포켓 일기장 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-mobWeb-02.png`,
            alt: "먼작귀 포켓 일기장 스크린샷02",
          },
        ],
      },
      {
        id: "desktop",
        title: "최종 구현 결과 · 데스크탑",
        zoomable: true,
        slides: [
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-pcWeb-01.png`,
            alt: "먼작귀 포켓 일기장 스크린샷01",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-pcWeb-02.png`,
            alt: "먼작귀 포켓 일기장 스크린샷02",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-pcWeb-03.png`,
            alt: "먼작귀 포켓 일기장 스크린샷03",
          },
          {
            src: `${import.meta.env.BASE_URL}img/port-folio__chiikawa-pcWeb-04.png`,
            alt: "먼작귀 포켓 일기장 스크린샷04",
          },
        ],
      },
    ],
    nextLinks: [
      { label: "대표 프로젝트 · 아이디병원", to: "/project/id" },
      { label: "전체 프로젝트 목록으로", to: "/#projects" },
    ],
  },
};
