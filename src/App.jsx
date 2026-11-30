import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./components/Header.jsx";
import ImageModal from "./components/ImageModal.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProjectDetailPage from "./pages/ProjectDetailPage.jsx";
import PublishingCasesPage from "./pages/PublishingCasesPage.jsx";

export default function App() {
  const [zoomState, setZoomState] = useState(null);
  const location = useLocation();
  const zoomImage =
    zoomState && zoomState.pathname === location.pathname ? zoomState : null;

  const handleImageClick = (img) => {
    setZoomState(img ? { ...img, pathname: location.pathname } : null);
  };

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        ScrollTrigger.refresh();
      }, 100);
      return () => clearTimeout(timer);
    }

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(refreshTimer);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path="/publishing-cases" element={<PublishingCasesPage />} />
        <Route path="/publishing-cases.html" element={<PublishingCasesPage />} />
        <Route
          path="/project/:slug"
          element={<ProjectDetailPage onImageClick={handleImageClick} />}
        />
        <Route
          path="/project-mdem.html"
          element={
            <ProjectDetailPage slugOverride="mdem" onImageClick={handleImageClick} />
          }
        />
        <Route
          path="/project-motionup.html"
          element={
            <ProjectDetailPage
              slugOverride="motionup"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route
          path="/project-id.html"
          element={
            <ProjectDetailPage slugOverride="id" onImageClick={handleImageClick} />
          }
        />
        <Route
          path="/project-righthand.html"
          element={
            <ProjectDetailPage
              slugOverride="righthand"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route
          path="/project-carehospi.html"
          element={
            <ProjectDetailPage
              slugOverride="carehospi"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route
          path="/project-blingtalk.html"
          element={
            <ProjectDetailPage
              slugOverride="blingtalk"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route
          path="/project-energy.html"
          element={
            <ProjectDetailPage
              slugOverride="energy"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route
          path="/project-komipo.html"
          element={
            <ProjectDetailPage
              slugOverride="komipo"
              onImageClick={handleImageClick}
            />
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <ImageModal image={zoomImage} onClose={() => setZoomState(null)} />
    </>
  );
}
