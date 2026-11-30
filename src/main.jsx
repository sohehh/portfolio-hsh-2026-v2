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

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
