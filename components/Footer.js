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
        

        <div className="grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="min-w-0 space-y-5">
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

        </div>
      </div>
    </footer>
  );
}
