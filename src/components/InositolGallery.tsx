import { memo, useRef, useState } from "react";

type GalleryItem = { src: string; alt: string };

type Props = {
  items: GalleryItem[];
  onZoom: (item: GalleryItem) => void;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const InositolGallery = ({ items, onZoom }: Props) => {
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  // Update state at most once per frame, and only when the slide actually changes
  const onTrackScroll = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (!track || !track.clientWidth) return;
      const next = Math.round(track.scrollLeft / track.clientWidth);
      setSlide((prev) => (prev === next ? prev : next));
    });
  };

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setSlide(index);
  };

  return (
    <div className="ipdp-gallery">
      <div className="ipdp-gallery-stage">
        <div className="ipdp-gallery-track" ref={trackRef} onScroll={onTrackScroll}>
          {items.map((item, index) => (
            <button
              type="button"
              className="ipdp-gallery-slide"
              key={`${item.src}-${index}`}
              aria-label={`Enlarge photo ${index + 1} of ${items.length}`}
              onClick={() => onZoom(item)}
            >
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" width={640} height={640} />
            </button>
          ))}
        </div>
      </div>

      <div className="ipdp-thumbs-row">
        <button
          type="button"
          className="ipdp-arrow"
          aria-label="Previous photo"
          disabled={slide === 0}
          onClick={() => goToSlide(Math.max(0, slide - 1))}
        >
          ‹
        </button>
        <div className="ipdp-thumbs" role="tablist" aria-label="Product photos">
          {items.map((item, index) => (
            <button
              type="button"
              role="tab"
              key={`thumb-${item.src}-${index}`}
              className={index === slide ? "is-active" : ""}
              aria-selected={index === slide}
              aria-label={`Show photo ${index + 1}`}
              onClick={() => goToSlide(index)}
            >
              <img src={item.src} alt="" width={64} height={64} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="ipdp-arrow"
          aria-label="Next photo"
          disabled={slide >= items.length - 1}
          onClick={() => goToSlide(Math.min(items.length - 1, slide + 1))}
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default memo(InositolGallery);