import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import MagneticButton from "./MagneticButton.jsx";
import { heroData } from "../data/portfolioData.js";

export default function TypingHero() {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const infoRef = useRef(null);

  const [typedTitle, setTypedTitle] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? heroData.title
      : ""
  );
  const [typedSubtitle, setTypedSubtitle] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? heroData.subtitle
      : ""
  );
  const [activePhase, setActivePhase] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "title"
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const titleTracker = { count: 0 };
    const subtitleTracker = { count: 0 };

    const ctx = gsap.context(() => {
      // Parallax background on scroll
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // Sequential Typing Timeline: < SOHEE /> -> /* UI/UX Web Design · Publishing */
      const tl = gsap.timeline({ delay: 0.15 });

      tl.to(titleTracker, {
        count: heroData.title.length,
        duration: 0.85,
        ease: "none",
        onStart: () => setActivePhase("title"),
        onUpdate: () => {
          const nextCount = Math.round(titleTracker.count);
          setTypedTitle(heroData.title.slice(0, nextCount));
        },
      })
        .to({}, { duration: 0.18 })
        .to(subtitleTracker, {
          count: heroData.subtitle.length,
          duration: 1.1,
          ease: "none",
          onStart: () => setActivePhase("subtitle"),
          onUpdate: () => {
            const nextCount = Math.round(subtitleTracker.count);
            setTypedSubtitle(heroData.subtitle.slice(0, nextCount));
          },
          onComplete: () => setActivePhase("done"),
        });

      // Fade-in & Slide-up for bottom info bar
      if (infoRef.current) {
        gsap.from(infoRef.current, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          delay: 0.45,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleFeaturedScroll = (e) => {
    e.preventDefault();
    const target = document.getElementById("featured");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section ref={heroRef} className="hero">
      <div ref={bgRef} className="hero__bg" aria-hidden="true" />
      <div className="hero__scrim" aria-hidden="true" />

      <h1 className="hero__txt" aria-label={`${heroData.title} ${heroData.subtitle}`}>
        <span className="hero__title gra-neon fs-250 fw-900">
          {typedTitle}
          {activePhase === "title" && (
            <span className="typing-cursor" aria-hidden="true" />
          )}
        </span>
        <span className="hero__subtitle fw-600 gray-01 fs-50">
          {typedSubtitle}
          {(activePhase === "subtitle" || activePhase === "done") && (
            <span
              className="typing-cursor typing-cursor--sub"
              aria-hidden="true"
            />
          )}
        </span>
      </h1>

      <div ref={infoRef} className="hero__info">
        <div className="hero__info-item">
          <MagneticButton strength={0.22} className="hero__info-magnetic">
            <a
              href="#featured"
              onClick={handleFeaturedScroll}
              className="hero__info-link fs-32 fw-500"
            >
              Project
            </a>
          </MagneticButton>
        </div>
        <div className="hero__info-item">
          <MagneticButton strength={0.22} className="hero__info-magnetic">
            <Link to="/publishing-cases" className="hero__info-link fs-32 fw-500">
              Publishing
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
