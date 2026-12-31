import { useEffect, useRef, useState } from "react";

const TRAIL_COUNT = 6;

export default function CustomCursor() {
  const leadRef = useRef(null);
  const trailRefs = useRef([]);

  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTextField, setIsTextField] = useState(false);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    setIsEnabled(true);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const target = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -100,
      y: -100,
    }));
    let rafId = null;
    let hasMoved = false;

    const animate = () => {
      rafId = null;

      if (leadRef.current) {
        leadRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }

      let isSettled = true;

      if (!prefersReducedMotion) {
        let prevX = target.x + 9;
        let prevY = target.y + 12;

        for (let i = 0; i < TRAIL_COUNT; i++) {
          const ease = 0.34 - i * 0.032;
          const dx = prevX - trail[i].x;
          const dy = prevY - trail[i].y;
          trail[i].x += dx * ease;
          trail[i].y += dy * ease;

          if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
            isSettled = false;
          }

          prevX = trail[i].x;
          prevY = trail[i].y;

          const node = trailRefs.current[i];
          if (node) {
            node.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0) translate(-50%, -50%)`;
          }
        }
      }

      if (!isSettled) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const handleMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!hasMoved) {
        for (let i = 0; i < TRAIL_COUNT; i++) {
          trail[i].x = e.clientX + 9;
          trail[i].y = e.clientY + 12;
        }
        hasMoved = true;
      }
      setIsVisible(true);
      startLoop();
    };

    const handleOver = (e) => {
      const el = e.target;
      if (!(el instanceof Element)) return;

      const textInput = el.closest(
        'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'
      );
      setIsTextField(Boolean(textInput));

      const clickable = el.closest('a, button, [role="button"], [role="tab"]');
      setIsHovering(Boolean(clickable) && !textInput);
    };

    const handleDown = (e) => {
      setIsPressed(true);
      if (prefersReducedMotion) return;
      const id = Date.now() + Math.random();
      setBursts((prev) => [
        ...prev.slice(-3),
        { id, x: e.clientX, y: e.clientY },
      ]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 520);
    };

    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    window.addEventListener("mouseup", handleUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isEnabled) return null;

  const showCursor = isVisible && !isTextField;

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          body, a, button, [role="button"], [role="tab"] {
            cursor: none !important;
          }
          input, textarea, select, [contenteditable="true"] {
            cursor: text !important;
          }
        }
        @keyframes cursorPointerGlow {
          0%, 100% { filter: drop-shadow(0 4px 10px rgba(80, 141, 78, 0.35)); }
          50% { filter: drop-shadow(0 6px 16px rgba(80, 141, 78, 0.6)); }
        }
        @keyframes cursorClickRipple {
          0% {
            opacity: 0.85;
            transform: translate(-50%, -50%) scale(0.35);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2.2);
          }
        }
        .cursor-lead-glow {
          animation: cursorPointerGlow 2s ease-in-out infinite;
        }
        .cursor-burst {
          animation: cursorClickRipple 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .cursor-lead-glow, .cursor-burst {
            animation: none;
          }
        }
      `}</style>

      {/* Ephemeral Click Ripple Ring (Only on click) */}
      {bursts.map((burst) => (
        <span
          key={burst.id}
          aria-hidden="true"
          className="cursor-burst pointer-events-none fixed z-[9998] hidden md:block h-6 w-6 rounded-full border-2 border-[#508D4E]"
          style={{ left: burst.x, top: burst.y }}
        />
      ))}

      {/* Smooth Fluid Comet Trail (Round Micro-Dots) */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => {
        const size = Math.max(3.5, 9 - i * 1);
        const maxOpacity = (1 - i / (TRAIL_COUNT + 1)) * 0.5;

        return (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            aria-hidden="true"
            className={`pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block transition-opacity duration-200 ${
              showCursor && !isHovering ? "opacity-100" : "opacity-0"
            }`}
          >
            <span
              className="block rounded-full bg-[#508D4E]"
              style={{
                width: size,
                height: size,
                opacity: maxOpacity,
              }}
            />
          </div>
        );
      })}

      {/* Sleek Tapered Vector Pointer (Figma / Modern Studio Shape) */}
      <div
        ref={leadRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[10000] hidden md:block transition-opacity duration-150 ${
          showCursor ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className={`origin-top-left transition-transform duration-150 ease-out ${
            isPressed ? "scale-90" : isHovering ? "scale-110" : "scale-100"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-6 w-6 cursor-lead-glow -translate-x-[2px] -translate-y-[2px] transition-colors duration-200`}
            fill="none"
          >
            <path
              d="M3 2.5L20 11.2L12.4 13.4L9.2 21L3 2.5Z"
              fill={isHovering ? "#181410" : "#508D4E"}
              stroke={isHovering ? "#86C884" : "#FFFBF5"}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
