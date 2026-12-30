import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Send,
} from "lucide-react";

const SKILLS = [
  {
    id: "react",
    name: "React.js",
    category: "Frontend",
    level: 85,
    tier: "Core",
    accent: "#0891B2",
    summary:
      "Reusable component architectures, hooks, and smooth interactive UI flows.",
  },
  {
    id: "js",
    name: "JavaScript",
    category: "Frontend",
    level: 80,
    tier: "Strong",
    accent: "#EAB308",
    summary:
      "Modern ES6+ logic, async API handling, DOM behavior, and clean state updates.",
  },
  {
    id: "htmlcss",
    name: "HTML & CSS",
    category: "Frontend",
    level: 90,
    tier: "Core",
    accent: "#E34F26",
    summary:
      "Semantic markup, responsive Grid/Flexbox layouts, and polished animations.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    level: 85,
    tier: "Core",
    accent: "#06B6D4",
    summary:
      "Design-token utility styling for fast, cohesive, mobile-first interfaces.",
  },
  {
    id: "node",
    name: "Node.js",
    category: "Backend",
    level: 80,
    tier: "Strong",
    accent: "#339933",
    summary:
      "Scalable server-side runtime powering authentication, CRUD, and real-time apps.",
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    level: 80,
    tier: "Strong",
    accent: "#86C884",
    summary:
      "Structured middleware, route controllers, validation, and clean API backends.",
  },
  {
    id: "restapi",
    name: "REST API",
    category: "Backend",
    level: 85,
    tier: "Core",
    accent: "#508D4E",
    summary:
      "Predictable JSON endpoints connecting React frontends with backend services.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Backend",
    level: 75,
    tier: "Growing",
    accent: "#47A248",
    summary:
      "Flexible document schemas and queries for products, bookings, and tasks.",
  },
  {
    id: "github",
    name: "Git & GitHub",
    category: "Tools",
    level: 85,
    tier: "Core",
    accent: "#86C884",
    summary:
      "Version control, clean commit history, branching, and project hosting.",
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "Tools",
    level: 90,
    tier: "Core",
    accent: "#1F9CF0",
    summary:
      "Daily editor setup tuned for rapid full-stack debugging and formatting.",
  },
  {
    id: "postman",
    name: "Postman",
    category: "Tools",
    level: 80,
    tier: "Strong",
    accent: "#FF6C37",
    summary:
      "Endpoint testing, request collections, and API response verification.",
  },
];

const CATEGORIES = ["All", "Frontend", "Backend", "Tools"];
const WORKFLOW = ["Design UI", "Build API", "Shape Data", "Ship & Deploy"];

