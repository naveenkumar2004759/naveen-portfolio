import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
];

export default function PortfolioHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = [...NAV_ITEMS, { id: "contact" }]
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      const currentSection = sections.find((section) => {
        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;
        return window.scrollY >= top && window.scrollY < bottom;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (!element) {
      return;
    }

    const headerOffset = 88;
    const elementPosition = element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - headerOffset,
      behavior: "smooth",
    });

    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-2.5 py-2.5 transition-all duration-300 sm:px-6 sm:py-3 ${
          isScrolled
            ? "border-white/10 bg-slate-950/80 shadow-[0_24px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl"
            : "border-cyan-400/20 bg-slate-950/45 backdrop-blur-md"
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToSection("home")}
          className="group flex min-w-0 items-center gap-2.5 text-left sm:gap-3"
          aria-label="Go to home section"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 text-sm font-black text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.35)] sm:h-11 sm:w-11">
            NK
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-white sm:text-base">
              Naveen Kumar
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.28em] text-cyan-300/80 sm:block sm:text-xs">
              MERN Stack Developer
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-2 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-white text-slate-950 shadow-[0_10px_30px_rgba(255,255,255,0.16)]"
                    : "text-slate-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="hidden rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_14px_30px_rgba(34,211,238,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(59,130,246,0.35)] sm:inline-flex"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 sm:h-11 sm:w-11 lg:hidden"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/10 bg-slate-950/95 p-3 shadow-[0_24px_70px_rgba(2,6,23,0.55)] backdrop-blur-xl lg:hidden sm:p-4">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-400 text-slate-950"
                      : "bg-white/[0.03] text-slate-200 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="mt-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-sm font-semibold text-slate-950"
            >
              Contact Me
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
