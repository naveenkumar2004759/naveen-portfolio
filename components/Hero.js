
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
} from "lucide-react";

export default function HeroSection() {
  const titles = ["NaveenKumar", "Naveenkumar"];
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
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 mt-10 overflow-hidden bg-[#07102e]"
    >
      {/* Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-8 flex flex-col justify-center animate-fade-in">
          <div className="space-y-6">
            <Badge className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2 w-fit  animate-bounce">
              <Sparkles className="w-4 h-4 mr-2" />
              🎓 Fresh Graduate
            </Badge>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mt-[-10px] animate-slide-down">
              Hi, I'm <br />
              <span className="inline-block border-r-4 border-cyan-400 blinking-cursor pr-2 py-1">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  {displayText || "\u200B"}
                </span>
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl text-slate-300 flex mt-[-4px] items-center gap-3 font-medium animate-slide-up">
              <Code className="h-6 w-6 text-cyan-400" />
              Aspiring Full Stack Developer
            </h2>

            <p className="text-slate-400 mt-[-10px] text-lg max-w-lg leading-relaxed animate-fade-in-delay">
              Passionate about building modern web applications using React,
              Java, and full-stack technologies. I love creating clean and
              user-friendly interfaces.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 pt-4 mt-[-20px] animate-fade-in-delay-2">
            <button
              onClick={() => scrollToSection("projects")}
              className="group relative px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white  font-medium rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all hover:-translate-y-1 flex items-center"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="group px-6 py-3 border border-slate-600 text-slate-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-950/30 font-medium rounded-full transition-all hover:-translate-y-1 flex items-center">
              <Download className="mr-2 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
              Resume
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6 pt-6 border-t border-slate-800/60  animate-fade-in-delay-3">
            <span className="text-slate-400 font-medium">Connect with me:</span>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-cyan-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-blue-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-slate-800/50 text-slate-300 rounded-full hover:bg-purple-500 hover:text-white transition-all hover:-translate-y-1 shadow-lg border border-slate-700/50">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT - CREATIVE VISUAL */}
        <div className="relative w-full -top-[100px] max-w-md mx-auto lg:ml-auto aspect-square flex items-center justify-center mt-12 lg:mt-0">
          {/* Outer rotating dashed ring */}
          <div className="absolute inset-0 border-2 border-slate-700/50 border-dashed rounded-full animate-[spin_20s_linear_infinite]"></div>
          {/* Inner rotating dotted ring */}
          <div className="absolute inset-8 border-2 border-cyan-500/20 border-dotted rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
          
          {/* Central Glowing Orb */}
          <div className="relative w-75 h-75 bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.5)] animate-[bounce_4s_ease-in-out_infinite]">
            <div className="w-75 h-75 bg-[#07102e] rounded-full flex items-center justify-center border-4 border-transparent bg-clip-padding relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-purple-600/20"></div>
              <span className="text-5xl font-black italic bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent relative z-10">
                Full Stack
                <Code className="h-6 w-6 text-cyan-400" />
              </span>
            </div>
          </div>

          {/* Floating Stats Cards */}
          <div className="absolute top-4 -left-6 bg-slate-900/60 backdrop-blur-md border border-slate-700/50 p-4 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 animate-float">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">5+</div>
                <div className="text-xs text-slate-400 font-medium">Projects Built</div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-10 -right-6 bg-slate-900/60 backdrop-blur-md border border-slate-700/50 p-4 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 animate-float delay-150">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
                <Coffee className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-xs text-slate-400 font-medium">Dedication</div>
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-12 bg-slate-900/60 backdrop-blur-md border border-slate-700/50 p-4 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 animate-float delay-300">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">3.8</div>
                <div className="text-xs text-slate-400 font-medium">GPA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
    );
}