function SkillLogo({ id, isDark = false, className = "w-7 h-7" }) {
  const mono = isDark ? "#FFFBF5" : "#181410";

  switch (id) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <circle cx="12" cy="12" r="2.2" fill="#0891B2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#0891B2" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#0891B2" strokeWidth="1.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.1" stroke="#0891B2" strokeWidth="1.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "js":
      return (
        <svg viewBox="0 0 24 24" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text
            x="12"
            y="16.8"
            textAnchor="middle"
            fontSize="10.2"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="#181410"
          >
            JS
          </text>
        </svg>
      );
    case "htmlcss":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M1.5 3.5L2.8 17.5 8.5 19l5.7-1.5 1.3-14H1.5z" fill="#E34F26" />
          <path d="M8.5 5v12.5l4.4-1.2 1-11.3H8.5z" fill="#EF652A" />
          <path d="M11 6.5l1.1 12.2 4.9 1.3 4.9-1.3L23 6.5H11z" fill="#1572B6" />
          <path d="M17 7.8v10.9l3.7-1 .9-9.9H17z" fill="#33A9DC" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2z" fill="#339933" />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="800"
            fontFamily="sans-serif"
            fill="#FFFFFF"
          >
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="4"
            stroke={mono}
            strokeWidth="1.6"
            strokeOpacity={isDark ? "0.55" : "0.35"}
          />
          <text
            x="12"
            y="15.3"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="700"
            fontFamily="sans-serif"
            fill={mono}
          >
            ex
          </text>
        </svg>
      );
    case "restapi":
      return (
        <Braces
          className={className}
          style={{ color: isDark ? "#86C884" : "#508D4E" }}
        />
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M12.2 2c-.1 0-.2.1-.3.2C10.5 4.4 6.6 8.3 6.6 13.3c0 3.7 2.5 6.2 4.8 7.2l.4 1.5h.8l.3-1.5c2.3-1 4.5-3.4 4.5-7.2 0-5-3.8-8.9-5.2-11.1 0-.1 0-.2 0-.2z"
            fill="#47A248"
          />
          <path d="M12.2 2.2v18.3c2.2-1 4.4-3.4 4.4-7.2 0-4.9-3.1-8.8-4.4-11.1z" fill="#3D8C3E" />
          <path d="M12 10.5v10" stroke="#E8F5E9" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill={mono}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path d="M17.5 21.5L2.4 8c-.4-.4-.4-1 0-1.4l1.2-1.1c.4-.3 1-.3 1.4 0L17.5 16.8v4.7z" fill="#0065A9" />
          <path d="M17.5 2.5L2.4 16c-.4.4-.4 1 0 1.4l1.2 1.1c.4.3 1 .3 1.4 0L17.5 7.2V2.5z" fill="#007ACC" />
          <path d="M17.5 2.5l4 1.9c.3.2.5.5.5.9v13.4c0 .4-.2.7-.5.9l-4 1.9V2.5z" fill="#1F9CF0" />
        </svg>
      );
    case "postman":
      return (
        <span
          className={`inline-flex items-center justify-center rounded-full bg-[#FF6C37] text-white ${className}`}
        >
          <Send className="w-[54%] h-[54%] -translate-x-[1px] translate-y-[1px]" />
        </span>
      );
    default:
      return null;
  }
}

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkillId, setSelectedSkillId] = useState(SKILLS[0].id);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const visibleSkills =
    activeCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const selectedIndex = Math.max(
    0,
    visibleSkills.findIndex((s) => s.id === selectedSkillId)
  );
  const selectedSkill = visibleSkills[selectedIndex] || visibleSkills[0];
  const displayNumber = String(selectedIndex + 1).padStart(2, "0");
  const totalLabel = String(visibleSkills.length).padStart(2, "0");

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    const nextList =
      cat === "All" ? SKILLS : SKILLS.filter((s) => s.category === cat);
    if (nextList.length && !nextList.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(nextList[0].id);
    }
  };

  const stepSkill = (delta) => {
    if (!visibleSkills.length) return;
    const nextIdx =
      (selectedIndex + delta + visibleSkills.length) % visibleSkills.length;
    setSelectedSkillId(visibleSkills[nextIdx].id);
  };

  return (
    <section
      ref={sectionRef}
      className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-x-clip"
    >
      <div className="relative max-w-6xl mx-auto z-10">
        {/* Editorial Header Row */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-[#181410]/15"
          data-aos="fade-up"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#508D4E] mb-2">
              Technical Index · {String(SKILLS.length).padStart(2, "0")} Tools
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.04] text-[#181410]">
              Craft &amp; <span className="italic text-[#508D4E]">Stack</span>
            </h2>
          </div>

          {/* Underline Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat === "All"
                  ? SKILLS.length
                  : SKILLS.filter((s) => s.category === cat).length;
              const isActive = activeCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`group relative pb-2 text-sm sm:text-[15px] tracking-wide transition-colors cursor-pointer ${
                    isActive
                      ? "font-bold text-[#181410]"
                      : "text-[#6D5F50] hover:text-[#181410]"
                  }`}
                >
                  <span>{cat}</span>
                  <sup
                    className={`ml-1 text-[10px] font-bold ${
                      isActive ? "text-[#508D4E]" : "text-[#9A8A78]"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </sup>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left transition-transform duration-300 ${
                      isActive
                        ? "bg-[#508D4E] scale-x-100"
                        : "bg-[#181410]/40 scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Editorial Split: Ruled Index (Left) + Dynamic Dark Showcase Plate (Right) */}
        <div
          className="mt-8 sm:mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.95fr] items-start"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {/* Left: Clean Hairline-Ruled Interactive Skill Ledger */}
          <div className="border-t border-[#181410]/15">
            {visibleSkills.map((skill, idx) => {
              const isSelected = skill.id === selectedSkill.id;
              const rowNum = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={skill.id}
                  type="button"
                  onMouseEnter={() => setSelectedSkillId(skill.id)}
                  onFocus={() => setSelectedSkillId(skill.id)}
                  onClick={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex w-full items-center justify-between gap-4 border-b border-[#181410]/12 px-2 sm:px-4 py-3.5 sm:py-4 text-left transition-all duration-250 cursor-pointer ${
                    isSelected
                      ? "bg-[#181410] text-[#FFFBF5] rounded-xl border-b-transparent shadow-[0_14px_30px_-14px_rgba(24,20,16,0.45)] my-1"
                      : "hover:bg-[#FFFBF5]/75 text-[#181410]"
                  }`}
                >
                  {/* Left: Number + Raw Logo + Name */}
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`w-6 shrink-0 text-[11px] font-bold tracking-wider transition-colors ${
                        isSelected ? "text-[#86C884]" : "text-[#8A7A68]"
                      }`}
                    >
                      {rowNum}
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <SkillLogo
                        id={skill.id}
                        isDark={isSelected}
                        className="w-6 h-6"
                      />
                    </span>

                    <span
                      className={`truncate text-lg sm:text-[1.22rem] tracking-tight transition-transform duration-200 ${
                        isSelected
                          ? "font-bold translate-x-1 text-[#FFFBF5]"
                          : "font-semibold text-[#181410] group-hover:translate-x-1"
                      }`}
                    >
                      {skill.name}
                    </span>
                  </div>

                  {/* Right: Category + Slim Hairline Bar + Level */}
                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                    <span
                      className={`hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                        isSelected ? "text-[#C8B9A6]" : "text-[#7A6B5C]"
                      }`}
                    >
                      {skill.category}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`hidden md:block h-[2px] w-14 overflow-hidden rounded-full ${
                        isSelected ? "bg-white/15" : "bg-[#181410]/12"
                      }`}
                    >
                      <span
                        className={`block h-full rounded-full transition-all duration-700 ease-out ${
                          isSelected ? "bg-[#86C884]" : "bg-[#508D4E]"
                        }`}
                        style={{ width: isVisible ? `${skill.level}%` : "0%" }}
                      />
                    </span>

                    <span
                      className={`w-9 text-right text-xs sm:text-sm font-bold ${
                        isSelected ? "text-[#86C884]" : "text-[#352E27]"
                      }`}
                    >
                      {skill.level}%
                    </span>

                    <ArrowUpRight
                      className={`h-4 w-4 transition-all duration-200 ${
                        isSelected
                          ? "text-[#86C884] opacity-100 translate-x-0"
                          : "text-[#508D4E] opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Studio Showcase Plate (Dark Espresso + Brand Glow) */}
          <div className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2rem] border border-[#2D251E] bg-[#181410] p-7 sm:p-9 text-[#FFFBF5] shadow-[0_30px_70px_-20px_rgba(24,20,16,0.58)] min-h-[430px] flex flex-col justify-between">
              {/* Brand-Colored Ambient Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 right-1/2 translate-x-1/2 h-64 w-64 rounded-full blur-[72px] opacity-28 transition-colors duration-500"
                style={{ backgroundColor: selectedSkill.accent }}
              />

              {/* Giant Subtle Watermark Numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-6 right-5 text-[8rem] sm:text-[9.5rem] font-bold leading-none tracking-tighter text-white/[0.04]"
              >
                {displayNumber}
              </span>

              {/* Top Spec Row */}
              <div className="relative z-10 flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8B9A6]">
                  <span
                    className="h-2 w-2 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: selectedSkill.accent }}
                  />
                  <span>{selectedSkill.category}</span>
                </div>

                <span className="text-[11px] font-bold tracking-[0.2em] text-[#C8B9A6]">
                  {displayNumber} / {totalLabel}
                </span>
              </div>

              {/* Centerpiece: Double Reticle Ring + Large Raw Logo */}
              <div className="relative z-10 my-8 flex flex-col items-center text-center">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/12 mb-6">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2.5 rounded-full border border-dashed border-white/18"
                  />
                  <div className="relative transition-transform duration-300">
                    <SkillLogo
                      id={selectedSkill.id}
                      isDark
                      className="w-16 h-16 drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                    />
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#FFFBF5] leading-tight">
                  {selectedSkill.name}
                </h3>

                <p className="mt-3 max-w-sm text-sm sm:text-[15px] leading-relaxed text-[#D6C7B6]">
                  {selectedSkill.summary}
                </p>
              </div>

              {/* Bottom Mastery Meter + Prev / Next Deck Controls */}
              <div className="relative z-10 pt-5 border-t border-white/10">
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8B9A6]">
                    Proficiency ·{" "}
                    <span className="text-[#86C884]">{selectedSkill.tier}</span>
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold leading-none text-[#FFFBF5]">
                    {isVisible ? selectedSkill.level : 0}%
                  </span>
                </div>

                <div className="h-[3px] w-full rounded-full bg-white/12 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: isVisible ? `${selectedSkill.level}%` : "0%",
                      backgroundColor: selectedSkill.accent,
                    }}
                  />
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-[11px] tracking-[0.12em] text-[#A89886]">
                    Hover any row or use arrows
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepSkill(-1)}
                      aria-label="Previous skill"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#FFFBF5] hover:border-[#86C884] hover:bg-[#508D4E] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSkill(1)}
                      aria-label="Next skill"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#FFFBF5] hover:border-[#86C884] hover:bg-[#508D4E] hover:text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Editorial MERN Workflow Strip */}
        <div
          className="mt-12 sm:mt-14 py-5 border-y border-[#181410]/12 flex flex-col md:flex-row md:items-center justify-between gap-4"
          data-aos="fade-up"
          data-aos-delay="160"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#508D4E]">
            Delivery Workflow
          </span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:text-[15px] text-[#181410]">
            {WORKFLOW.map((step, i) => (
              <div key={step} className="inline-flex items-center gap-4">
                <span className="inline-flex items-baseline gap-1.5 font-semibold">
                  <span className="text-[10px] font-bold text-[#508D4E]">
                    0{i + 1}
                  </span>
                  {step}
                </span>
                {i < WORKFLOW.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-px w-6 bg-[#181410]/25"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
