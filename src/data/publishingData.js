export const publishingWorkflowItems = [
  {
    id: "workflow-1",
    number: "01",
    title: "시안 분석 및 HTML구조 설계",
    lead: "시안을 보고 나눌 수 있을 만큼 그룹화합니다. 함께 움직이는 요소, 반복되는 요소, 의미가 다른 요소를 나눈 뒤 그에 맞는 시맨틱 태그와 일반 태그를 사용합니다.",
    points: [
      {
        num: "01",
        html: "비슷한 레이아웃을 가진 요소에는 CSS 스타일 재사용을 위해 동일한 클래스명을 사용합니다.",
      },
      {
        num: "02",
        html: "가독성·계층 구조·재사용성을 위해 BEM 방식으로 클래스명을 작성합니다.",
      },
    ],
    placeholder:
      "여기에 시안을 그룹화한 방식, HTML 구조, 태그 선택 사례 이미지를 넣으세요.",
  },
  {
    id: "workflow-2",
    number: "02",
    title: "커스텀UI 설계 방법",
    lead: "모달, 셀렉트박스처럼 여러 페이지에서 사용될 수 있는 UI는 범용적으로 사용할 수 있는 클래스명을 작성합니다. JavaScript 파일은 외부 파일로 분리해 여러 페이지에서 사용할 수 있게 구성합니다.",
    points: [],
    placeholder:
      "여기에 모달·셀렉트박스 등 공통 UI의 마크업 또는 동작 사례 이미지를 넣으세요.",
  },
  {
    id: "workflow-3",
    number: "03",
    title: "JS작성 방법",
    lead: "이벤트 바인딩 대상에는 <code>js-</code> 접두사를 사용해 스타일 클래스와 구분합니다. JavaScript 파일에서는 기능 로직을 함수로 만들고, 이벤트에서는 필요한 함수를 호출하는 방식으로 작성합니다.",
    points: [
      {
        num: "01",
        html: "<code>js-</code> 접두사로 이벤트 대상임을 표시합니다.",
      },
      {
        num: "02",
        html: "Ajax 통신이나 DOM 로드 후 추가되는 인터랙션 요소에는 <br /><code>$(document).on('click', '.js-button', ...)</code>과 같은 이벤트 위임 방식을 사용합니다.",
      },
      {
        num: "03",
        html: "비슷한 기능끼리 JavaScript 파일을 나눠 관리합니다.",
      },
    ],
    placeholder:
      "여기에 <code>js-</code> 클래스, 이벤트 위임, 함수 분리 사례 이미지를 넣으세요.",
  },
  {
    id: "workflow-4",
    number: "04",
    title: "반응형",
    lead: "기본적으로 아래 구간을 기준으로 화면을 확인합니다. 프로젝트마다 시안과 콘텐츠에 따라 세부 분기는 달라질 수 있지만, 이 범위를 벗어나지 않도록 작업합니다.",
    points: [
      { num: "01", html: "노트북 · 태블릿 가로: 1280px ~ 1024px" },
      { num: "02", html: "태블릿 가로: 1023px ~ 768px" },
      { num: "03", html: "태블릿 세로 · 모바일 가로: 767px ~ 480px" },
      { num: "04", html: "모바일 세로: 479px 이하" },
    ],
    placeholder: "여기에 PC·태블릿·모바일 반응형 비교 이미지를 넣으세요.",
  },
  {
    id: "workflow-5",
    number: "05",
    title: "파일 네이밍",
    lead: "",
    points: [
      {
        num: "01",
        html: "여러 페이지에서 사용하는 스타일은 <code>common.css</code>처럼 공통 목적이 보이는 파일명으로 관리합니다.",
      },
      {
        num: "02",
        html: "각 페이지에서만 사용하는 스타일은 <code>main.css</code>처럼 페이지명을 붙여 관리합니다.",
      },
    ],
    editNote:
      "이 부분은 프로젝트에서 사용한 추가 파일 네이밍 규칙이 있다면 채워 넣으세요.",
    placeholder: "여기에 파일 네이밍 또는 파일 구성 사례 이미지를 넣으세요.",
  },
  {
    id: "workflow-6",
    number: "06",
    title: "SCSS",
    lead: "BEM 방식으로 클래스명을 작성하기 때문에, SCSS에서는 부모 요소 아래 자식 요소의 스타일을 작성할 때 <code>&amp;</code>를 사용합니다. 반복해서 전체 클래스명을 쓰는 시간을 줄이고, 코드의 계층 구조를 확인하기 쉽게 합니다.",
    points: [],
    placeholder:
      "여기에 BEM과 <code>&amp;</code>를 사용한 SCSS 작성 사례 이미지를 넣으세요.",
  },
  {
    id: "workflow-7",
    number: "07",
    title: "폴더 세분화",
    lead: "기존에는 SCSS 또는 CSS 폴더에 기본 스타일과 페이지별 스타일을 함께 작업했습니다. 파일이 많아진 뒤에는 역할에 맞게 <code>base</code>, <code>components</code>, <code>pages</code> 폴더로 나누어 관리했습니다.",
    points: [],
    placeholder:
      "여기에 폴더 구조를 변경한 전후 또는 현재 폴더 구조 이미지를 넣으세요.",
  },
  {
    id: "workflow-8",
    number: "08",
    title: "협업",
    lead: "순수 퍼블리싱과 기본 인터랙션 작업 후 Java 웹개발자에게 파일을 전달하는 방식으로 협업했습니다. 시안에서 구현 방법을 확인해야 하는 부분은 필요한 UI와 동작을 확인한 뒤 수정 범위와 적용 방식을 조율했습니다.",
    points: [
      {
        num: "01",
        html: "기존 파일에서 코드가 추가·변경되면 HTML·SCSS·CSS 파일 안에 수정 날짜 주석을 남깁니다.",
      },
      {
        num: "02",
        html: "수정 사항이 많은 경우에는 파일 전체를 전달하고 덮어쓰기 요청을 함께 남깁니다.",
      },
      {
        num: "03",
        html: "파일을 전달할 때는 변경된 파일명(<code>index.html</code>, <code>index.css</code>)을 나열하고, 필요한 수정 내용은 메신저로 함께 전달합니다.",
      },
    ],
    placeholder:
      "여기에 수정 주석, 변경 파일 목록, 전달 메시지 사례 이미지를 넣으세요.",
  },
];
