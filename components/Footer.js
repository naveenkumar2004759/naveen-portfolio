import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Instagram,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/naveenkumar2004759?tab=overview&from=2026-04-01&to=2026-04-18",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/naveenkumar-r-1b3384422/?skipRedirect=true",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_nxvn._04/",
    icon: Instagram,
  },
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
    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(elementPosition, 0),
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#181410] text-[#FFFBF5]">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 pb-8 pt-14 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.75fr_1fr]">
          {/* Brand Column */}
          <div className="min-w-0 space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#508D4E] text-sm font-extrabold text-white">
                NK
              </span>
              <div>
                <p className="text-base font-bold text-[#FFFBF5] leading-tight">
                  NaveenKumar R
                </p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#86C884] font-semibold">
                  MERN · Frontend
                </p>
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#FFF0DE] leading-snug max-w-md">
              Building clean, dependable web experiences with care.
            </h3>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FFF0DE] hover:bg-[#508D4E] hover:border-[#508D4E] hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8B9A6] mb-4">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-xl px-3 py-2 text-left text-sm font-medium text-[#E6D9CA] transition hover:bg-white/8 hover:text-[#86C884] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#C8B9A6] mb-4">
              Get In Touch
            </h4>
            <div className="space-y-3">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#508D4E]/20 text-[#86C884]">
                      <Icon className="h-4 w-4" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C8B9A6]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="block break-all text-sm font-medium text-[#FFFBF5] transition hover:text-[#86C884]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[#FFFBF5]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs sm:text-sm text-[#C8B9A6] text-center sm:text-left">
            &copy; {currentYear} NaveenKumar R. Built with Next.js, React &amp; Tailwind CSS.
          </p>

          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-[#508D4E] hover:border-[#508D4E] px-4 py-2 text-xs font-semibold text-[#FFF0DE] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
