import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Copy,
  Check,
  Clock,
  ArrowUpRight,
  User,
  Github,
  Linkedin,
  Instagram,
  Loader2,
} from "lucide-react";

const EMAIL = "naveenkumar24712@gmail.com";

const TOPICS = [
  "Internship / Job",
  "Freelance Project",
  "Collaboration",
  "Say Hi",
];

const contactInfo = [
  {
    id: "location",
    icon: MapPin,
    title: "Location",
    detail: "New Bus Stand, Tirupur, Tamil Nadu",
  },
  {
    id: "phone",
    icon: Phone,
    title: "Phone",
    detail: "+91 9597452268",
    href: "tel:+919597452268",
  },
  {
    id: "email",
    icon: Mail,
    title: "Email",
    detail: EMAIL,
    href: `mailto:${EMAIL}`,
    copyable: true,
  },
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

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [topic, setTopic] = useState(TOPICS[0]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          topic,
          message: form.message,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Failed to send message. Please try emailing me directly.",
        });
        setLoading(false);
        return;
      }

      setStatus({
        type: "success",
        text:
          data.message ||
          "Message sent successfully! I'll get back to you soon.",
      });
      setForm({ name: "", email: "", mobile: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Failed to send message. Please try emailing me directly.",
      });
    }

    setLoading(false);
  };

  return (
    <section className="pt-14 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow */}
        <div className="flex justify-center mb-3" data-aos="fade-up">
          <span className="inline-flex items-center rounded-full border border-[#508D4E]/30 bg-[#508D4E]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#356134]">
            Get In Touch
          </span>
        </div>

        <h2
          className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#181410] mb-3"
          data-aos="fade-up"
        >
          Let&apos;s Start a{" "}
          <span className="text-[#508D4E]">Conversation</span>
        </h2>

        <p
          className="text-center text-[#554A3F] max-w-md mx-auto mb-12 sm:mb-14 text-sm sm:text-base"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Have an opportunity, project idea, or question? Drop me a message.
        </p>

        <div className="grid lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-10 items-start">
          {/* LEFT — Layered Inquiry Form Card */}
          <div
            className="relative min-w-0"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            {/* Subtle Tilted Backing Sheet */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-2 rounded-[2.1rem] border border-[#E2C8A8] bg-[#F4DFC4]/75 -rotate-1"
            />

            <div className="relative rounded-3xl p-6 sm:p-8 bg-[#FFFBF5] border border-[#E6D0B5] shadow-[0_22px_50px_-20px_rgba(92,56,22,0.2)]">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-5 mb-6 border-b border-[#EBD7BE]">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#181410] leading-tight">
                    Send Me a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6D5F50] mt-1">
                    Pick a topic and send a quick note straight to my inbox.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#508D4E]/25 bg-[#508D4E]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#356134]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#508D4E]" />
                  Direct Mail
                </span>
              </div>

              {/* Topic Selector Pills */}
              <div className="mb-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D5F50] mb-2.5">
                  I&apos;m reaching out about
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopic(item)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#508D4E] border-[#508D4E] text-white shadow-[0_6px_16px_rgba(80,141,78,0.25)]"
                            : "bg-[#FFF0DE]/65 border-[#E2C8A8] text-[#4A3F35] hover:bg-[#F5E2CA] hover:text-[#181410]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#554A3F] mb-1.5"
                    >
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A8A78]" />
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="John Doe"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full bg-[#FFF0DE]/40 border border-[#E2C8A8] pl-10 pr-4 py-3 rounded-xl text-sm text-[#181410] placeholder:text-[#9A8A78] focus:bg-white focus:outline-none focus:border-[#508D4E] focus:ring-2 focus:ring-[#508D4E]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mobile"
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#554A3F] mb-1.5"
                    >
                      Mobile
                    </label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A8A78]" />
                      <input
                        id="contact-mobile"
                        type="tel"
                        placeholder="+91 98765 43210"
                        required
                        value={form.mobile}
                        onChange={(e) =>
                          setForm({ ...form, mobile: e.target.value })
                        }
                        className="w-full bg-[#FFF0DE]/40 border border-[#E2C8A8] pl-10 pr-4 py-3 rounded-xl text-sm text-[#181410] placeholder:text-[#9A8A78] focus:bg-white focus:outline-none focus:border-[#508D4E] focus:ring-2 focus:ring-[#508D4E]/15 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#554A3F] mb-1.5"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A8A78]" />
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-[#FFF0DE]/40 border border-[#E2C8A8] pl-10 pr-4 py-3 rounded-xl text-sm text-[#181410] placeholder:text-[#9A8A78] focus:bg-white focus:outline-none focus:border-[#508D4E] focus:ring-2 focus:ring-[#508D4E]/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#554A3F]"
                    >
                      Message
                    </label>
                    <span className="font-mono text-[10px] font-semibold text-[#8A7A68]">
                      {form.message.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about your project or opportunity..."
                    required
                    maxLength={500}
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full resize-none bg-[#FFF0DE]/40 border border-[#E2C8A8] px-4 py-3 rounded-xl text-sm text-[#181410] placeholder:text-[#9A8A78] focus:bg-white focus:outline-none focus:border-[#508D4E] focus:ring-2 focus:ring-[#508D4E]/15 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-[#181410] hover:bg-[#508D4E] text-[#FFFBF5] font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_12px_26px_-8px_rgba(24,20,16,0.4)] hover:shadow-[0_14px_30px_-8px_rgba(80,141,78,0.45)] hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>
              </form>

              {status && (
                <p
                  role="status"
                  className={`mt-4 p-3.5 rounded-xl border text-sm font-medium text-center ${
                    status.type === "success"
                      ? "text-emerald-800 bg-emerald-50 border-emerald-200"
                      : "text-red-800 bg-red-50 border-red-200"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </div>

          {/* RIGHT — Contact Info & Espresso Availability Card */}
          <div
            className="min-w-0 space-y-4"
            data-aos="fade-up"
            data-aos-delay="180"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;

              if (info.copyable) {
                return (
                  <div
                    key={info.id}
                    className="group flex items-center gap-4 p-5 bg-[#FFFBF5] border border-[#E6D0B5] shadow-[0_10px_24px_-14px_rgba(92,56,22,0.14)] hover:border-[#508D4E]/60 hover:shadow-[0_16px_32px_-14px_rgba(80,141,78,0.2)] hover:-translate-y-0.5 transition-all rounded-2xl"
                  >
                    <a
                      href={info.href}
                      className="flex items-center gap-4 min-w-0 flex-1"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#508D4E]/25 bg-[#508D4E]/10 text-[#508D4E] transition-colors group-hover:bg-[#508D4E] group-hover:text-white">
                        <Icon className="w-5 h-5" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D5F50]">
                            {info.title}
                          </h4>
                          {copied && (
                            <span className="text-[10px] font-bold text-[#356134] bg-[#508D4E]/12 rounded-full px-2 py-0.5">
                              Copied!
                            </span>
                          )}
                        </div>
                        <p className="text-sm sm:text-[15px] font-semibold text-[#181410] break-all mt-0.5">
                          {info.detail}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title={copied ? "Copied!" : "Copy email"}
                      className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2C8A8] bg-[#FFF0DE]/70 text-[#4A3F35] hover:bg-[#181410] hover:text-white hover:border-[#181410] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                );
              }

              const CardTag = info.href ? "a" : "div";

              return (
                <CardTag
                  key={info.id}
                  href={info.href || undefined}
                  className="group flex items-center gap-4 p-5 bg-[#FFFBF5] border border-[#E6D0B5] shadow-[0_10px_24px_-14px_rgba(92,56,22,0.14)] hover:border-[#508D4E]/60 hover:shadow-[0_16px_32px_-14px_rgba(80,141,78,0.2)] hover:-translate-y-0.5 transition-all rounded-2xl"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#508D4E]/25 bg-[#508D4E]/10 text-[#508D4E] transition-colors group-hover:bg-[#508D4E] group-hover:text-white">
                    <Icon className="w-5 h-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D5F50]">
                      {info.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] font-semibold text-[#181410] break-all mt-0.5">
                      {info.detail}
                    </p>
                  </div>

                  {info.href ? (
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#9A8A78] group-hover:text-[#508D4E] transition-colors" />
                  ) : null}
                </CardTag>
              );
            })}

            {/* Espresso Availability + Social Links Card */}
            <div className="rounded-3xl bg-[#181410] p-6 text-[#FFFBF5] shadow-[0_20px_45px_-16px_rgba(24,20,16,0.45)] space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#86C884]">
                    <Clock className="w-3.5 h-3.5" />
                    Quick Response
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFF0DE]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    Available
                  </span>
                </div>
                <p className="text-lg font-extrabold leading-snug mb-1.5">
                  Usually replies within 24 hours.
                </p>
                <p className="text-xs text-[#C8B9A6] leading-relaxed">
                  Open for internships, freelance web projects, and entry-level
                  MERN / Frontend developer opportunities.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A89886] mb-3">
                  Connect Elsewhere
                </p>
                <div className="flex flex-wrap gap-2">
                  {SOCIALS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-[#508D4E] hover:border-[#508D4E] px-3.5 py-2 text-xs font-semibold text-[#FFF0DE] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
