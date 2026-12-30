import {
  GraduationCap,
  Code2,
  Zap,
  Users,
  MapPin,
  Download,
} from "lucide-react";

const PROFILE_IMG = "/10005685961.jpg.jpeg";

const highlights = [
  {
    icon: GraduationCap,
    title: "MCA Student",
    desc: "Computer Applications · 2025–Present",
  },
  {
    icon: Code2,
    title: "MERN Stack",
    desc: "End-to-End Full Stack Dev",
  },
  {
    icon: Zap,
    title: "Quick Learner",
    desc: "Adaptable & Detail-Focused",
  },
  {
    icon: Users,
    title: "Team Player",
    desc: "Clear & Collaborative Mindset",
  },
];

export default function AboutSection() {
  return (
    <section className="pt-14 sm:pt-20 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow */}
        <div className="flex justify-center mb-3" data-aos="fade-up">
          <span className="inline-flex items-center rounded-full border border-[#508D4E]/30 bg-[#508D4E]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#356134]">
            Who I Am
          </span>
        </div>

        {/* Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#181410] text-center mb-3"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          About <span className="text-[#508D4E]">Me</span>
        </h2>

        <p
          className="text-[#554A3F] text-center mb-12 sm:mb-14 max-w-md mx-auto text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-easing="ease-in-out"
        >
          Get to know my background, mindset, and approach to building
        </p>

        <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-14 items-center">
          {/* LEFT — Sculpted Warm Portrait Frame */}
          <div
            className="flex justify-center"
            data-aos="fade-up"
            data-aos-delay="150"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
              {/* Layered Backing Sheet */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-2.5 rounded-[2.25rem] border border-[#E2C8A8] bg-[#F4DFC4]/80 -rotate-3 transition-transform duration-500 group-hover:-rotate-1"
              />

              {/* Main Portrait Card */}
              <div className="relative rounded-[2rem] border border-[#E2C8A8] bg-[#FFFBF5] p-2.5 shadow-[0_24px_55px_-20px_rgba(92,56,22,0.22)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[1.5rem] bg-[#EAD7BF]">
                  <img
                    src={PROFILE_IMG}
                    alt="NaveenKumar R"
                    className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle Dark Gradient + Identity Strip */}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181410]/80 via-[#181410]/30 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-[#181410]/50 backdrop-blur-md px-3.5 py-2.5 text-white">
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight truncate">
                        NaveenKumar R
                      </p>
                      <p className="text-[11px] text-white/80 leading-tight truncate mt-0.5">
                        MERN &amp; Frontend Developer
                      </p>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">
                      <MapPin className="w-3 h-3 text-emerald-300" />
                      Tirupur
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Editorial Story & Bento Highlights */}
          <div
            className="min-w-0 space-y-6"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#181410] leading-snug">
                Turning clear ideas into{" "}
                <span className="text-[#508D4E]">fast, reliable</span> web
                experiences.
              </h3>

              <p className="text-[#4A3F35] text-base sm:text-[1.05rem] leading-relaxed">
                I&apos;m a Computer Science student passionate about{" "}
                <span className="text-[#508D4E] font-semibold">
                  Full Stack Development
                </span>{" "}
                using the MERN stack. From responsive React interfaces to
                structured Node.js &amp; MongoDB backends, I care about both
                usability and clean code.
              </p>

              <p className="text-[#554A3F] text-sm sm:text-base leading-relaxed">
                I enjoy learning modern tooling, polishing subtle UI details,
                and solving real-world problems through practical projects.
              </p>
            </div>

            {/* 2×2 Crisp Bento Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="group flex items-start gap-3.5 p-4 rounded-2xl bg-[#FFFBF5] border border-[#E6D0B5] shadow-[0_8px_20px_-14px_rgba(92,56,22,0.16)] hover:border-[#508D4E]/60 hover:shadow-[0_14px_28px_-14px_rgba(80,141,78,0.22)] hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#508D4E]/25 bg-[#508D4E]/10 text-[#508D4E] transition-all duration-300 group-hover:bg-[#508D4E] group-hover:text-white group-hover:scale-105">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-[#181410] font-bold text-sm sm:text-[15px] leading-tight">
                      {title}
                    </h4>
                    <p className="text-[#6D5F50] text-xs leading-snug mt-1">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Utility Row */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#E6D0B5]">
              <a
                href="/Naveen's_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#181410] hover:bg-[#508D4E] px-5 py-2.5 text-sm font-semibold text-[#FFFBF5] shadow-[0_10px_24px_-8px_rgba(24,20,16,0.35)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6D0B5] bg-[#FFFBF5] px-4 py-2 text-xs font-semibold text-[#554A3F]">
                B.Com IT → MCA · 7.55 CGPA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
