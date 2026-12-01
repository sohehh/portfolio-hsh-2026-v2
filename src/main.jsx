import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./styles/reset.css";
import "./styles/font.css";
import "./styles/typography.css";
import "./styles/common.css";
import "./styles/site-nav.css";
import "./styles/swiper-custom.css";
import "./styles/home.css";
import "./styles/project-detail.css";
import "./styles/publishing-cases.css";

import App from "./App.jsx";

gsap.registerPlugin(ScrollTrigger);

const redirect = sessionStorage.getItem("redirect");
if (redirect) {
  sessionStorage.removeItem("redirect");
  window.history.replaceState(null, "", redirect);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Link>와 <Route>가 어디를 기준 루트로 삼고 움직일지 결정하는 최상위 라우터 래퍼이다. 여기 한 곳에만 basename을 넣어두면 하위 컴포넌트에 있는 link와 루트가 이 기준을 전부 상속받아 동작합니다. */}

    {/* react-router-dom에서 제공하는 컴포넌트: 브라우저의 주소창(window.location과 history API)을 감시하며 URL이 바뀔 때 페이지 새로고침 없이 화면만 갈아끼웁니다.

전체 경로의 기준점 역할: 예를 들어 basename="/portfolio-hsh-2026-v2/"를 <BrowserRouter>에 주면, 내부에서 <Link to="/project/chiikawa">를 눌러도 실제 주소창은 /portfolio-hsh-2026-v2/project/chiikawa로 맞춰집니다. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
