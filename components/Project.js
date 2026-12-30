import { Fragment, useRef } from "react";
import {
  Github,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from "lucide-react";

const projects = [
  {
    shortLabel: "NovaMart",
    category: "E-Commerce Platform",
    title: "NovaMart — E-Commerce Platform",
    description:
      "Amazon-inspired e-commerce platform featuring product search, shopping cart, user authentication, secure checkout, and an admin dashboard.",
    features: [
      "Product search & dynamic shopping cart",
      "User authentication & secure checkout",
      "Full admin dashboard for inventory",
    ],
    image: "/ecommerce.png",
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/ecommerce",
    demo: "https://novaecommercee.netlify.app/",
    urlLabel: "novaecommercee.netlify.app",
    variant: "light",
    glow: "from-[#FBEAD6] via-[#FFF6EB] to-[#FFFBF5]",
  },
  {
    shortLabel: "CakeLicious",
    category: "Custom Order Web App",
    title: "CakeLicious — Online Cake Shop",
    description:
      "A delightful online cake shopping website with custom cake personalization, smooth ordering flow, and responsive storefront.",
    features: [
      "Custom cake personalization & flavors",
      "Smooth end-to-end ordering flow",
      "Mobile-first responsive storefront",
    ],
    image: "/cake.png",
    tags: ["React", "Next.js", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/caketail",
    demo: "https://caketail.vercel.app/",
    urlLabel: "caketail.vercel.app",
    variant: "dark",
    glow: "from-[#2A221B] via-[#201A15] to-[#181410]",
  },
  {
    shortLabel: "Hotel Ops",
    category: "Real-Time Operations",
    title: "Hotel Management System",
    description:
      "A comprehensive solution for managing hotel operations, including room reservations, real-time guest management, and automated billing.",
    features: [
      "Room reservations & availability view",
      "Real-time guest status updates",
      "Automated invoicing & billing flow",
    ],
    image: "/Hotel.png",
    tags: ["React", "Socket.io", "Node.js"],
    github: "https://github.com/naveenkumar2004759/hotel-managementt",
    demo: "https://hotel-managementt-lake.vercel.app/",
    urlLabel: "hotel-managementt-lake.vercel.app",
    variant: "light",
    glow: "from-[#FAEBDA] via-[#FFF7ED] to-[#FFFBF5]",
  },
  {
    shortLabel: "TaskFlow",
    category: "Productivity & Kanban",
    title: "TaskFlow — Project Tool",
    description:
      "Modern Kanban board with intuitive drag-and-drop workflows, deadline tracking, and seamless team collaboration.",
    features: [
      "Drag-and-drop Kanban task boards",
      "Deadline & priority tracking",
      "Collaborative project workspace",
    ],
    image: "/todo.png",
    tags: ["React", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/todo",
    demo: "https://todo-flame-iota-57.vercel.app/",
    urlLabel: "todo-flame-iota-57.vercel.app",
    variant: "dark",
    glow: "from-[#2A221B] via-[#201A15] to-[#181410]",
  },
];

export default function ProjectsSection() {
  const anchorRefs = useRef([]);

  const jumpToProject = (index) => {
    const anchor = anchorRefs.current[index];
    if (!anchor) return;
    const top = anchor.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  };

  return (
    <section className="relative pt-14 sm:pt-20 pb-24 sm:pb-32 px-3 sm:px-6 lg:px-8 bg-transparent overflow-x-clip">
      <div className="relative w-full max-w-[1400px] mx-auto z-10">
        {/* Eyebrow Pill */}
        <div className="flex justify-center mb-3" data-aos="fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#508D4E]/30 bg-[#508D4E]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#356134]">
            <Sparkles className="w-3.5 h-3.5 text-[#508D4E]" />
            Selected Work
          </span>
        </div>

        {/* Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#181410] text-center mb-3"
          data-aos="fade-up"
        >
          My <span className="text-[#508D4E]">Projects</span>
        </h2>

        <p
          className="text-[#554A3F] text-center mb-7 max-w-lg mx-auto text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          Full-stack applications crafted with clean architecture and thoughtful UI
        </p>

        {/* Quick-Jump Project Index Bar */}
        <div
          className="flex justify-center mb-10 sm:mb-14"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#E2C8A8] bg-[#FFFBF5] p-1.5 shadow-[0_6px_18px_-8px_rgba(92,56,22,0.12)]">
            {projects.map((project, idx) => (
              <button
                key={project.shortLabel}
                type="button"
                onClick={() => jumpToProject(idx)}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#4A3F35] hover:bg-[#508D4E] hover:text-white transition-all duration-200 cursor-pointer"
              >
                <span className="font-mono text-[10px] opacity-70">
                  0{idx + 1}
                </span>
                <span>{project.shortLabel}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Full-Page Sticky Scroll-to-Top Stacking Cards */}
        <div className="pb-8">
          {projects.map((project, index) => {
            const isDark = project.variant === "dark";

            return (
              <Fragment key={project.title}>
                {/* Non-sticky anchor for accurate jump scrolling */}
                <div
                  ref={(el) => {
                    anchorRefs.current[index] = el;
                  }}
                  aria-hidden="true"
                  className="h-0 w-full"
                />

                <div
                  className={`sticky transition-all duration-300 ${
                    index < projects.length - 1 ? "mb-10 sm:mb-16" : ""
                  }`}
                  style={{
                    top: `${88 + index * 16}px`,
                    zIndex: index + 1,
                  }}
                >
                  <div
                    className={`group grid md:grid-cols-[1.22fr_1fr] min-h-[70vh] md:min-h-[75vh] rounded-[2rem] border overflow-hidden transition-all duration-500 ${
                      isDark
                        ? "bg-[#181410] border-[#332A22] shadow-[0_26px_70px_-16px_rgba(24,20,16,0.5)] hover:border-[#508D4E]/70"
                        : "bg-[#FFFBF5] border-[#E6D0B5] shadow-[0_24px_60px_-15px_rgba(120,72,24,0.14)] hover:border-[#508D4E]/60 hover:shadow-[0_30px_70px_-15px_rgba(80,141,78,0.18)]"
                    }`}
                  >
                    {/* Left: Framed Browser Mockup Showcase */}
                    <div
                      className={`relative flex flex-col justify-center p-4 sm:p-8 lg:p-10 bg-gradient-to-br ${project.glow} border-b md:border-b-0 md:border-r overflow-hidden ${
                        isDark ? "border-white/10" : "border-[#E6D0B5]"
                      }`}
                    >
                      {/* Top Counter + Progress Bars */}
                      <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-mono font-bold ${
                            isDark
                              ? "bg-white/10 border-white/15 text-[#FFF0DE]"
                              : "bg-[#FFFBF5]/95 border-[#E2C8A8] text-[#181410] shadow-xs"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-[#508D4E]" />
                          0{index + 1} / 0{projects.length}
                        </span>

                        {/* Stack Progress Indicator */}
                        <div className="hidden sm:flex items-center gap-1.5">
                          {projects.map((_, stepIdx) => (
                            <span
                              key={stepIdx}
                              className={`h-1.5 rounded-full transition-all ${
                                stepIdx === index
                                  ? "w-6 bg-[#508D4E]"
                                  : isDark
                                  ? "w-1.5 bg-white/20"
                                  : "w-1.5 bg-[#DEC4A4]"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Browser Frame */}
                      <div
                        className={`relative flex-1 flex flex-col rounded-2xl border overflow-hidden ${
                          isDark
                            ? "bg-[#120F0C] border-white/10 shadow-[0_24px_50px_rgba(0,0,0,0.45)]"
                            : "bg-white border-[#E2C8A8] shadow-[0_20px_45px_rgba(92,56,22,0.12)]"
                        }`}
                      >
                        <div
                          className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b ${
                            isDark
                              ? "bg-[#1E1915] border-white/10"
                              : "bg-[#FBF3E8] border-[#EBD7BE]"
                          }`}
                        >
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                          </div>

                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-mono truncate max-w-[260px] transition-colors ${
                              isDark
                                ? "bg-white/5 border-white/10 text-[#D6C7B6] hover:border-[#86C884] hover:text-[#86C884]"
                                : "bg-white border-[#E6D0B5] text-[#6D5F50] hover:border-[#508D4E] hover:text-[#508D4E]"
                            }`}
                          >
                            <Lock className="w-2.5 h-2.5 shrink-0 text-[#508D4E]" />
                            <span className="truncate">{project.urlLabel}</span>
                          </a>

                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.shortLabel}`}
                            className={`shrink-0 transition-colors ${
                              isDark
                                ? "text-[#C8B9A6] hover:text-[#86C884]"
                                : "text-[#6D5F50] hover:text-[#508D4E]"
                            }`}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="relative flex-1 min-h-[210px] sm:min-h-[260px] overflow-hidden bg-[#181410]/10">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right: Project Details */}
                    <div
                      className={`relative p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 ${
                        isDark ? "bg-[#181410]" : "bg-[#FFFBF5]"
                      }`}
                    >
                      {/* Giant Subtle Ghost Number */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none hidden sm:block absolute top-6 right-8 text-7xl lg:text-8xl font-extrabold leading-none tracking-tighter ${
                          isDark ? "text-white/[0.04]" : "text-[#181410]/[0.05]"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <div className="relative z-10">
                        <span
                          className={`inline-block text-xs font-bold uppercase tracking-[0.22em] mb-3 ${
                            isDark ? "text-[#86C884]" : "text-[#508D4E]"
                          }`}
                        >
                          {project.category}
                        </span>

                        <h3
                          className={`text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold tracking-tight leading-tight mb-3.5 ${
                            isDark ? "text-[#FFFBF5]" : "text-[#181410]"
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p
                          className={`text-sm sm:text-base leading-relaxed mb-5 ${
                            isDark ? "text-[#D6C7B6]" : "text-[#554A3F]"
                          }`}
                        >
                          {project.description}
                        </p>

                        {/* Key Highlights */}
                        <ul className="space-y-2 mb-6">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium ${
                                isDark ? "text-[#E6D9CA]" : "text-[#352E27]"
                              }`}
                            >
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  isDark ? "text-[#86C884]" : "text-[#508D4E]"
                                }`}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack Tags */}
                        <div>
                          <p
                            className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 ${
                              isDark ? "text-[#A89886]" : "text-[#7A6B5C]"
                            }`}
                          >
                            Tech Stack
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`text-xs font-semibold px-3 py-1 rounded-full border transition-colors ${
                                  isDark
                                    ? "bg-white/6 text-[#FFF0DE] border-white/12 hover:border-[#86C884]/50 hover:text-[#86C884]"
                                    : "bg-[#FFF0DE]/70 text-[#352E27] border-[#E6D0B5] hover:border-[#508D4E]/50 hover:bg-[#508D4E]/10 hover:text-[#356134]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Links */}
                      <div
                        className={`relative z-10 flex flex-wrap items-center gap-3 pt-5 border-t ${
                          isDark ? "border-white/10" : "border-[#E6D0B5]"
                        }`}
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                            isDark
                              ? "border-white/15 bg-white/5 text-[#FFF0DE] hover:bg-[#FFFBF5] hover:text-[#181410]"
                              : "border-[#DEC4A4] bg-[#FFF0DE]/60 text-[#181410] hover:bg-[#181410] hover:text-[#FFFBF5] hover:border-[#181410]"
                          }`}
                        >
                          <Github size={16} />
                          <span>Source Code</span>
                        </a>

                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-[#508D4E] hover:bg-[#3A6B38] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(80,141,78,0.3)] hover:shadow-[0_14px_30px_rgba(80,141,78,0.45)] transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            size={16}
                            className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
