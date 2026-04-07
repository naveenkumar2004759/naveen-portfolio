import { Github, Linkedin, Mail, Twitter, Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: <Github className="h-5 w-5" /> },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="h-5 w-5" /> },
    { name: 'Twitter', href: 'https://twitter.com', icon: <Twitter className="h-5 w-5" /> },
    { name: 'Email', href: 'mailto:john@example.com', icon: <Mail className="h-5 w-5" /> }
  ];

  // ✅ FIXED ONLY HERE
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                John.dev
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-md">
                Creative developer passionate about building exceptional digital experiences. 
                Let's turn your ideas into reality with modern web technologies.
              </p>
            </div>
            
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/10 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 rounded-full transition-all duration-300 hover:scale-110"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-300 text-left block w-full"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6">Get In Touch</h4>
            <div className="space-y-4">
              <div className="text-gray-300">
                <p className="font-medium text-white mb-1">Email</p>
                <a href="mailto:john.smith@example.com" className="hover:text-purple-400 transition-colors">
                  john.smith@example.com
                </a>
              </div>
              <div className="text-gray-300">
                <p className="font-medium text-white mb-1">Location</p>
                <p>San Francisco, CA</p>
              </div>
              <div className="text-gray-300">
                <p className="font-medium text-white mb-1">Availability</p>
                <span className="inline-flex items-center px-3 py-1 bg-green-600 text-white text-sm rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  Available for projects
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center text-gray-300 text-sm">
              <span>© {currentYear} John Smith. Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-400 animate-pulse" />
              <span>and lots of ☕</span>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-gray-400 text-sm">Built with React, TypeScript & Tailwind CSS</span>
              <Button
                onClick={scrollToTop}
                size="sm"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full p-2"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}