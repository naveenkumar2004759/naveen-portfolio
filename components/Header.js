import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function PortfolioHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = ["Home", "About", "Projects", "Skills"];

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/10 text-white backdrop-blur-xl shadow-md"
          : " bg-[#07102e]  text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Naveen
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 font-medium">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className=" text-white  over:text-indigo-500 transition"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Button */}
        <a
          href="#contact"
          className={`hidden md:inline-block px-5 py-2 rounded-full transition ${
            isScrolled
              ? "bg-white text-black hover:bg-black hover:text-white"
              : "bg-black text-black hover:bg-[#00fff2] hover:text-black"
          }`}
        >
          Contact Me
        </a>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className={`md:hidden px-6 py-4 space-y-4 ${
            isScrolled ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}