import { useEffect, useRef } from "react";
import gsap from "gsap";
import { marqueeItems } from "../data/portfolioData.js";

export default function SkillMarquee() {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !trackRef.current) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0.25, duration: 0.4 });
    }
  };

  const handleMouseLeave = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4 });
    }
  };

  const renderGroup = (keyPrefix) => (
    <div className="skill-marquee__group" aria-hidden={keyPrefix === "b"}>
      {marqueeItems.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="skill-marquee__item">
          {item}
          <span className="skill-marquee__dot" aria-hidden="true">
            /
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="skill-marquee"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="핵심 퍼블리싱 및 디자인 역량"
    >
      <div ref={trackRef} className="skill-marquee__track">
        {renderGroup("a")}
        {renderGroup("b")}
      </div>
    </div>
  );
}
