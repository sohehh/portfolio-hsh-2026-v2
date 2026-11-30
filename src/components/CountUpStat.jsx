import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CountUpStat({ target, suffix = "", padZero = false, label, sub }) {
  const itemRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? target
      : 0
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const tracker = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(tracker, {
        val: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: {
          trigger: itemRef.current,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(Math.round(tracker.val));
        },
      });
    }, itemRef);

    return () => ctx.revert();
  }, [target]);

  const formatted = padZero
    ? String(displayValue).padStart(2, "0")
    : String(displayValue);

  return (
    <div ref={itemRef} className="about-stats__item">
      <div className="about-stats__value tabular-nums">
        <span>{formatted}</span>
        {suffix && <span>{suffix}</span>}
      </div>
      <p className="about-stats__label ff-pre">{label}</p>
      <p className="about-stats__sub ff-pre">{sub}</p>
    </div>
  );
}
