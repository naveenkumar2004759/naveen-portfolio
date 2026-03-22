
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
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-6 pt-20 overflow-hidden"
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

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Hi, I'm{" "}
              <span className="text-blue-600">Naveen Kumar</span>
            </h1>

            <h2 className="text-xl text-gray-700 flex items-center gap-2">
              <Code className="h-6 w-6 text-blue-600" />
              Aspiring Full Stack Developer
            </h2>

            <p className="text-gray-600 max-w-lg">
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
          <div className="w-72 h-72 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl">
            <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
              NK
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}