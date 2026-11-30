import { useEffect, useRef } from "react";

export default function ImageModal({ image, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!image) return;

    document.documentElement.classList.add("hidden");
    document.body.classList.add("hidden");
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.documentElement.classList.remove("hidden");
      document.body.classList.remove("hidden");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      id="image-scale-modal"
      className="modal-overlay modal-overlay--image"
      role="dialog"
      aria-modal="true"
      aria-label="이미지 크게 보기"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal">
        <img className="modal__img" src={image.src} alt={image.alt || ""} />
        <button
          ref={closeBtnRef}
          className="modal__close"
          type="button"
          aria-label="이미지 크게 보기 닫기"
          onClick={onClose}
        >
          닫기
        </button>
      </div>
    </div>
  );
}
