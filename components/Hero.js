import { useState, useEffect } from "react";
import {
  Download,
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  
} from "lucide-react";

const ROLES = ["MERN Stack Developer", "Frontend Developer"];

const SHOWCASE_PROJECTS = [
  {
    targetId: "project-novamart",
    title: "NovaMart",
    subtitle: "E-Commerce",
    image: "/ecommerce.png",
    fanClass: "md:translate-y-5 md:-rotate-6 md:z-10",
  },
  {
    targetId: "project-cakelicious",
    title: "CakeLicious",
    subtitle: "Cake Shop",
    image: "/cake.png",
    fanClass: "md:translate-y-0 md:-rotate-2 md:z-20",
  },
  {
    targetId: "project-hotel",
    title: "Hotel Ops",
    subtitle: "Management",
    image: "/Hotel.png",
    fanClass: "md:translate-y-0 md:rotate-2 md:z-20",
  },
];

const REALTIME_PAIR = [
  {
    targetId: "project-united-enterprise",
    title: "United Soft Tech — Enterprise",
    image: "/united-enterprise.jpg",
    dark: true,
  },
  {
    targetId: "project-united-exams",
    title: "United Softtech — Smart Exams",
    image: "/united-exams.jpg",
    dark: false,
  },
];

const FLOATING_LOGOS = [
  // Left Flank (5)
  {
    name: "React",
    posClass: "left-4 xl:left-10 top-[16%]",
    tiltClass: "-rotate-6",
    animClass: "float-slow-a",
    delay: "0s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#0891B2" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#0891B2" strokeWidth="1.6" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="#0891B2"
          strokeWidth="1.6"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="#0891B2"
          strokeWidth="1.6"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: "CSS",
    posClass: "left-2 xl:left-24 top-[32%]",
    tiltClass: "rotate-6",
    animClass: "float-slow-c",
    delay: "-1.1s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#1572B6" />
        <path d="M12 3.7v16.5l5.9-1.6 1.3-14.9H12z" fill="#33A9DC" />
        <path
          d="M12 5.4H7.2l.2 2.2H12V5.4zm0 4.7H7.6l.2 2.2H12v-2.2zm0 5.8l-2.6-.7-.2-1.8H6.9l.3 3.6 4.8 1.3v-2.4z"
          fill="#EBEBEB"
        />
        <path
          d="M12 5.4v2.2h3.4l-.2 2.5H12v2.2h2.9l-.3 2.9-2.6.7v2.4l4.7-1.3.9-11.6H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    posClass: "left-2 xl:left-7 top-[48%]",
    tiltClass: "rotate-3",
    animClass: "float-slow-b",
    delay: "-1.8s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <text
          x="12"
          y="17"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#181410"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "Bootstrap",
    posClass: "left-4 xl:left-24 top-[64%]",
    tiltClass: "-rotate-6",
    animClass: "float-slow-a",
    delay: "-2.7s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path
          d="M4.3 5.2C4.2 3.4 5.6 2 7.3 2h9.4c1.7 0 3.1 1.4 3 3.2-.1 1.6 0 3.5.5 4.8.5 1.2 1.3 1.8 2.3 1.9v.2c-1 .1-1.8.7-2.3 1.9-.5 1.3-.6 3.2-.5 4.8.1 1.8-1.3 3.2-3 3.2H7.3c-1.7 0-3.1-1.4-3-3.2.1-1.6 0-3.5-.5-4.8-.5-1.2-1.3-1.8-2.3-1.9v-.2c1-.1 1.8-.7 2.3-1.9.5-1.3.6-3.2.5-4.8z"
          fill="#7952B3"
        />
        <path
          d="M9.1 7h4.2c1.8 0 2.9.9 2.9 2.4 0 1-.6 1.9-1.6 2.2v.1c1.3.3 2 1.2 2 2.5 0 1.8-1.3 2.8-3.3 2.8H9.1V7zm2.1 4h1.8c.9 0 1.4-.4 1.4-1.2 0-.7-.5-1.1-1.4-1.1h-1.8V11zm0 4.3h2c1 0 1.6-.5 1.6-1.3 0-.8-.6-1.3-1.6-1.3h-2v2.6z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: "HTML5",
    posClass: "left-2 xl:left-10 top-[80%]",
    tiltClass: "rotate-3",
    animClass: "float-slow-c",
    delay: "-3.4s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26" />
        <path d="M12 3.7v16.5l5.9-1.6 1.3-14.9H12z" fill="#EF652A" />
        <path
          d="M12 10.1H8.4l-.2-2.4H12V5.4H5.7l.6 7H12v-2.3zm0 5.9l-2.6-.7-.2-1.9H6.9l.3 3.7 4.8 1.3V16z"
          fill="#EBEBEB"
        />
        <path
          d="M12 10.1v2.3h2.9l-.3 2.9-2.6.7v2.4l4.8-1.3.6-7H12zm0-4.7v2.3h5.7l.2-2.3H12z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  // Right Flank (5)
  {
    name: "Node.js",
    posClass: "right-4 xl:right-10 top-[16%]",
    tiltClass: "rotate-6",
    animClass: "float-slow-b",
    delay: "-0.8s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path
          d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2z"
          fill="#339933"
        />
        <text
          x="12"
          y="15"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="800"
          fontFamily="sans-serif"
          fill="#FFFFFF"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: "GitHub",
    posClass: "right-2 xl:right-24 top-[32%]",
    tiltClass: "-rotate-6",
    animClass: "float-slow-a",
    delay: "-1.5s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="#181717">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
  {
    name: "MongoDB",
    posClass: "right-2 xl:right-7 top-[48%]",
    tiltClass: "-rotate-3",
    animClass: "float-slow-c",
    delay: "-2.3s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path
          d="M12.2 2c-.1 0-.2.1-.3.2C10.5 4.4 6.6 8.3 6.6 13.3c0 3.7 2.5 6.2 4.8 7.2l.4 1.5h.8l.3-1.5c2.3-1 4.5-3.4 4.5-7.2 0-5-3.8-8.9-5.2-11.1 0-.1 0-.2 0-.2z"
          fill="#47A248"
        />
        <path
          d="M12.2 2.2v18.3c2.2-1 4.4-3.4 4.4-7.2 0-4.9-3.1-8.8-4.4-11.1z"
          fill="#3D8C3E"
        />
        <path d="M12 10.5v10" stroke="#E8F5E9" strokeWidth="0.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "VS Code",
    posClass: "right-4 xl:right-24 top-[64%]",
    tiltClass: "rotate-6",
    animClass: "float-slow-b",
    delay: "-3.0s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path
          d="M17.5 21.5L2.4 8c-.4-.4-.4-1 0-1.4l1.2-1.1c.4-.3 1-.3 1.4 0L17.5 16.8v4.7z"
          fill="#0065A9"
        />
        <path
          d="M17.5 2.5L2.4 16c-.4.4-.4 1 0 1.4l1.2 1.1c.4.3 1 .3 1.4 0L17.5 7.2V2.5z"
          fill="#007ACC"
        />
        <path
          d="M17.5 2.5l4 1.9c.3.2.5.5.5.9v13.4c0 .4-.2.7-.5.9l-4 1.9V2.5z"
          fill="#1F9CF0"
        />
      </svg>
    ),
  },
  {
    name: "Tailwind",
    posClass: "right-2 xl:right-10 top-[80%]",
    tiltClass: "-rotate-3",
    animClass: "float-slow-a",
    delay: "-3.6s",
    icon: (
      <svg viewBox="0 0 24 24" className="w-11 h-11 xl:w-12 xl:h-12" fill="none">
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
];

export default function HeroSection({ onNavigate }) {
  const [displayText, setDisplayText] = useState(ROLES[0]);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && displayText === currentRole) {
      const pause = setTimeout(() => setIsDeleting(true), 2400);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayText === "") {
      const nextPause = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 250);
      return () => clearTimeout(nextPause);
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        currentRole.substring(0, displayText.length + (isDeleting ? -1 : 1))
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const isRoleComplete = !isDeleting && displayText === ROLES[roleIndex];

  const scrollToSection = (sectionId, offset = 0) => {
    if (onNavigate && offset === 0) {
      onNavigate(sectionId);
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{`
        @keyframes heroFloatA {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -12px, 0); }
        }
        @keyframes heroFloatB {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 10px, 0); }
        }
        @keyframes heroFloatC {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -9px, 0); }
        }
        @keyframes heroCursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .role-cursor { animation: heroCursorBlink 0.85s step-end infinite; }
        .float-slow-a { animation: heroFloatA 5.4s ease-in-out infinite; }
        .float-slow-b { animation: heroFloatB 6.1s ease-in-out infinite; }
        .float-slow-c { animation: heroFloatC 4.9s ease-in-out infinite; }
        .float-item:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .role-cursor, .float-slow-a, .float-slow-b, .float-slow-c {
            animation: none;
          }
        }
      `}</style>

      <section className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-6 sm:pb-8 overflow-x-clip bg-transparent text-[#181410]">
        {/* Floating Language & Framework Logos (Left & Right Flanks on Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 max-w-[1300px] mx-auto z-20"
        >
          {FLOATING_LOGOS.map((logo) => (
            <div
              key={logo.name}
              style={{ animationDelay: logo.delay }}
              className={`float-item pointer-events-auto group absolute hover:z-30 cursor-pointer ${logo.posClass} ${logo.animClass}`}
            >
              <div
                className={`relative flex items-center justify-center transition-all duration-300 ease-out drop-shadow-[0_10px_16px_rgba(92,56,22,0.16)] ${logo.tiltClass} group-hover:rotate-0 group-hover:scale-110`}
              >
                {logo.icon}
              </div>
              <span className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 whitespace-nowrap rounded-full bg-[#181410] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#FFFBF5] shadow-[0_6px_14px_rgba(24,20,16,0.22)] opacity-0 -translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0">
                {logo.name}
              </span>
            </div>
          ))}
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
       

        {/* Monumental Display Headline — Name & Typewriter Role */}
        <h1 className="max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[4.6rem] font-extrabold tracking-[-0.045em] leading-[1.04] text-[#181410]">
          NaveenKumar R
          <span className="mt-2 sm:mt-3 flex items-center justify-center min-h-[1.35em] text-[1.6rem] sm:text-4xl lg:text-[3rem] font-bold tracking-[-0.03em] text-[#508D4E]">
            <span className="relative inline-block pb-1">
              {displayText || "\u00A0"}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 14"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-0 w-full h-2 sm:h-2.5 text-[#508D4E]/75"
              >
                <path
                  pathLength="1"
                  d="M3 10.5C64 2 162 1.5 237 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 1,
                    strokeDashoffset: isRoleComplete ? 0 : 1,
                    opacity: isRoleComplete ? 1 : 0,
                    transition: isRoleComplete
                      ? "stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease"
                      : "opacity 0.18s ease, stroke-dashoffset 0.18s ease",
                  }}
                />
              </svg>
            </span>
            <span
              aria-hidden="true"
              className="role-cursor inline-block ml-1.5 h-[0.9em] w-[3px] rounded-full bg-[#508D4E]"
            />
          </span>
        </h1>

        {/* Crisp One-Line Positioning Subtitle */}
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#554A3F] leading-relaxed">
          MCA student turning ideas into fast, clean, and reliable full-stack
          products with React, Next.js, Node.js, and MongoDB.
        </p>

        {/* Action Row + Minimal Social Icons */}
        <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#181410] hover:bg-[#508D4E] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FFFBF5] shadow-[0_14px_30px_-10px_rgba(24,20,16,0.45)] hover:shadow-[0_16px_34px_-10px_rgba(80,141,78,0.4)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <a
            href="/Naveen's_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#D9BFA0] bg-[#FFFBF5] hover:bg-white hover:border-[#181410] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#181410] shadow-[0_6px_18px_rgba(92,56,22,0.06)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
            <span>Resume</span>
          </a>

          <div className="flex items-center gap-2 sm:pl-2 sm:ml-1 sm:border-l sm:border-[#E2C8A8]">
            <a
              href="https://github.com/naveenkumar2004759?tab=overview&from=2026-04-01&to=2026-04-18"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-full border border-[#E2C8A8] bg-[#FFFBF5] text-[#352E27] hover:bg-[#181410] hover:text-[#FFFBF5] hover:border-[#181410] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/naveenkumar-r-1b3384422/?skipRedirect=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-full border border-[#E2C8A8] bg-[#FFFBF5] text-[#352E27] hover:bg-[#508D4E] hover:text-white hover:border-[#508D4E] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/_nxvn._04/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram profile"
              className="p-2.5 rounded-full border border-[#E2C8A8] bg-[#FFFBF5] text-[#352E27] hover:bg-[#181410] hover:text-[#FFFBF5] hover:border-[#181410] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Interactive Fanned Real-Project Preview Deck */}
        <div className="mt-9 sm:mt-11 w-full max-w-4xl">
          <div className="group/deck grid grid-cols-2 gap-3 sm:gap-4 md:flex md:items-end md:justify-center md:gap-0 md:-space-x-6 lg:-space-x-8 pb-2">
            {SHOWCASE_PROJECTS.map((project, idx) => (
              <button
                key={project.title}
                type="button"
                onClick={() => scrollToSection(project.targetId, 96)}
                aria-label={`View ${project.title} — ${project.subtitle}`}
                className={`group/card relative w-full md:w-[225px] lg:w-[250px] shrink-0 text-left rounded-2xl border border-[#E2C8A8] bg-[#FFFBF5] p-1.5 shadow-[0_18px_40px_-16px_rgba(92,56,22,0.22)] transition-all duration-500 ease-out cursor-pointer md:group-hover/deck:opacity-75 md:hover:!opacity-100 hover:rotate-0 hover:-translate-y-3 hover:scale-105 hover:z-40 hover:border-[#508D4E]/70 hover:shadow-[0_26px_55px_-14px_rgba(24,20,16,0.28)] ${project.fanClass}`}
              >
                {/* Mini Browser Dots */}
                <div className="flex items-center justify-between px-2 py-1.5">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-[#7A6B5C]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAD7BF]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
                  />
                  {/* Hover-Only Title Reveal Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181410]/85 via-[#181410]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-visible/card:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover/card:opacity-100 group-hover/card:translate-y-0 group-focus-visible/card:opacity-100 group-focus-visible/card:translate-y-0">
                    <span className="block text-sm font-bold leading-tight text-white truncate">
                      {project.title}
                    </span>
                  </div>
                </div>
              </button>
            ))}

            {/* Card 04: Real-Time Slot (1 visible, hover reveals BOTH Real-Time projects) */}
            <div className="group/realtime relative w-full md:w-[225px] lg:w-[250px] shrink-0 md:translate-y-5 md:rotate-6 md:z-10 hover:rotate-0 hover:-translate-y-3 hover:scale-105 hover:z-40 transition-all duration-500 ease-out md:group-hover/deck:opacity-75 md:hover:!opacity-100">
              {/* Subtle peeking back card hint at rest */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden md:block absolute inset-0 rounded-2xl border border-[#508D4E]/45 bg-[#FFFBF5] translate-x-2 -translate-y-2 rotate-3 shadow-sm transition-all duration-300 group-hover/realtime:opacity-0 group-hover/realtime:scale-95"
              />

              {/* 2nd Real-Time Card: Slides up & reveals on hover / focus-within */}
              <button
                type="button"
                onClick={() => scrollToSection(REALTIME_PAIR[1].targetId, 96)}
                aria-label={`View ${REALTIME_PAIR[1].title}`}
                className="group/card2 absolute bottom-[calc(100%+12px)] right-0 md:-right-4 w-full md:w-[224px] rounded-2xl border border-[#508D4E]/80 bg-[#FFFBF5] p-1.5 text-left shadow-[0_24px_55px_-12px_rgba(80,141,78,0.38)] opacity-0 translate-y-4 scale-95 pointer-events-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] z-50 before:content-[''] before:absolute before:inset-x-0 before:top-full before:h-4 group-hover/realtime:opacity-100 group-hover/realtime:translate-y-0 group-hover/realtime:scale-100 group-hover/realtime:pointer-events-auto group-focus-within/realtime:opacity-100 group-focus-within/realtime:translate-y-0 group-focus-within/realtime:scale-100 group-focus-within/realtime:pointer-events-auto cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-[#3A6B38] via-[#86C884] to-[#508D4E]"
                />
                <div className="flex items-center justify-between px-2 pt-1.5 pb-1">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#356134]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#508D4E]" />
                    Live · 02/02
                  </span>
                </div>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#EAD7BF]/40">
                  <img
                    src={REALTIME_PAIR[1].image}
                    alt={REALTIME_PAIR[1].title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card2:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181410]/85 via-[#181410]/15 to-transparent" />
                  <span className="pointer-events-none absolute inset-x-2.5 bottom-2 block text-xs font-bold leading-tight text-white truncate">
                    {REALTIME_PAIR[1].title}
                  </span>
                </div>
              </button>

              {/* 1st Real-Time Card (Visible in the 4th fanned deck slot) */}
              <button
                type="button"
                onClick={() => scrollToSection(REALTIME_PAIR[0].targetId, 96)}
                aria-label={`View ${REALTIME_PAIR[0].title}`}
                className="group/card relative w-full text-left rounded-2xl border border-[#86C884]/75 bg-[#181410] p-1.5 shadow-[0_20px_45px_-14px_rgba(80,141,78,0.35)] transition-colors duration-300 hover:border-[#86C884] cursor-pointer overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#3A6B38] via-[#86C884] to-[#508D4E]"
                />
                {/* Mini Browser Dots + Live Badge */}
                <div className="flex items-center justify-between px-2 pt-1.5 pb-1">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#86C884]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#86C884]" />
                    </span>
                    Live · 2
                  </span>
                </div>

                {/* Screenshot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0F172A]">
                  <img
                    src={REALTIME_PAIR[0].image}
                    alt={REALTIME_PAIR[0].title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover/card:scale-105"
                  />
                  {/* Hover-Only Name Reveal */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181410]/85 via-[#181410]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/realtime:opacity-100 group-focus-within/realtime:opacity-100" />
                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover/realtime:opacity-100 group-hover/realtime:translate-y-0 group-focus-within/realtime:opacity-100 group-focus-within/realtime:translate-y-0">
                    <span className="block text-xs font-bold leading-tight text-white truncate">
                      {REALTIME_PAIR[0].title}
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
