
import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Code,
  Coffee,
  Instagram,
} from "lucide-react";

export default function HeroSection() {
  const titles = [
    "Naveen Kumar",
    "MERN Stack Developer",
    "Full Stack Web Developer",
  ];
  const [displayText, setDisplayText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let typingSpeed = isDeleting ? 50 : 150; // Deleting is faster than typing

    if (!isDeleting && displayText === currentTitle) {
      // Pause at the end of the word before starting to delete
      const pause = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(pause);
    } else if (isDeleting && displayText === "") {
      // Move to the next word when fully deleted
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setDisplayText(currentTitle.substring(0, displayText.length + (isDeleting ? -1 : 1)));
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIndex]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{`
        .blinking-cursor {
          animation: blinkingCursor 0.8s step-end infinite;
        }

        @keyframes blinkingCursor {
          0%, 100% { border-right-color: #22d3ee; }
          50% { border-right-color: transparent; }
        }
      `}</style>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center px-4 py-8 sm:px-6 sm:py-0 pt-20 sm:pt-24 overflow-hidden bg-[#07102e]"
      >
        {/* Background Effects */}
        <div className="absolute top-[-10%] left-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 sm:w-96 sm:h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="min-w-0 space-y-6 sm:space-y-8 flex flex-col justify-center text-center lg:text-left animate-fade-in order-1 lg:order-1">
            <div className="space-y-4 sm:space-y-6">
              <h1
                className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight animate-slide-down"
                data-aos="fade-right"
                data-aos-delay="200"
                data-aos-easing="ease-in-out"
              >
                I'm  <br className="hidden sm:block" />
                <span className="inline-block border-r-4 border-cyan-400 blinking-cursor pr-2 py-1 mt-2 sm:mt-0 max-w-full break-words">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                    {displayText || "\u200B"}
                  </span>
                </span>
              </h1>

              <h2 className="text-lg sm:text-xl md:text-2xl text-slate-300 flex justify-center lg:justify-start items-center gap-3 font-medium animate-slide-up">
                <Code className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-400" />
                MERN Stack Developer
              </h2>

              <p className="text-slate-400 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Passionate about building modern web applications using React,
                HTML & CSS, and full-stack technologies. I love creating clean and
                user-friendly interfaces.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4 animate-fade-in-delay-2">
              <button
                onClick={() => scrollToSection("projects")}
                className="group relative w-full sm:w-auto justify-center px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all hover:-translate-y-1 flex items-center"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="/Naveen's_Resume.pdf"
                target="_blank"
                className="group w-full sm:w-auto justify-center px-6 py-3 border border-slate-600 text-slate-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-950/30 font-medium rounded-full transition-all hover:-translate-y-1 flex items-center"
              >
                <Download className="mr-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                Resume
              </a>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 pt-4 sm:pt-6 border-t border-slate-800/60 animate-fade-in-delay-3">
              <span className="text-slate-400 font-medium text-sm sm:text-base">Connect with me:</span>
              <div className="flex gap-3 sm:gap-4">
                <a href="https://github.com/naveenkumar2004759?tab=overview&from=2026-04-01&to=2026-04-18" target="_blank" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-cyan-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/naveenkumar-r-1b3384422/?skipRedirect=true" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-blue-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/_nxvn._04/" target="_blank" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-purple-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT - CREATIVE VISUAL */}
          <div className="min-w-0 relative w-full max-w-[270px] sm:max-w-md mx-auto aspect-square flex items-center justify-center my-6 sm:my-8 lg:my-0 lg:mt-[-130px] order-2 lg:order-2">
            {/* Outer rotating dashed ring */}
            <div className="absolute inset-0 border-2 border-slate-700/50 border-dashed rounded-full animate-[spin_20s_linear_infinite]"></div>
            {/* Inner rotating dotted ring */}
            <div className="absolute inset-8 sm:inset-10 border-2 border-cyan-500/20 border-dotted rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

            {/* Central Text & Glowing Core */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-3 px-4">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#07102e]/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-blur-xl">
                <Code className="h-7 w-7 sm:h-8 sm:w-8 text-cyan-400 animate-pulse" />
              </div>
              <span className="text-2xl sm:text-3xl md:text-4xl font-black font-sans italic tracking-wide bg-gradient-to-br from-white via-slate-200 to-slate-500 bg-clip-text text-transparent drop-shadow-md">
                MERN Stack
              </span>
            </div>

            {/* Orbiting Tech Stack Badges */}
            <div className="absolute inset-2 sm:inset-4 animate-[spin_25s_linear_infinite]">
              {/* HTML */}
              <div className="absolute top-0 left-[50%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-orange-500/50 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-orange-400">HTML</span>
                </div>
              </div>

              {/* CSS */}
              <div className="absolute top-[25%] left-[93.3%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-blue-500/50 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-blue-400">CSS</span>
                </div>
              </div>

              {/* JS */}
              <div className="absolute top-[75%] left-[93.3%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-yellow-500/50 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-yellow-400">JS</span>
                </div>
              </div>

              {/* React */}
              <div className="absolute top-[100%] left-[50%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-cyan-500/50 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-cyan-400">React</span>
                </div>
              </div>

              {/* Node.js */}
              <div className="absolute top-[75%] left-[6.7%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-green-500/50 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-bold text-green-400 text-center leading-tight">Node</span>
                </div>
              </div>

              {/* MongoDB */}
              <div className="absolute top-[25%] left-[6.7%] -translate-x-1/2 -translate-y-1/2">
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-[#07102e]/90 backdrop-blur-md border border-emerald-500/50 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] animate-[spin_25s_linear_infinite_reverse]">
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold text-emerald-400 text-center leading-none">Mongo<br />DB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}