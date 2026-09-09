import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import "./BlobCursor.css";

const TRAIL_COUNT = 3;

const SIZES = [60, 120, 78];
const INNER_SIZES = [18, 34, 24];

export default function BlobCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement[]>([]);

  const lastPointer = useRef({
    x: 0,
    y: 0,
  });

  const updateBounds = useCallback(() => {
    if (!containerRef.current) {
      return {
        left: 0,
        top: 0,
      };
    }

    const rect = containerRef.current.getBoundingClientRect();

    return {
      left: rect.left,
      top: rect.top,
    };
  }, []);

  const updateBlobs = useCallback(
    (clientX: number, clientY: number) => {
      const { left, top } = updateBounds();

      const x = clientX - left;
      const y = clientY - top;

      blobsRef.current.forEach((blob, index) => {
        if (!blob) return;

        gsap.to(blob, {
          x,
          y,
          duration: index === 0 ? 0.1 : 0.45,
          ease: index === 0 ? "power3.out" : "power2.out",
        });
      });
    },
    [updateBounds]
  );

  const move = useCallback(
    (e: MouseEvent) => {
      lastPointer.current = {
        x: e.clientX,
        y: e.clientY,
      };

      updateBlobs(e.clientX, e.clientY);
    },
    [updateBlobs]
  );

  useEffect(() => {
    const section = document.getElementById("cta");

    if (!section || !containerRef.current) return;

    const isTouch = window.matchMedia(
      "(hover:none),(pointer:coarse)"
    ).matches;

    if (isTouch) return;

    const enter = () => {
      gsap.to(containerRef.current, {
        opacity: 1,
        duration: 0.25,
      });

      updateBlobs(lastPointer.current.x, lastPointer.current.y);
    };

    const leave = () => {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.25,
      });
    };

    const handleScroll = () => {
      updateBlobs(lastPointer.current.x, lastPointer.current.y);
    };

    const handleResize = () => {
      updateBlobs(lastPointer.current.x, lastPointer.current.y);
    };

    section.addEventListener("mouseenter", enter);
    section.addEventListener("mouseleave", leave);
    section.addEventListener("mousemove", move);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      section.removeEventListener("mouseenter", enter);
      section.removeEventListener("mouseleave", leave);
      section.removeEventListener("mousemove", move);

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [move, updateBlobs]);

  return (
    <div ref={containerRef} className="blob-container">
      <svg
        width="0"
        height="0"
        style={{
          position: "absolute",
        }}
      >
        <filter id="symplynBlob">
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="26"
            result="blur"
          />

          <feColorMatrix
            in="blur"
            mode="matrix"
            values="
              1 0 0 0 0
              0 1 0 0 0
              0 0 1 0 0
              0 0 0 35 -10
            "
          />
        </filter>
      </svg>

      <div
        className="blob-main"
        style={{
          filter: "url(#symplynBlob)",
        }}
      >
        {Array.from({ length: TRAIL_COUNT }).map((_, index) => (
          <div
            key={index}
            ref={(el) => {
              if (el) blobsRef.current[index] = el;
            }}
            className="blob"
            style={{
              width: SIZES[index],
              height: SIZES[index],
              opacity: 0.55,
            }}
          >
            <div
              className="inner-dot"
              style={{
                width: INNER_SIZES[index],
                height: INNER_SIZES[index],
                left: (SIZES[index] - INNER_SIZES[index]) / 2,
                top: (SIZES[index] - INNER_SIZES[index]) / 2,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}