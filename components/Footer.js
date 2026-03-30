import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Heart,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { name: "GitHub", href: "https://github.com", icon: <Github className="h-5 w-5" /> },
    { name: "LinkedIn", href: "https://linkedin.com", icon: <Linkedin className="h-5 w-5" /> },
    { name: "Twitter", href: "https://twitter.com", icon: <Twitter className="h-5 w-5" /> },
    { name: "Email", href: "mailto:john@example.com", icon: <Mail className="h-5 w-5" /> },
  ];

  // ✅ FIXED (removed :string)
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#07102e] text-white">
      
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-blue-400 mb-3">
              Naveen.dev
            </h3>
            <p className="text-gray-300 max-w-md">
              Passionate developer building modern web apps with clean UI.
            </p>

            <div className="flex space-x-4 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 hover:bg-blue-600 rounded-full transition hover:scale-110"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-6">Contact</h4>

            <p className="text-gray-300">naveen@email.com</p>
            <p className="text-gray-300 mt-2">India</p>

            <span className="inline-flex items-center mt-4 px-3 py-1 bg-green-600 rounded-full text-sm">
              <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
              Available
            </span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <div className="flex items-center text-gray-300 text-sm">
            © {currentYear} Naveen Kumar
            <Heart className="w-4 h-4 mx-1 text-red-400" />
          </div>

          <Button
            onClick={scrollToTop}
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full"
          >
            <ArrowUp className="h-4 w-4" />
          </Button>

        </div>
      </div>
    </footer>
  );
}