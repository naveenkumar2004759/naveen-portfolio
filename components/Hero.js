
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
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center from-slate-50 via-blue-50 to-indigo-100 px-6 pt-20 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div className="space-y-8">
          <div className="space-y-6">
            
            <Badge className="bg-green-100 text-green-700 px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2" />
              🎓 Fresh Graduate
            </Badge>

            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Hi, I'm{" "}
              <span className="text-[#00fff2]">NaveenKumar</span>
            </h1>

            <h2 className="text-xl text-white flex items-center gap-2">
              <Code className="h-6 w-6 text-blue-600" />
              Aspiring Full Stack Developer
            </h2>

            <p className="text-white max-w-lg">
              Passionate about building modern web applications using React,
              Java, and full-stack technologies. I love creating clean and
              user-friendly interfaces.
            </p>

            <div className="flex items-center gap-2 text-gray-600 bg-white rounded-full px-4 py-2 shadow">
              <MapPin className="h-4 w-4 text-blue-600" />
              <span>India • Open to Remote</span>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3"
            >
              View Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>

            <button
              variant="outline"
              className="px-6 py-3 hover:border-blue-600 hover:text-blue-600"
            >
              <Download className="mr-2 h-5 w-5" />
              Resume
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-4">
            <span className="text-gray-500">Connect:</span>

            <a href="#" className="p-2 bg-white rounded-full shadow hover:scale-110 transition">
              <Github />
            </a>

            <a href="#" className="p-2 bg-white rounded-full shadow hover:scale-110 transition">
              <Linkedin />
            </a>

            <a href="#" className="p-2 bg-white rounded-full shadow hover:scale-110 transition">
              <Mail />
            </a>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex justify-center">
          <div className="w-79 h-79 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
            <div className="w-69 h-69 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
              NK
            </div>
          </div>
        </div>

        {/* Floating Stats Cards */}
            <div className="absolute -top-4 -left-8 glass p-4 rounded-xl shadow-glow animate-float hover-lift card-hover">
              <div className="text-2xl font-bold gradient-text">3.8</div>
              <div className="text-sm text-white font-medium">GPA</div>
            </div>
            
            <div className="absolute top-20 -right-8 glass p-4 rounded-xl shadow-glow-purple animate-float delay-150 hover-lift card-hover">
              <div className="text-2xl font-bold text-green-600">5+</div>
              <div className="text-sm text-gray-600 font-medium">Projects</div>
            </div>
            
            <div className="absolute -bottom-8 left-4 glass p-4 rounded-xl shadow-glow animate-float delay-300 hover-lift card-hover">
              <div className="text-2xl font-bold gradient-text-purple">100%</div>
              <div className="text-sm text-gray-600 font-medium">Dedication</div>
            </div>
          {/* Decorative Rings with Animation */}
        
         

          <div className="absolute top-1/2 left-3/2 w-[34rem] h-[34rem] border border-cyan-200/100 rounded-full border-dashed animate-orbit-drift -z-10 -translate-x-1/2 -translate-y-1/2"></div>
       
          <div className="absolute top-4/3  w-[34rem] h-[34rem] border border-cyan-200/100 rounded-full border-dashed animate-orbit-drift -z-10 -translate-x-1/2 -translate-y-1/2"></div>
       
        </div>
      
   
    </section>
  );
}



















