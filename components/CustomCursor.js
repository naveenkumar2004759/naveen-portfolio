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
        className="fixed top-0 left-0 w-3 h-3 bg-cyan-400 rounded-full pointer-events-none z-[10000] hidden md:block transition-transform duration-75 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
        style={{
          transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0) scale(${isHovering ? 0 : 1})`,
        }}
      />

      {/* Outer Trailing Ring */}
      <div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-purple-500 rounded-full pointer-events-none z-[9999] hidden md:block transition-all duration-300 ease-out shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        style={{
          transform: `translate3d(calc(${position.x}px - 50%), calc(${position.y}px - 50%), 0) scale(${isHovering ? 1.5 : 1})`,
          backgroundColor: isHovering ? "rgba(34, 211, 238, 0.1)" : "transparent",
          borderColor: isHovering ? "#22d3ee" : "rgba(168, 85, 247, 0.4)",
        }}
      />
    </>
  );
}
