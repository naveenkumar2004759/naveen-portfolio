import { useEffect, useRef, useState } from "react";

export default function StickySection({
  children,
  zIndex = 10,
  className = "",
  isFirst = false,
  showHandle = false,
}) {
  const ref = useRef(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const vh = window.innerHeight || 0;
      const height = el.getBoundingClientRect().height || 0;
      // If a section is taller than the viewport, let it scroll fully before pinning at its bottom
      setStickyTop(Math.min(0, Math.round(vh - height)));
    };

    updateTop();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateTop)
        : null;

    if (observer) {
      observer.observe(el);
    }

    window.addEventListener("resize", updateTop, { passive: true });

    return () => {
      if (observer) {
        observer.disconnect();
      }
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "sticky",
        top: `${stickyTop}px`,
        zIndex,
      }}
      className={`w-full overflow-x-clip ${
        isFirst
          ? ""
          : "rounded-t-[2rem] sm:rounded-t-[2.75rem] border-t border-[#E6D0B5] shadow-[0_-20px_60px_rgba(120,72,24,0.08)]"
      } ${className}`}
    >
      {!isFirst && showHandle && (
        <div
          aria-hidden="true"
          className="pointer-events-none flex justify-center pt-3.5"
        >
          <span className="h-1 w-12 rounded-full bg-[#DEC4A4]" />
        </div>
      )}
      {children}
    </div>
  );
}
