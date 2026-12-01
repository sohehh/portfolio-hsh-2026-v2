import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";

import TypingHero from "../components/TypingHero.jsx";
import SkillMarquee from "../components/SkillMarquee.jsx";
import CountUpStat from "../components/CountUpStat.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import {
  aboutData,
  featuredProjects,
  webAppProjects,
  publicProjects,
  sideProjects,
} from "../data/portfolioData.js";

function getCarouselNavState(swiper) {
  const snapCount = swiper.snapGrid?.length ?? 0;
  const isBeginning = Boolean(swiper.isBeginning);
  const isEnd = Boolean(swiper.isEnd);
  const isLocked = Boolean(
    swiper.isLocked || snapCount <= 1 || (isBeginning && isEnd),
  );
  return { isBeginning, isEnd, isLocked };
}

function ProjectCarouselSection({
  id,
  sectionClass,
  title,
  projects,
  fillRow,
}) {
  const swiperRef = useRef(null);
  const sectionRef = useRef(null);
  const [navState, setNavState] = useState({
    isBeginning: true,
    isEnd: projects.length <= 2,
    isLocked: projects.length <= 2,
  });

  const syncNavState = useCallback((swiper) => {
    if (!swiper) return;
    const next = getCarouselNavState(swiper);
    setNavState((prev) =>
      prev.isBeginning === next.isBeginning &&
      prev.isEnd === next.isEnd &&
      prev.isLocked === next.isLocked
        ? prev
        : next,
    );
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heading = sectionRef.current?.querySelector(".js-mask-title");
      const sliderWrap = sectionRef.current?.querySelector(".content__body");

      if (heading) {
        gsap.from(heading, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }

      if (sliderWrap) {
        gsap.from(sliderWrap, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sliderWrap,
            start: "top 86%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const isPrevDisabled = navState.isLocked || navState.isBeginning;
  const isNextDisabled = navState.isLocked || navState.isEnd;

  return (
    <section ref={sectionRef} id={id} className={`content ${sectionClass}`}>
      <header className="content__header">
        <h2 className="content__header-title gra-neon fs-50 js-mask-title mask-reveal">
          {title}
        </h2>
        <div className="swiper-button-group">
          <MagneticButton strength={0.2} disabled={isPrevDisabled}>
            <button
              type="button"
              className="swiper-button-prev fw-700 fs-32"
              aria-label={`${title} 이전 프로젝트`}
              aria-disabled={isPrevDisabled}
              disabled={isPrevDisabled}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              PREV
            </button>
          </MagneticButton>
          <MagneticButton strength={0.2} disabled={isNextDisabled}>
            <button
              type="button"
              className="swiper-button-next fw-700 fs-32"
              aria-label={`${title} 다음 프로젝트`}
              aria-disabled={isNextDisabled}
              disabled={isNextDisabled}
              onClick={() => swiperRef.current?.slideNext()}
            >
              NEXT
            </button>
          </MagneticButton>
        </div>
      </header>

      <div className="content__body content__body--project">
        <Swiper
          modules={[Grid]}
          slidesPerView={1}
          grid={fillRow ? { rows: 2, fill: "row" } : { rows: 2 }}
          spaceBetween={0}
          watchOverflow
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            syncNavState(swiper);
            requestAnimationFrame(() => syncNavState(swiper));
          }}
          onSlideChange={syncNavState}
          onBreakpoint={syncNavState}
          onResize={syncNavState}
          onLock={syncNavState}
          onUnlock={syncNavState}
          onUpdate={syncNavState}
          onReachBeginning={syncNavState}
          onReachEnd={syncNavState}
          onFromEdge={syncNavState}
          breakpoints={{
            768: {
              slidesPerView: 2,
              grid: fillRow ? { rows: 2, fill: "row" } : { rows: 2 },
            },
            1024: {
              slidesPerView: 3,
              grid: fillRow ? { rows: 2, fill: "row" } : { rows: 2 },
            },
          }}
        >
          {/* 프로젝트 slide뿌려지는 영역 */}
          {projects.map((project) => (
            <SwiperSlide key={project.slug} className="hover-lift">
              <Link to={project.to}>
                <h3 className="swiper-port-name fs-32 fw-800">
                  {project.title}
                </h3>
                <figure>
                  <figcaption className="sr-only">{project.caption}</figcaption>
                  <img
                    className="swiper-img"
                    src={project.image}
                    alt={project.alt}
                  />
                  <div className="swiper-text">
                    <span className="swiper-text__appWeb fs-32 fw-900">
                      {project.type}
                    </span>
                    <p className="swiper-text__info fs-24 fw-700">
                      {project.summary}
                    </p>
                  </div>
                </figure>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    document.title = "한소희 포트폴리오";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Mask Reveal for About Me title
      const aboutTitle = pageRef.current?.querySelector(".js-about-title");
      if (aboutTitle) {
        gsap.from(aboutTitle, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 84%",
            once: true,
          },
        });
      }

      // Slide-up & Scroll Reveal for About Grid Blocks
      gsap.utils.toArray(".js-about-block").forEach((block) => {
        gsap.from(block, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 86%",
            once: true,
          },
        });
      });

      // Stagger for Skill items
      const skillItems = pageRef.current?.querySelectorAll(".js-skill-item");
      if (skillItems?.length) {
        gsap.from(skillItems, {
          x: -16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".content__grid--skill",
            start: "top 85%",
            once: true,
          },
        });
      }

      // Stagger for Education rows
      const eduItems = pageRef.current?.querySelectorAll(".js-edu-row");
      if (eduItems?.length) {
        gsap.from(eduItems, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".content__grid--education",
            start: "top 86%",
            once: true,
          },
        });
      }

      // Featured header slide-up
      const featuredHeader = pageRef.current?.querySelector(
        ".portfolio-routes__header",
      );
      if (featuredHeader) {
        gsap.from(featuredHeader, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuredHeader,
            start: "top 86%",
            once: true,
          },
        });
      }

      // Featured 3-card Stagger
      const featuredCards = pageRef.current?.querySelectorAll(
        ".portfolio-routes__card",
      );
      if (featuredCards?.length) {
        gsap.from(featuredCards, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".portfolio-routes__grid",
            start: "top 84%",
            once: true,
          },
        });
      }

      // Publishing workflow banner scroll reveal
      const workflowBanner = pageRef.current?.querySelector(
        ".portfolio-routes__workflow",
      );
      if (workflowBanner) {
        gsap.from(workflowBanner, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: workflowBanner,
            start: "top 88%",
            once: true,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="wrap">
      <main className="main-container">
        <TypingHero />
        <SkillMarquee />

        {/* ABOUT ME */}
        <section id="about" className="content content--about">
          <header className="content__header">
            <h2 className="content__header-title gra-neon fs-50 js-about-title mask-reveal">
              &lt; About Me /&gt;
            </h2>
          </header>

          <div className="content__body content__body--about">
            <div className="content__grid content__grid--info js-about-block">
              <img
                className="content__grid-img"
                src={aboutData.profile.image}
                alt={aboutData.profile.imageAlt}
              />
              <div className="content__grid-text">
                <span className="gray-01 fs-32 fw-700 ff-pre">
                  {"/* Info */"}
                </span>
                <h3 className="neon-01 fs-32 fw-600 ff-pre">
                  {aboutData.profile.name}
                </h3>
                <span className="ff-pre fs-32 fw-500">
                  {aboutData.profile.role}
                </span>
              </div>
            </div>

            <div className="content__grid content__grid--skill js-about-block">
              <div className="content__grid-text">
                <span className="gray-01 fs-32 fw-700 ff-pre">
                  {"/* Skill */"}
                </span>
                <ol className="content__grid-list">
                  {aboutData.skills.map((skill, idx) => (
                    <li
                      key={idx}
                      className="content__grid-item fs-24 js-skill-item"
                    >
                      {skill}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="content__grid content__grid--career js-about-block">
              <span className="gray-01 fs-32 fw-700 ff-pre">
                {"/* Career */"}
              </span>
              {aboutData.career.map((item, idx) => (
                <div key={idx} className="content__grid-date">
                  <span className="fs-24 fw-500">{item.period}</span>
                  <p className="neon-01 fs-24 fw-600">{item.title}</p>
                </div>
              ))}
            </div>

            <div className="content__grid content__grid--qualification js-about-block">
              <span className="gray-01 fs-32 fw-700 ff-pre">
                {"/* Qualification */"}
              </span>
              {aboutData.qualifications.map((item, idx) => (
                <div key={idx} className="content__grid-date">
                  <span className="fs-24 fw-500">{item.period}</span>
                  <p className="neon-01 fs-24 fw-600">{item.title}</p>
                </div>
              ))}
            </div>

            <div className="content__grid content__grid--education js-about-block">
              <span className="gray-01 fs-32 fw-700 ff-pre">
                {"/* Education */"}
              </span>
              <div className="content__grid-date">
                {aboutData.educations.map((edu, idx) => (
                  <div
                    key={idx}
                    style={{ display: "contents" }}
                    className="js-edu-row"
                  >
                    <span className="fs-24 fw-500 js-edu-row">
                      {edu.period}
                    </span>
                    <p className="neon-01 fs-24 fw-600 js-edu-row">
                      {edu.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Count-Up Summary Strip */}
            <div className="about-stats js-about-block">
              {aboutData.stats.map((stat, idx) => (
                <CountUpStat
                  key={idx}
                  target={stat.target}
                  suffix={stat.suffix}
                  padZero={stat.padZero}
                  label={stat.label}
                  sub={stat.sub}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section
          className="content content--portfolioRoutes"
          aria-labelledby="routes-title"
          id="featured"
        >
          <header className="portfolio-routes__header">
            <p className="gray-01 fs-24 fw-700 ff-pre">{"/* Go deeper */"}</p>
            <h2 id="routes-title" className="fs-40 fw-800">
              회사에서 작업한 대표 프로젝트부터 AI 활용(바이브코딩) 개인
              프로젝트를 소개합니다.
            </h2>
          </header>

          <div className="portfolio-routes__projects">
            <p className="portfolio-routes__label fs-20 fw-700 ff-pre">
              대표 프로젝트 상세
            </p>
            <div className="portfolio-routes__grid">
              {featuredProjects.map((project) => (
                <Link
                  key={project.slug}
                  className="portfolio-routes__card hover-lift"
                  to={project.to}
                >
                  <img src={project.image} alt={project.alt} />
                  <span className="portfolio-routes__number ff-pre">
                    {project.number}
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="portfolio-routes__arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            className="portfolio-routes__workflow hover-lift"
            to="/publishing-cases"
          >
            <div>
              <span className="portfolio-routes__number ff-pre">
                PUBLISHING WORKFLOW
              </span>
              <h3>퍼블리싱 업무 과정</h3>
            </div>
            <p>시안 분석부터 파일 전달까지, 작업 기준과 이유를 정리했습니다.</p>
            <span className="portfolio-routes__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </section>

        {/* WEB / APP PROJECTS */}
        <ProjectCarouselSection
          id="projects"
          sectionClass="content--project"
          title="< 회사 | 웹·앱 서비스 프로젝트 />"
          projects={webAppProjects}
          fillRow={false}
        />

        {/* PUBLIC PROJECTS */}
        <ProjectCarouselSection
          id="public-projects"
          sectionClass="content--project--row"
          title="< 회사 | 공공기관 프로젝트 />"
          projects={publicProjects}
          fillRow={true}
        />

        {/* side PROJECTS */}
        <ProjectCarouselSection
          id="side-projects"
          sectionClass="content--project--row"
          title="< 개인 | AI활용 프로젝트 />"
          projects={sideProjects}
          fillRow={true}
        />
      </main>
    </div>
  );
}
