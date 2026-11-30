import { useCallback, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import MagneticButton from "./MagneticButton.jsx";

function getNavState(swiper) {
  const snapCount = swiper.snapGrid?.length ?? 0;
  const isBeginning = Boolean(swiper.isBeginning);
  const isEnd = Boolean(swiper.isEnd);
  const isLocked = Boolean(
    swiper.isLocked || snapCount <= 1 || (isBeginning && isEnd)
  );
  return { isBeginning, isEnd, isLocked };
}

export default function ProjectSlider({
  title,
  slides,
  zoomable = false,
  onImageClick,
}) {
  const swiperRef = useRef(null);
  const [navState, setNavState] = useState(() => ({
    isBeginning: true,
    isEnd: slides.length <= 1,
    isLocked: slides.length <= 1,
  }));

  const syncNavState = useCallback((swiper) => {
    if (!swiper) return;
    const next = getNavState(swiper);
    setNavState((prev) =>
      prev.isBeginning === next.isBeginning &&
      prev.isEnd === next.isEnd &&
      prev.isLocked === next.isLocked
        ? prev
        : next
    );
  }, []);

  const isPrevDisabled = navState.isLocked || navState.isBeginning;
  const isNextDisabled = navState.isLocked || navState.isEnd;

  return (
    <section className="content template-result">
      <header className="content__header">
        <h2 className="content__header-title fs-32 ff-pre">{title}</h2>
        <div className="swiper-button-group">
          <MagneticButton strength={0.2} disabled={isPrevDisabled}>
            <button
              type="button"
              className="swiper-button-prev fw-700 fs-32"
              aria-label={`${title} 이전 슬라이드`}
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
              aria-label={`${title} 다음 슬라이드`}
              aria-disabled={isNextDisabled}
              disabled={isNextDisabled}
              onClick={() => swiperRef.current?.slideNext()}
            >
              NEXT
            </button>
          </MagneticButton>
        </div>
      </header>
      <div className="content__body content__body--projectSlide">
        <Swiper
          slidesPerView={1}
          spaceBetween={0}
          autoHeight
          watchOverflow
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            syncNavState(swiper);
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
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={`${slide.src}-${idx}`}>
              <img
                src={slide.src}
                alt={slide.alt}
                className={zoomable ? "img-zoomIn" : undefined}
                onClick={
                  zoomable && onImageClick
                    ? () => onImageClick({ src: slide.src, alt: slide.alt })
                    : undefined
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
