import { Fragment } from "react";
import {
  Github,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Lock,
} from "lucide-react";

const projects = [
  {
    id: "project-novamart",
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
    id: "project-cakelicious",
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
    id: "project-hotel",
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
    id: "project-taskflow",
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
   {
    id: "project-fitness",
    shortLabel: "Fitness Club",
    category: "Fitness & AI Web App",
    title: "Fitness Club — AI Workout Platform",
    description:
      "Modern fitness club web application featuring an AI-powered workout generator, responsive layout, and clean program showcase.",
    features: [
      "AI Powered Workout Generator",
      "Responsive multi-device fitness layout",
      "Modern workout & program showcase",
    ],
    image: "/fitnez.png",
    tags: ["React", "Tailwind", "Bootstrap", "Next.js"],
    github: "https://github.com/naveenkumar2004759/Fitness-Club",
    demo: "https://fitnuzz.vercel.app/",
    urlLabel: "fitnuzz.vercel.app",
    variant: "light",
    glow: "from-[#FAEBDA] via-[#FFF7ED] to-[#FFFBF5]",
  },

  {
    id: "project-united-enterprise",
    shortLabel: "United Enterprise",
    category: "Enterprise Management Suite",
    title: "United Soft Tech — Enterprise Management",
    description:
      "Unified project and department management suite featuring centralized resource allocation, milestone tracking, and cross-department collaboration.",
    features: [
      "Real-time project orchestration & workflow tracking",
      "Role-governed portal access & security",
      "Department intelligence & status reporting",
    ],
    image: "/united-enterprise.jpg",
    tags: ["C#", "ASP.NET Web Forms", "SQL (T-SQL)", "XML"],
    github: "",
    demo: "https://management.unitedsofttech.co.in/",
    urlLabel: "management.unitedsofttech.co.in",
    isRealtime: true,
    variant: "dark",
    glow: "from-[#1A291C] via-[#1C211A] to-[#181410]",
  },
  {
    id: "project-united-exams",
    shortLabel: "United Exams",
    category: "Online Examination Platform",
    title: "United Softtech — Smart Exam Platform",
    description:
      "Secure, scalable online examination platform for students and institutions to conduct exams, manage assessments, and track performance.",
    features: [
      "Live proctoring & secure online exams",
      "Automated evaluation & instant results",
      "Courses, training modules & student portal",
    ],
    image: "/united-exams.jpg",
    tags: ["C#", "ASP.NET Web Forms", "SQL (T-SQL)", "XML"],
    github: "",
    demo: "https://exams.unitedsofttech.co.in/",
    urlLabel: "exams.unitedsofttech.co.in",
    isRealtime: true,
    variant: "light",
    glow: "from-[#E6F2E5] via-[#F4FAF3] to-[#FFFBF5]",
  },
];

export default function ProjectsSection() {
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
          className="text-[#554A3F] text-center mb-10 sm:mb-14 max-w-lg mx-auto text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="80"
        >
          Full-stack applications crafted with clean architecture and thoughtful UI
        </p>

        {/* Full-Page Sticky Scroll-to-Top Stacking Cards */}
        <div className="pb-8">
          {projects.map((project, index) => {
            const isDark = project.variant === "dark";

            return (
              <Fragment key={project.id}>
                {/* Non-sticky anchor for exact jump scrolling from Hero cards */}
                <div
                  id={project.id}
                  aria-hidden="true"
                  className="h-0 w-full"
                />
                <div
                  className={`sticky transition-all duration-300 ${
                    index < projects.length - 1 ? "mb-10 sm:mb-16" : ""
                  }`}
                  style={{
                    top: `${88 + index * 12}px`,
                    zIndex: index + 1,
                  }}
                >
                  <div
                    className={`group relative grid md:grid-cols-[1.22fr_1fr] min-h-[70vh] md:min-h-[75vh] rounded-[2rem] border overflow-hidden transition-all duration-500 ${
                      project.isRealtime
                        ? isDark
                          ? "bg-[#181410] border-[#86C884]/70 ring-2 ring-[#86C884]/25 shadow-[0_30px_80px_-14px_rgba(80,141,78,0.38)] hover:border-[#86C884]"
                          : "bg-[#FFFBF5] border-[#508D4E]/75 ring-2 ring-[#508D4E]/20 shadow-[0_30px_80px_-14px_rgba(80,141,78,0.28)] hover:border-[#508D4E]"
                        : isDark
                        ? "bg-[#181410] border-[#332A22] shadow-[0_26px_70px_-16px_rgba(24,20,16,0.5)] hover:border-[#508D4E]/70"
                        : "bg-[#FFFBF5] border-[#E6D0B5] shadow-[0_24px_60px_-15px_rgba(120,72,24,0.14)] hover:border-[#508D4E]/60 hover:shadow-[0_30px_70px_-15px_rgba(80,141,78,0.18)]"
                    }`}
                  >
                    {/* Top Highlight Accent Bar for Real-Time Projects */}
                    {project.isRealtime && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1.5 bg-gradient-to-r from-[#3A6B38] via-[#86C884] to-[#508D4E]"
                      />
                    )}
                    {/* Left: Framed Browser Mockup Showcase */}
                    <div
                      className={`relative flex flex-col justify-center p-4 sm:p-8 lg:p-10 bg-gradient-to-br ${project.glow} border-b md:border-b-0 md:border-r overflow-hidden ${
                        isDark ? "border-white/10" : "border-[#E6D0B5]"
                      }`}
                    >
                      {/* Top Counter + Real-Time Badge + Progress Bars */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3 sm:mb-4">
                        <div className="flex flex-wrap items-center gap-2">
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

                          {project.isRealtime && (
                            <span
                              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] shadow-sm ${
                                isDark
                                  ? "bg-[#86C884] text-[#181410]"
                                  : "bg-[#508D4E] text-white"
                              }`}
                            >
                              <span className="relative flex h-2 w-2">
                                <span
                                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                                    isDark ? "bg-[#181410]" : "bg-white"
                                  }`}
                                />
                                <span
                                  className={`relative inline-flex h-2 w-2 rounded-full ${
                                    isDark ? "bg-[#181410]" : "bg-white"
                                  }`}
                                />
                              </span>
                              Real-Time Project
                            </span>
                          )}
                        </div>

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
                        className={`relative flex flex-col w-full rounded-2xl border overflow-hidden ${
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

                          {project.demo ? (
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
                          ) : (
                            <span
                              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[11px] font-mono truncate max-w-[260px] ${
                                isDark
                                  ? "bg-white/5 border-white/10 text-[#D6C7B6]"
                                  : "bg-white border-[#E6D0B5] text-[#6D5F50]"
                              }`}
                            >
                              <Lock className="w-2.5 h-2.5 shrink-0 text-[#508D4E]" />
                              <span className="truncate">{project.urlLabel}</span>
                            </span>
                          )}

                          {project.demo ? (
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
                          ) : (
                            <span aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </div>

                        <div className="relative w-full overflow-hidden bg-[#181410]/5">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="block w-full h-auto group-hover:scale-[1.02] transition-transform duration-700 ease-out"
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
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span
                            className={`inline-block text-xs font-bold uppercase tracking-[0.22em] ${
                              isDark ? "text-[#86C884]" : "text-[#508D4E]"
                            }`}
                          >
                            {project.category}
                          </span>

                          {project.isRealtime && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] ${
                                isDark
                                  ? "border-[#86C884]/45 bg-[#86C884]/15 text-[#C7F2C5]"
                                  : "border-[#508D4E]/35 bg-[#508D4E]/12 text-[#2E572D]"
                              }`}
                            >
                              <Sparkles className="w-3 h-3" />
                              Featured Live Work
                            </span>
                          )}
                        </div>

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
                        {project.tags.length > 0 && (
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
                        )}
                      </div>

                      {/* Links */}
                      <div
                        className={`relative z-10 flex flex-wrap items-center gap-3 pt-5 border-t ${
                          isDark ? "border-white/10" : "border-[#E6D0B5]"
                        }`}
                      >
                        {project.github && (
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
                        )}

                        {project.demo && (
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
                        )}

                        {!project.github && !project.demo && (
                          <span
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] ${
                              isDark
                                ? "border-white/15 bg-white/5 text-[#C8B9A6]"
                                : "border-[#E6D0B5] bg-[#FFF0DE]/70 text-[#6D5F50]"
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#508D4E]" />
                            Links Coming Soon
                          </span>
                        )}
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
