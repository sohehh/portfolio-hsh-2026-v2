import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import gsap from "gsap";
import ProjectSlider from "../components/ProjectSlider.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import { projectDetailsData } from "../data/projectDetailsData.js";

function VideoBlock({ item }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="case-placeholder__fallback">
        <span className="neon-01 fs-15">VIDEO PREVIEW</span>
        <p className="fs-15">{item.fallbackText || item.ariaLabel}</p>
      </div>
    );
  }

  return (
    <video
      src={item.src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={item.ariaLabel}
      onError={() => setFailed(true)}
    />
  );
}

export default function ProjectDetailPage({ slugOverride, onImageClick }) {
  const { slug: routeSlug } = useParams();
  const slug = slugOverride || routeSlug;
  const project = projectDetailsData[slug] || projectDetailsData.mdem;
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = project.pageTitle;
    window.scrollTo(0, 0);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Mask Reveal for < Project Detail /> heading
      const titleEl = pageRef.current?.querySelector(".js-detail-title");
      if (titleEl) {
        gsap.from(titleEl, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      }

      // Fade-in + Slide-up for Hero grid
      const detailBody = pageRef.current?.querySelector(
        ".content__body--projectDetail"
      );
      if (detailBody) {
        gsap.from(detailBody, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          delay: 0.12,
          ease: "power3.out",
        });
      }

      // Parallax on main project image inside frame
      const heroImg = pageRef.current?.querySelector(".js-detail-parallax");
      if (heroImg) {
        gsap.fromTo(
          heroImg,
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1.08,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: ".content__grid--img",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Scroll Reveal on case-study sections & checklists stagger
      gsap.utils.toArray(".template-section").forEach((section) => {
        const body = section.querySelector(".template-section__body");
        if (body) {
          gsap.from(body, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          });
        }

        const listItems = section.querySelectorAll(".template-checklist li");
        if (listItems.length) {
          gsap.from(listItems, {
            x: -16,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              once: true,
            },
          });
        }
      });

      // Scroll Reveal on Sliders & Issue cards
      gsap.utils.toArray(".template-result").forEach((sliderSec) => {
        gsap.from(sliderSec, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sliderSec,
            start: "top 85%",
            once: true,
          },
        });
      });

      const issueCards = pageRef.current?.querySelectorAll(
        ".template-issues article"
      );
      if (issueCards?.length) {
        gsap.from(issueCards, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".template-issues",
            start: "top 85%",
            once: true,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, [project]);

  return (
    <div ref={pageRef} className="wrap wrap--detail">
      <main
        className={`main-container--detail${
          project.isCaseStudy ? " case-study" : ""
        }`}
      >
        <section className="content content--projectDetail">
          <header className="content__header">
            <p className="content__header-title gra-neon fs-50 js-detail-title mask-reveal">
              &lt; Project Detail /&gt;
            </p>
          </header>

          <div className="content__body content__body--projectDetail">
            <div className="content__grid content__grid--img">
              <img
                className="content__grid-img js-detail-parallax"
                src={project.mainImage}
                alt={project.mainImageAlt}
              />
            </div>

            <div className="content__grid content__grid--info">
              <div className="content__grid-text">
                <h1 className="neon-01 fs-32 fw-900 ff-pre">{project.name}</h1>
                <p className="neon-01 fs-24 fw-600 ff-pre">{project.period}</p>
                <p className="content__grid-desc fs-24 fw-600 ff-pre">
                  {project.subtitle}
                </p>
                {project.externalUrl && (
                  <MagneticButton strength={0.2}>
                    <a
                      href={project.externalUrl.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="content__grid-extlink fs-20 fw-700 ff-pre"
                    >
                      {project.externalUrl.label} ↗
                    </a>
                  </MagneticButton>
                )}
              </div>
            </div>

            <div className="content__grid content__grid--etc">
              <div className="content__grid-dl">
                {project.specs.map((spec, idx) => (
                  <dl key={idx} className="content__grid-item">
                    <dt className="content__grid-dt neon-01 fs-24 fw-600 ff-pre">
                      {spec.label}
                    </dt>
                    <dd className="content__grid-dd fs-24 fw-600 ff-pre">
                      {spec.value.split("\n").map((line, lineIdx) => (
                        <span key={lineIdx}>
                          {lineIdx > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </dd>
                  </dl>
                ))}
              </div>
            </div>

            <div className="content__grid content__grid--comment">
              <div className="content__grid-text">
                <span className="gray-01 fs-32 fw-700 ff-pre">
                  {"/* Comment */"}
                </span>
                <div className="content__grid-comment ff-pre fs-24 fw-500">
                  {project.comment.map((paragraph, idx) => (
                    <p
                      key={idx}
                      style={idx > 0 ? { marginTop: "1.4em" } : undefined}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Sticky Sections (for Featured Projects) */}
        {project.sections?.map((sec, idx) => (
          <section key={idx} className="template-section content">
            <header className="template-section__header">
              <p className="template-section__number fs-20 fw-700 ff-pre">
                {sec.number}
              </p>
              <h2 className="fs-40 fw-800">{sec.title}</h2>
            </header>

            <div className="template-section__body">
              {sec.lead && (
                <p
                  className="template-lead fs-24 fw-500"
                  dangerouslySetInnerHTML={{ __html: sec.lead }}
                />
              )}

              {sec.checklist && (
                <ul className="template-checklist fs-20 fw-500">
                  {sec.checklist.map((item) => (
                    <li key={item.num}>
                      <span className="neon-01">{item.num}</span>
                      <p dangerouslySetInnerHTML={{ __html: item.text }} />
                    </li>
                  ))}
                </ul>
              )}

              {sec.detailCards && (
                <div className="template-detail-grid">
                  {sec.detailCards.map((card, cardIdx) => (
                    <article
                      key={cardIdx}
                      className="template-detail-card hover-lift"
                    >
                      <h3 className="fs-32 fw-800">{card.title}</h3>
                      <p
                        className="fs-20 fw-500"
                        dangerouslySetInnerHTML={{ __html: card.description }}
                      />
                    </article>
                  ))}
                </div>
              )}

              {sec.mediaBlocks?.map((block, bIdx) => (
                <div
                  key={bIdx}
                  className={`placeholder-grid${
                    block.layout === "one" ? " placeholder-grid--one" : ""
                  }`}
                >
                  {block.items.map((item, iIdx) => (
                    <div key={iIdx} className="case-placeholder">
                      <span className="neon-01 fs-15">{item.label}</span>
                      {item.type === "placeholder" && (
                        <p
                          className="fs-15"
                          dangerouslySetInnerHTML={{ __html: item.description }}
                        />
                      )}
                      {item.type === "image" && (
                        <>
                          <p className="fs-15">
                            이미지를 클릭하면 크게 볼 수 있어요.
                          </p>
                          <img
                            className="img-zoomIn"
                            src={item.src}
                            alt={item.alt}
                            onClick={() =>
                              onImageClick({ src: item.src, alt: item.alt })
                            }
                          />
                        </>
                      )}
                      {item.type === "video" && <VideoBlock item={item} />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Sliders */}
        {project.sliders?.map((slider) => (
          <ProjectSlider
            key={`${slug || "mdem"}-${slider.id}`}
            title={slider.title}
            slides={slider.slides}
            zoomable={slider.zoomable}
            onImageClick={onImageClick}
          />
        ))}

        {/* Issues & Improvements */}
        {project.issues && (
          <section className="content" style={{ paddingTop: "32px" }}>
            <div className="template-issues">
              {project.issues.map((issue, idx) => (
                <article key={idx} className="hover-lift">
                  <h3 className="fs-32 fw-800">{issue.heading}</h3>
                  <div>
                    {issue.subHeading && (
                      <h4 className="fs-26 white-01">{issue.subHeading}</h4>
                    )}
                    <p
                      className="fs-20 fw-500"
                      dangerouslySetInnerHTML={{ __html: issue.body }}
                    />
                    {issue.image && (
                      <img
                        className="img-zoomIn"
                        src={issue.image.src}
                        alt={issue.image.alt}
                        onClick={() => onImageClick(issue.image)}
                      />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Next Navigation */}
        {project.nextLinks && (
          <nav className="template-project-next content" aria-label="다음 페이지">
            {project.nextLinks.map((linkItem) => (
              <Link key={linkItem.to} className="fs-24 fw-700" to={linkItem.to}>
                {linkItem.label} <span className="neon-01 fs-15">→</span>
              </Link>
            ))}
          </nav>
        )}
      </main>
    </div>
  );
}
