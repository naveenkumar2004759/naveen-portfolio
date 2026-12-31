import {
  GraduationCap,
  Award,
  Briefcase,
  Calendar,
  Sparkles,
  MapPin,
  ArrowUpRight,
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
    website: "https://www.hazhtech.com/",
    description:
      "Hands-on training in MongoDB, Express.js, React, and Node.js covering REST APIs, CRUD, aggregation, and data modeling.",
    metric: "Certified",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
    type: "certification",
  },
  {
    year: "Aug 2026",
    shortYear: "Aug 2026",
    title: "Full Stack MERN Development Intern",
    institution: "HazhtechSolutions",
    website: "https://www.hazhtech.com/",
    description:
      "Completed comprehensive training in building full-stack web applications with MongoDB database integration, web design, and deployment.",
    metric: "Internship",
    tags: ["MongoDB", "Full-Stack Web", "Web Design", "Deployment"],
    type: "internship",
  },
  {
    year: "Oct 2026 — Present",
    shortYear: "Oct 2026–Now",
    title: "Full Stack MERN Development Intern",
    subtitle: "Ongoing",
    institution: "United Softtech Solutions",
    website: "https://www.unitedsofttech.co.in/",
    description:
      "Working on live projects, collaborating with the development team to build React.js user interfaces, integrating RESTful APIs with Node.js, and optimizing components across devices and browsers.",
    tags: ["React.js", "Node.js", "REST APIs", "Live Projects"],
    type: "internship",
    isActive: true,
  },
];

export default function EducationSection() {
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
          Education &amp; <span className="text-[#508D4E]">Experience</span>
        </h2>

        <p
          className="text-[#554A3F] text-center mb-12 sm:mb-14 max-w-md mx-auto text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          My academic journey, internships, and full-stack certification
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Rail */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 md:-translate-x-px top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#508D4E] via-[#80AF81] to-[#E6D0B5]"
          />

          <div className="space-y-8 sm:space-y-10">
            {timeline.map((item, idx) => {
              const isCert = item.type === "certification";
              const isIntern = item.type === "internship";
              const Icon = isIntern
                ? Briefcase
                : isCert
                ? Award
                : GraduationCap;
              const typeLabel = isIntern
                ? "Internship"
                : isCert
                ? "Certification"
                : "Academic";
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={`${item.type}-${item.institution}`}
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
                        item.isActive || isCert || isIntern
                          ? "bg-[#508D4E]"
                          : "bg-[#181410]"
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
                      0{idx + 1} · {typeLabel}
                    </span>
                    <p className="text-3xl lg:text-4xl font-extrabold tracking-tight text-[#181410]/85 leading-none">
                      {item.shortYear}
                    </p>
                    {item.location && (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#6D5F50]">
                        <MapPin className="w-3.5 h-3.5 text-[#508D4E]" />
                        {item.location}
                      </span>
                    )}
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
                            {isIntern
                              ? "Internship"
                              : isCert
                              ? "Certificate"
                              : "Education"}
                          </span>
                        </div>

                        <h3
                          className={`font-extrabold text-base sm:text-lg leading-snug mb-1.5 ${
                            item.isActive ? "text-[#FFFBF5]" : "text-[#181410]"
                          }`}
                        >
                          {item.title}
                        </h3>

                        {item.website ? (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/link inline-flex items-center gap-1 text-sm font-semibold mb-1 hover:underline underline-offset-2 transition-colors ${
                              item.isActive
                                ? "text-[#86C884] hover:text-[#C7F2C5]"
                                : "text-[#508D4E] hover:text-[#356134]"
                            }`}
                          >
                            <span>{item.institution}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </a>
                        ) : (
                          <p
                            className={`text-sm font-semibold mb-1 ${
                              item.isActive ? "text-[#86C884]" : "text-[#508D4E]"
                            }`}
                          >
                            {item.institution}
                          </p>
                        )}

                        {item.location && (
                          <p
                            className={`md:hidden inline-flex items-center gap-1 text-xs font-medium mb-2.5 ${
                              item.isActive ? "text-[#C8B9A6]" : "text-[#6D5F50]"
                            }`}
                          >
                            <MapPin className="w-3 h-3 text-[#508D4E]" />
                            {item.location}
                          </p>
                        )}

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
