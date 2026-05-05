import { useState, useEffect, useRef, useCallback } from "react";

interface Slide {
  url: string;
  label: string;
}

const FALLBACK_SLIDES: Slide[] = [
  
];

const INTERVAL = 3500;

function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = url;
  });
}

export default function Carousel() {
  const [slides, setSlides] = useState<Slide[]>(FALLBACK_SLIDES);
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    fetch("/api/carousel")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch carousel");
        return res.json() as Promise<{ url: string; label: string }[]>;
      })
      .then((data): Promise<void> | void => {
        if (Array.isArray(data) && data.length > 0) {
          setSlides(data);
          setLoadedImages(new Set());
          setCurrent(0);
          return;
        }
        return fetch("/api/slides")
          .then((res) => (res.ok ? (res.json() as Promise<Slide[]>) : Promise.resolve(null)))
          .then((fallback: Slide[] | null) => {
            if (Array.isArray(fallback) && fallback.length > 0) {
              setSlides(fallback);
              setLoadedImages(new Set());
              setCurrent(0);
            }
          });
      })
      .catch(() => {
        fetch("/api/slides")
          .then((res) => (res.ok ? res.json() : null))
          .then((fallback: Slide[] | null) => {
            if (Array.isArray(fallback) && fallback.length > 0) {
              setSlides(fallback);
              setLoadedImages(new Set());
              setCurrent(0);
            }
          })
          .catch(() => {});
      });
  }, []);

  const handleImageLoad = useCallback((index: number) => {
    setLoadedImages((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  const goTo = useCallback(
    async (rawIndex: number) => {
      if (transitioning) return;
      const index = (rawIndex + slides.length) % slides.length;
      setTransitioning(true);

      const alreadyLoaded = loadedImages.has(index);
      if (!alreadyLoaded) {
        await preloadImage(slides[index].url);
        setLoadedImages((prev) => {
          if (prev.has(index)) return prev;
          const next = new Set(prev);
          next.add(index);
          return next;
        });
      }

      setCurrent(index);
      setTimeout(() => setTransitioning(false), 400);
    },
    [transitioning, loadedImages, slides]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(async () => {
      setCurrent((c) => {
        const next = (c + 1) % slides.length;
        return next;
      });
    }, INTERVAL);
  }, [slides.length]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  useEffect(() => {
    slides.forEach((slide, i) => {
      const img = new Image();
      img.onload = () => handleImageLoad(i);
      img.onerror = () => {};
      img.src = slide.url;
    });
  }, [slides, handleImageLoad]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.touches[0].clientX;
  }

  function handleTouchEnd() {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
      resetTimer();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }

  function handlePrev() {
    prev();
    resetTimer();
  }

  function handleNext() {
    next();
    resetTimer();
  }

  return (
    <div
      className="relative w-full overflow-hidden mb-8"
      style={{
        borderRadius: "16px",
        border: "1px solid #1f1f1f",
        aspectRatio: "16/9",
        background: "#0a0a0a",
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, i) => {
        const isLoaded = loadedImages.has(i);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              opacity: i === current ? 1 : 0,
              transition: "opacity 0.4s ease",
              pointerEvents: i === current ? "auto" : "none",
            }}
          >
            {/* Shimmer placeholder shown until image is loaded */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "#111",
                opacity: isLoaded ? 0 : 1,
                transition: "opacity 0.4s ease",
                zIndex: 1,
                pointerEvents: "none",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(0,175,240,0.07) 50%, transparent 100%)",
                  animation: "shimmer 1.6s infinite",
                }}
              />
            </div>

            <img
              src={slide.url}
              alt={slide.label}
              loading="eager"
              decoding="async"
              onLoad={() => handleImageLoad(i)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              draggable={false}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.65) 100%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "38px",
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                textShadow: "0 1px 6px rgba(0,0,0,0.8)",
              }}
            >
              {slide.label}
            </div>
          </div>
        );
      })}

      <button
        onClick={handlePrev}
        aria-label="Previous"
        style={{
          position: "absolute",
          left: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)",
          border: "1px solid rgba(0,175,240,0.35)",
          borderRadius: "50%",
          width: "32px",
          height: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "#00aff0",
          fontSize: "14px",
          zIndex: 10,
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          lineHeight: 1,
        }}
      >
        ‹
      </button>

      <button
        onClick={handleNext}
        aria-label="Next"
        style={{
          position: "absolute",
          right: "10px",
          top: "50%",
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)",
          border: "1px solid rgba(0,175,240,0.35)",
          borderRadius: "50%",
          width: "32px",
          height: "32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          color: "#00aff0",
          fontSize: "14px",
          zIndex: 10,
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          lineHeight: 1,
        }}
      >
        ›
      </button>

      <div
        style={{
          position: "absolute",
          bottom: "12px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "6px",
          zIndex: 10,
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              goTo(i);
              resetTimer();
            }}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === current ? "20px" : "6px",
              height: "6px",
              borderRadius: "3px",
              background:
                i === current ? "#00aff0" : "rgba(255,255,255,0.3)",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "width 0.3s ease, background 0.3s ease",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
