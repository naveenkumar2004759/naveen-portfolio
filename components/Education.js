import { useState } from "react";
import {
  GraduationCap,
  Award,
  Calendar,
  Sparkles,
  MapPin,
} from "lucide-react";

const timeline = [
  {
    year: "2020 — 2022",
    shortYear: "2020–22",
    location: "Tirupur, TN",
    title: "Higher Secondary (12th Grade)",
    institution: "Kongu Vellalar Matric Higher Secondary School",
    description:
      "Focused on Economics, Commerce, and Accountancy with strong analytical foundations.",
    metric: "75%+",
    tags: ["Economics", "Commerce", "Accountancy"],
    type: "education",
  },
  {
    year: "2022 — 2025",
    shortYear: "2022–25",
    location: "Coimbatore, TN",
    title: "Bachelor of Commerce with Information Technology (B.Com IT)",
    institution: "Sri Ramakrishna College of Arts & Science (Autonomous)",
    description:
      "Graduated with a strong foundation in commerce, programming, and information technology.",
    metric: "CGPA 7.55 / 10",
    tags: ["Commerce", "Programming", "IT Foundations"],
    type: "education",
  },
  {
    year: "2025 — Present",
    shortYear: "2025–Now",
    location: "Erode, TN",
    title: "Master of Computer Applications (MCA)",
    subtitle: "Pursuing",
    institution: "Nandha Engineering College (Autonomous)",
    description:
      "Advancing software engineering and modern full-stack web application development.",
    tags: ["Software Engineering", "Full-Stack Web"],
    type: "education",
    isActive: true,
  },
  {
    year: "2026",
    shortYear: "2026",
    location: "Tirupur, TN",
    title: "Full Stack Developer (MERN Stack) Certification",
    institution: "Hazhtech CDC",
    description:
      "Hands-on training in MongoDB, Express.js, React, and Node.js covering REST APIs, CRUD, aggregation, and data modeling.",
    metric: "Certified",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    type: "certification",
  },
];

const STATS = [
  { label: "Current Degree", value: "MCA", sub: "2025 — Present", dark: true },
  { label: "B.Com IT Score", value: "7.55", sub: "CGPA out of 10" },
  { label: "Certification", value: "MERN", sub: "Full-Stack Certified" },
];

const FILTERS = [
  { id: "all", label: "All Milestones" },
  { id: "education", label: "Education" },
  { id: "certification", label: "Certifications" },
];

