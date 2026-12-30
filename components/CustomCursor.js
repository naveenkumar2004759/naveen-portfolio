import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const updateHoverState = (e) => {
      const isClickable =
        e.target.tagName?.toLowerCase() === "a" ||
        e.target.tagName?.toLowerCase() === "button" ||
        e.target.closest("a") ||
        e.target.closest("button");
        
      setIsHovering(Boolean(isClickable));
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", updateHoverState);

    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", updateHoverState);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          body, a, button, input, textarea {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Inner Dot */}
      <div
        className="fixed top-0 left-0 w-3 h-3 bg-[#508D4E] rounded-full pointer-events-none z-[10000] hidden md:block transition-transform duration-75 shadow-[0_0_10px_rgba(80,141,78,0.45)]"
        style={{
          transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0) scale(${isHovering ? 0 : 1})`,
        }}
      />

      {/* Outer Trailing Ring */}
      <div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-[#508D4E]/50 rounded-full pointer-events-none z-[9999] hidden md:block transition-all duration-300 ease-out shadow-[0_0_15px_rgba(80,141,78,0.2)]"
        style={{
          transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0) scale(${isHovering ? 1.5 : 1})`,
          backgroundColor: isHovering ? "rgba(80, 141, 78, 0.1)" : "transparent",
          borderColor: isHovering ? "#508D4E" : "rgba(80, 141, 78, 0.35)",
        }}
      />
    </>
  );
}
