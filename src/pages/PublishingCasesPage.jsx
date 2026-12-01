import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import MagneticButton from "../components/MagneticButton.jsx";
import { publishingWorkflowItems } from "../data/publishingData.js";

export default function PublishingCasesPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = "한소희 | 퍼블리싱 업무 방식";
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Mask Reveal for main title
      const titleEl = pageRef.current?.querySelector(".js-method-title");
      if (titleEl) {
        gsap.from(titleEl, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      }

      // Stagger for 8-card workflow index
      const indexLinks = pageRef.current?.querySelectorAll(".workflow-index a");
      if (indexLinks?.length) {
        gsap.from(indexLinks, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      // Scroll Reveal + Stagger on each workflow section
      gsap.utils.toArray(".workflow-item").forEach((item) => {
        const answer = item.querySelector(".workflow-answer");
        if (answer) {
          gsap.from(answer, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 82%",
              once: true,
            },
          });
        }

        const points = item.querySelectorAll(".workflow-points li");
        if (points.length) {
          gsap.from(points, {
            x: -14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              once: true,
            },
          });
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const scrollToWorkflow = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={pageRef} className="wrap">
      <main className="work-method">
        <section className="method-hero content">
          <p className="neon-01 fs-20 fw-700 ff-pre">PUBLISHING WORKFLOW</p>
          <h1 className="gra-neon fs-50 fw-900 js-method-title mask-reveal">
            퍼블리싱 업무 방식
          </h1>
          <p className="method-hero__intro fs-24 fw-500">
            프로젝트마다 화면과 요구사항은 다르지만, 구조를 정리하고 수정 내용을
            전달할 때 아래 기준을 사용했습니다.
          </p>

          <nav className="workflow-index" aria-label="퍼블리싱 업무 방식 목차">
            {publishingWorkflowItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover-lift"
                onClick={(e) => scrollToWorkflow(e, item.id)}
              >
                <span>{item.number}</span>
                <strong>{item.title}</strong>
              </a>
            ))}
          </nav>
        </section>

        {publishingWorkflowItems.map((item) => (
          <article key={item.id} id={item.id} className="workflow-item content">
            <header className="workflow-item__header">
              <p className="fs-20 fw-700 ff-pre">{item.number}</p>
              <h2 className="fs-40 fw-800">{item.title}</h2>
            </header>

            <div className="workflow-answer fs-20 fw-500">
              {item.lead && (
                <p dangerouslySetInnerHTML={{ __html: item.lead }} />
              )}

              {item.points.length > 0 && (
                <ul className="workflow-points">
                  {item.points.map((pt) => (
                    <li key={pt.num}>
                      <span>{pt.num}</span>
                      <p dangerouslySetInnerHTML={{ __html: pt.html }} />
                    </li>
                  ))}
                </ul>
              )}

              {item.editNote && (
                <div className="workflow-fill">
                  <span>EDIT NOTE</span>
                  {item.editNote}
                </div>
              )}

              <div className="workflow-images">
                <div className="workflow-placeholder">
                  <span>IMAGE SPACE</span>
                  <p dangerouslySetInnerHTML={{ __html: item.placeholder }} />
                </div>
              </div>
            </div>
          </article>
        ))}

        <section className="method-end content">
          <p className="fs-24 fw-500">
            각 프로젝트의 실제 사례는 대표 프로젝트 상세 페이지에서 확인할 수
            있습니다.
          </p>
          <MagneticButton strength={0.2}>
            <Link className="fs-24 fw-700" to="/project/mdem">
              대표 프로젝트 상세 보기 →
            </Link>
          </MagneticButton>
        </section>
      </main>
    </div>
  );
}
