import {
  ArrowUp,
  Code,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

const CONTACT_DETAILS = [
  {
    label: "Email",
    value: "naveenkumar24712@gmail.com",
    href: "mailto:naveenkumar24712@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 9597452268",
    href: "tel:+919597452268",
    icon: Phone,
  },
  {
    label: "Location",
    value: "Tirupur, Tamil Nadu",
    icon: MapPin,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (!element) {
      return;
    }

    const headerOffset = sectionId === "home" ? 0 : 88;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: Math.max(elementPosition - headerOffset, 0),
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#050b20] text-white">
      <div className="absolute inset-0">
        <div className="absolute left-[-8rem] top-10 h-64 w-64 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-6rem] right-[-4rem] h-72 w-72 rounded-full bg-purple-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-20">
        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_28px_80px_rgba(2,6,23,0.45)] backdrop-blur-xl lg:grid-cols-[1.5fr_0.9fr] lg:p-10">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300">
              <Sparkles className="h-4 w-4" />
              Let&apos;s build something memorable
            </div>

            <div className="space-y-3">
              <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
                Need a responsive portfolio, landing page, or full-stack web app?
              </h2>
              <p className="max-w-2xl text-base leading-7 text-slate-300">
                I enjoy turning ideas into polished digital experiences with clean UI,
                modern frontend tooling, and practical full-stack development.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_16px_36px_rgba(34,211,238,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(59,130,246,0.32)]"
            >
              Start a Conversation
              <Send className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
            >
              View My Work
              <Code className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/80">
                Naveen Kumar
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Full Stack Developer focused on thoughtful, modern web experiences.
              </h3>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-400">
              This portfolio is built to showcase projects, technical growth, and the
              kind of interfaces I like creating: clear, responsive, and user-friendly.
            </p>

            <div className="flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                React
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                Next.js
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                Tailwind CSS
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                MERN Stack
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <div className="mt-5 grid gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-2xl border border-transparent px-4 py-3 text-left text-sm text-slate-300 transition hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="mt-5 space-y-4">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>

                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-1 block break-all text-sm text-slate-400 transition hover:text-cyan-300"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-slate-400">{item.value}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-400">
            Copyright {currentYear} Naveen Kumar. Built with Next.js, React, and Tailwind CSS.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white md:self-auto"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
