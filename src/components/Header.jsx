import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isPublishing = location.pathname.startsWith("/publishing-cases");
  const isProject = location.pathname.startsWith("/project");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.from(headerRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        });
      }
    }, headerRef);

    return () => ctx.revert();
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 769px)").matches) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const handleSectionNav = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname === "/") {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/#${hash}`);
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${menuOpen ? " is-menu-open" : ""}`}
      aria-label="주요 메뉴"
    >
      <Link
        className="site-header__logo gra-neon fs-15 fw-900"
        to="/"
        onClick={() => {
          setMenuOpen(false);
          if (location.pathname === "/") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        &lt; SOHEE /&gt;
      </Link>

      <button
        ref={toggleRef}
        className="site-header__toggle"
        type="button"
        aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className="site-nav" id="site-nav" aria-label="주요 메뉴">
        <ul className="site-nav__list">
          <li>
            <a
              className="site-nav__link"
              href="/#about"
              onClick={(e) => handleSectionNav(e, "about")}
            >
              ABOUT
            </a>
          </li>
          <li>
            <a
              className="site-nav__link"
              href="/#featured"
              onClick={(e) => handleSectionNav(e, "featured")}
            >
              FEATURED
            </a>
          </li>
          <li>
            <a
              className="site-nav__link"
              href="/#projects"
              aria-current={isProject ? "page" : undefined}
              onClick={(e) => handleSectionNav(e, "projects")}
            >
              PROJECTS
            </a>
          </li>
          <li>
            <Link
              className="site-nav__link"
              to="/publishing-cases"
              aria-current={isPublishing ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              PUBLISHING
            </Link>
          </li>
        </ul>
      </nav>

      <div ref={progressRef} className="site-header__progress" aria-hidden="true" />
    </header>
  );
}
