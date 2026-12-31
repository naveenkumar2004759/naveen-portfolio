import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Github } from "lucide-react";

const GITHUB_URL =
  "https://github.com/naveenkumar2004759?tab=overview&from=2026-04-01&to=2026-04-18";

const RESUME_URL = "/Naveen's_Resume.pdf";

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const navRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 30);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        maxScroll > 0 ? Math.min(100, Math.max(0, (scrollY / maxScroll) * 100)) : 0
      );

      const sectionIds = [...NAV_ITEMS.map((item) => item.id), "contact"];
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const anchorTop = el.getBoundingClientRect().top + scrollY;
        if (scrollY + 180 >= anchorTop) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const activeBtn = itemRefs.current[activeSection];
      if (!activeBtn || !navRef.current) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }

      setIndicator({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(elementPosition, 0),
      behavior: "smooth",
    });

    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const activeLabel =
    NAV_ITEMS.find((item) => item.id === activeSection)?.label || "Contact";

  const focusRingClass = isScrolled
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#86C884] focus-visible:ring-offset-2 focus-visible:ring-offset-[#181410]"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#508D4E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF0DE]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled
            ? "bg-[#181410]/92 text-[#FFFBF5] border-b border-white/10 shadow-[0_18px_48px_-18px_rgba(24,20,16,0.58)] backdrop-blur-xl"
            : "bg-[#FFF0DE]/72 text-[#181410] border-b border-[#181410]/10 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled ? "py-2.5" : "py-4"
          }`}
        >
          {/* Left: Custom Geometric NK Hex Monogram & Serif Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            aria-label="Go to home section"
            className={`group flex min-w-0 items-center gap-3 rounded-lg text-left cursor-pointer ${focusRingClass}`}
          >
            <span
              className="relative flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 40" className="h-full w-full drop-shadow-[0_6px_14px_rgba(24,20,16,0.18)]" fill="none">
                <path
                  d="M20 2.5L35 11v18L20 37.5 5 29V11L20 2.5Z"
                  fill={isScrolled ? "#508D4E" : "#181410"}
                  stroke={isScrolled ? "#86C884" : "#508D4E"}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  className="transition-colors duration-300"
                />
                {/* Interlocking N */}
                <path
                  d="M11.5 26.5V13.5L20 26.5V13.5"
                  stroke="#FFFBF5"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Interlocking K Arms */}
                <path
                  d="M20 20.8L28 13.5M22.4 18.6L28.5 26.5"
                  stroke={isScrolled ? "#181410" : "#86C884"}
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-colors duration-300"
                />
                {/* Accent Spark Dot */}
                <circle
                  cx="30.5"
                  cy="10"
                  r="1.9"
                  fill={isScrolled ? "#FFFBF5" : "#86C884"}
                />
              </svg>
            </span>

            <span className="min-w-0 leading-none">
              <span
                className={`block truncate text-[16px] sm:text-[18px] font-bold tracking-tight transition-colors ${
                  isScrolled ? "text-[#FFFBF5]" : "text-[#181410]"
                }`}
              >
                NaveenKumar R
              </span>
              <span
                className={`mt-1 hidden sm:block text-[10.5px] font-medium tracking-[0.16em] uppercase transition-colors ${
                  isScrolled ? "text-[#C8B9A6]" : "text-[#6D5F50]"
                }`}
              >
                Full-Stack Developer
              </span>
            </span>
          </button>

          {/* Center: Gliding Pill Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className={`relative hidden lg:flex items-center rounded-full border p-1 transition-colors duration-300 ${
              isScrolled
                ? "border-white/12 bg-white/[0.06]"
                : "border-[#181410]/10 bg-[#FFFBF5]/75 shadow-[0_4px_20px_-8px_rgba(92,56,22,0.12)]"
            }`}
          >
            {/* Gliding Active Background Indicator */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-1 bottom-1 rounded-full transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isScrolled
                  ? "bg-[#508D4E] shadow-[0_4px_14px_rgba(80,141,78,0.45)]"
                  : "bg-[#181410] shadow-[0_4px_14px_rgba(24,20,16,0.22)]"
              }`}
              style={{
                left: indicator.left,
                width: indicator.width,
                opacity: indicator.visible ? 1 : 0,
              }}
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative z-10 rounded-full px-4.5 py-1.5 text-[14.5px] tracking-[0.02em] transition-colors duration-200 cursor-pointer ${focusRingClass} ${
                    isActive
                      ? "font-semibold text-[#FFFBF5]"
                      : isScrolled
                      ? "text-[#D6C7B6] hover:text-white"
                      : "text-[#4A3F35] hover:text-[#181410]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Clean Utility & Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative hidden xl:inline-flex items-center py-1 text-[14px] font-medium tracking-[0.02em] transition-colors ${focusRingClass} ${
                isScrolled
                  ? "text-[#D6C7B6] hover:text-[#FFFBF5]"
                  : "text-[#4A3F35] hover:text-[#181410]"
              }`}
            >
              
            </a>


            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className={`group hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold tracking-[0.02em] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${focusRingClass} ${
                isScrolled
                  ? "bg-[#FFFBF5] text-[#181410] hover:bg-[#508D4E] hover:text-white shadow-[0_8px_22px_-8px_rgba(0,0,0,0.45)]"
                  : "bg-[#508D4E] text-white hover:bg-[#181410] shadow-[0_8px_22px_-8px_rgba(80,141,78,0.5)]"
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer ${focusRingClass} ${
                isScrolled
                  ? "border-white/15 bg-white/[0.06] text-[#FFFBF5] hover:bg-white/15"
                  : "border-[#181410]/15 bg-[#FFFBF5]/85 text-[#181410] hover:bg-[#181410] hover:text-[#FFFBF5]"
              }`}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Ultra-Fine Scroll Progress Rule */}
        <span
          aria-hidden="true"
          className={`block h-[1.5px] w-full ${
            isScrolled ? "bg-white/8" : "bg-[#181410]/6"
          }`}
        >
          <span
            className={`block h-full transition-[width] duration-150 ease-out ${
              isScrolled
                ? "bg-gradient-to-r from-[#508D4E] via-[#86C884] to-[#C7F2C5]"
                : "bg-gradient-to-r from-[#508D4E]/70 via-[#508D4E] to-[#181410]"
            }`}
            style={{ width: `${scrollProgress}%` }}
          />
        </span>

        {/* Mobile Editorial Menu Sheet */}
        {isMenuOpen && (
          <div
            className={`border-t px-5 py-6 shadow-[0_28px_60px_-14px_rgba(24,20,16,0.4)] backdrop-blur-2xl lg:hidden ${
              isScrolled
                ? "border-white/10 bg-[#181410]/98 text-[#FFFBF5]"
                : "border-[#181410]/10 bg-[#FFFBF5]/98 text-[#181410]"
            }`}
          >
            <div className="mx-auto max-w-7xl">
              <div
                className={`mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] ${
                  isScrolled ? "text-[#8A7A68]" : "text-[#7A6B5C]"
                }`}
              >
                <span>Menu</span>
                <span className={isScrolled ? "text-[#86C884]" : "text-[#508D4E]"}>
                  {activeLabel}
                </span>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex items-center justify-between border-b py-3.5 text-left transition-colors cursor-pointer ${focusRingClass} ${
                        isScrolled ? "border-white/10" : "border-[#181410]/10"
                      } ${
                        isActive
                          ? isScrolled
                            ? "text-[#86C884] font-bold"
                            : "text-[#508D4E] font-bold"
                          : isScrolled
                          ? "text-[#E6D9CA] hover:text-white"
                          : "text-[#2E2720] hover:text-[#181410]"
                      }`}
                    >
                      <span className="text-2xl tracking-tight">{item.label}</span>
                      <span className="flex items-center gap-2">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full ${
                              isScrolled ? "bg-[#86C884]" : "bg-[#508D4E]"
                            }`}
                          />
                        )}
                        <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  );
                })}

                <div className="mt-5 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection("contact")}
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-semibold transition-colors cursor-pointer ${focusRingClass} ${
                      isScrolled
                        ? "bg-[#508D4E] text-white hover:bg-[#3A6B38]"
                        : "bg-[#181410] text-[#FFFBF5] hover:bg-[#508D4E]"
                    }`}
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${focusRingClass} ${
                        isScrolled
                          ? "border-white/15 bg-white/[0.06] text-[#FFFBF5] hover:bg-white/15"
                          : "border-[#181410]/15 bg-[#FFF0DE]/80 text-[#181410] hover:bg-[#F5E2CA]"
                      }`}
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${focusRingClass} ${
                        isScrolled
                          ? "border-white/15 bg-white/[0.06] text-[#FFFBF5] hover:bg-white/15"
                          : "border-[#181410]/15 bg-[#FFF0DE]/80 text-[#181410] hover:bg-[#F5E2CA]"
                      }`}
                    >
                      <span>Resume</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop Overlay when Mobile Drawer is Open */}
      {isMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu backdrop"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-[65] bg-[#181410]/40 backdrop-blur-[2px] lg:hidden cursor-default"
        />
      )}
    </>
  );
}