export default function EducationSection() {
  const [filter, setFilter] = useState("all");

  const visibleItems =
    filter === "all"
      ? timeline
      : timeline.filter((item) => item.type === filter);

  return (
    <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-x-clip">
      <div className="relative max-w-5xl mx-auto z-10">
        {/* Eyebrow */}
        <div className="flex justify-center mb-3" data-aos="fade-up">
          <span className="inline-flex items-center rounded-full border border-[#508D4E]/30 bg-[#508D4E]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#356134]">
            Credentials
          </span>
        </div>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#181410] text-center mb-3"
          data-aos="fade-up"
          data-aos-delay="60"
        >
          Education &amp; <span className="text-[#508D4E]">Certifications</span>
        </h2>

        <p
          className="text-[#554A3F] text-center mb-8 sm:mb-10 max-w-md mx-auto text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          My academic journey and practical full-stack training
        </p>

        {/* Compact Summary Stats Strip */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 max-w-3xl mx-auto mb-8"
          data-aos="fade-up"
          data-aos-delay="120"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-0.5 ${
                stat.dark
                  ? "bg-[#181410] border-[#181410] text-[#FFFBF5] shadow-[0_14px_30px_-14px_rgba(24,20,16,0.45)]"
                  : "bg-[#FFFBF5] border-[#E6D0B5] text-[#181410] shadow-[0_10px_24px_-14px_rgba(92,56,22,0.14)]"
              }`}
            >
              <p
                className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-1 ${
                  stat.dark ? "text-[#86C884]" : "text-[#508D4E]"
                }`}
              >
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-none">
                {stat.value}
              </p>
              <p
                className={`text-xs mt-1.5 font-medium ${
                  stat.dark ? "text-[#C8B9A6]" : "text-[#6D5F50]"
                }`}
              >
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Track */}
        <div
          className="flex justify-center mb-12 sm:mb-14"
          data-aos="fade-up"
          data-aos-delay="140"
        >
          <div
            role="tablist"
            aria-label="Filter education and certifications"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E2C8A8] bg-[#FFFBF5] p-1 shadow-[0_6px_18px_-8px_rgba(92,56,22,0.12)]"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#508D4E] text-white shadow-[0_6px_16px_rgba(80,141,78,0.28)]"
                      : "text-[#554A3F] hover:bg-[#FFF0DE] hover:text-[#181410]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Rail */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 md:-translate-x-px top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#508D4E] via-[#80AF81] to-[#E6D0B5]"
          />

          <div className="space-y-8 sm:space-y-10">
            {visibleItems.map((item, idx) => {
              const isCert = item.type === "certification";
              const Icon = isCert ? Award : GraduationCap;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.title}
                  className={`relative group grid md:grid-cols-2 items-center gap-0 md:gap-12`}
                  data-aos="fade-up"
                  data-aos-delay={140 + idx * 70}
                >
                  {/* Milestone Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-7 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center">
                    {item.isActive && (
                      <span className="absolute h-8 w-8 rounded-full bg-[#508D4E]/25 animate-ping" />
                    )}
                    <span
                      className={`relative h-4 w-4 rounded-full border-[3px] border-[#FFF0DE] shadow-[0_0_0_2px_rgba(80,141,78,0.35)] transition-transform duration-300 group-hover:scale-125 ${
                        item.isActive || isCert ? "bg-[#508D4E]" : "bg-[#181410]"
                      }`}
                    />
                  </div>

                  {/* Opposite-Side Editorial Year & Location Stamp (Desktop) */}
                  <div
                    className={`hidden md:flex flex-col ${
                      isEven
                        ? "md:order-2 items-start text-left pl-2"
                        : "md:order-1 items-end text-right pr-2"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#508D4E] mb-1">
                      0{idx + 1} · {isCert ? "Certification" : "Academic"}
                    </span>
                    <p className="text-3xl lg:text-4xl font-extrabold tracking-tight text-[#181410]/85 leading-none">
                      {item.shortYear}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#6D5F50]">
                      <MapPin className="w-3.5 h-3.5 text-[#508D4E]" />
                      {item.location}
                    </span>
                  </div>

                  {/* Card Slot */}
                  <div
                    className={`relative w-full pl-11 md:pl-0 ${
                      isEven ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    {/* Subtle Horizontal Connector Line (Desktop) */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-0.5 w-6 bg-[#E2C8A8] ${
                        isEven ? "-right-6" : "-left-6"
                      }`}
                    />

                    <div
                      className={`relative overflow-hidden p-5 sm:p-6 rounded-3xl border transition-all duration-300 group-hover:-translate-y-1 ${
                        item.isActive
                          ? "bg-[#181410] border-[#181410] text-[#FFFBF5] shadow-[0_20px_45px_-16px_rgba(24,20,16,0.42)]"
                          : "bg-[#FFFBF5] border-[#E6D0B5] text-[#181410] shadow-[0_12px_30px_-16px_rgba(92,56,22,0.16)] hover:border-[#508D4E]/60 hover:shadow-[0_18px_36px_-16px_rgba(80,141,78,0.2)]"
                      }`}
                    >
                      {/* Ghost Step Number */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none select-none absolute -bottom-3 right-4 text-6xl font-extrabold leading-none ${
                          item.isActive
                            ? "text-white/[0.04]"
                            : "text-[#181410]/[0.045]"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <div className="relative z-10">
                        {/* Badge Row */}
                        <div className="flex flex-wrap items-center gap-2 mb-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${
                              item.isActive
                                ? "bg-white/10 text-[#FFF0DE] border-white/15"
                                : "bg-[#FFF0DE] text-[#4A3F35] border-[#E6D0B5]"
                            }`}
                          >
                            <Calendar className="w-3 h-3" />
                            {item.year}
                          </span>

                          {item.subtitle && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#508D4E] text-white">
                              <Sparkles className="w-3 h-3" />
                              {item.subtitle}
                            </span>
                          )}

                          {item.metric && (
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#508D4E]/12 text-[#356134] border border-[#508D4E]/25">
                              {item.metric}
                            </span>
                          )}

                          <span
                            className={`md:hidden inline-flex items-center gap-1 text-[11px] font-semibold ml-auto ${
                              item.isActive
                                ? "text-[#C8B9A6]"
                                : "text-[#6D5F50]"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5 text-[#508D4E]" />
                            {isCert ? "Certificate" : "Education"}
                          </span>
                        </div>

                        <h3
                          className={`font-extrabold text-base sm:text-lg leading-snug mb-1.5 ${
                            item.isActive ? "text-[#FFFBF5]" : "text-[#181410]"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`text-sm font-semibold mb-1 ${
                            item.isActive ? "text-[#86C884]" : "text-[#508D4E]"
                          }`}
                        >
                          {item.institution}
                        </p>

                        <p
                          className={`md:hidden inline-flex items-center gap-1 text-xs font-medium mb-2.5 ${
                            item.isActive ? "text-[#C8B9A6]" : "text-[#6D5F50]"
                          }`}
                        >
                          <MapPin className="w-3 h-3 text-[#508D4E]" />
                          {item.location}
                        </p>

                        <p
                          className={`text-sm leading-relaxed mt-1.5 mb-4 ${
                            item.isActive ? "text-[#D6C7B6]" : "text-[#554A3F]"
                          }`}
                        >
                          {item.description}
                        </p>

                        {/* Coursework / Skill Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                item.isActive
                                  ? "bg-white/8 border-white/12 text-[#FFF0DE]"
                                  : "bg-[#FFF0DE]/70 border-[#E6D0B5] text-[#4A3F35]"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
