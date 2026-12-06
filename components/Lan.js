import React, { useEffect, useRef } from "react";

export default function Marquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let animationFrame;

    let x = 0;

    const animate = () => {
      x -= 1.5; // speed control

      if (Math.abs(x) >= track.scrollWidth / 2) {
        x = 0; // reset for infinite loop
      }

      track.style.transform = `translateX(${x}px)`;
      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const items = [
    "React",
    "Tailwind CSS",
    "Next.js",
    "Vercel",
    "Node.js",
    "Express",
    "Figma",
    "GitHub",
    "Postman",
    "MongoDB",
    "Netlify",
    "HTML",
    "CSS",
    "JavaScript",
    
  ];

  return (
    <div className="mt-0 lg:mt-[-130px] overflow-hidden bg-[#07102e] py-4 sm:py-8 px-4 whitespace-nowrap">
      <div
        ref={trackRef}
        className="flex gap-8 sm:gap-12 w-max"
      >
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 text-gray-500 tracking-widest text-sm font-semibold"
          >
            <span>{item}</span>
            <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
          </div>
        ))}
      </div>
    </div>
  );
}