import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Github, ExternalLink } from "lucide-react";

const PROJECT_ECOMMERCE = "/ecommerce.png";
const PROJECT_CHAT = "/Hotel.png";
const PROJECT_CAKE = "/cake.png";
const PROJECT_TODO = "/todo.png";

const projects = [
  {
    title: "NovaMart — E-Commerce Platform",
    description:
      "Amazon-inspired e-commerce platform featuring product search, shopping cart, user authentication, secure checkout, and an admin dashboard.",
    image: PROJECT_ECOMMERCE,
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/ecommerce",
    demo: "https://novaecommercee.netlify.app/",
  },
  {
    title: "CakeLicious — Online Cake Shop",
    description:
      "A delightful online cake shopping website with custom orders.",
    image: PROJECT_CAKE,
    tags: ["React", "Next.js", "Tailwind CSS", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/caketail",
    demo: "https://caketail.vercel.app/",
  },
  {
    title: "Hotel Management System",
    description:
      "A comprehensive solution for managing hotel operations, including room reservations, guest management, and billing.",
    image: PROJECT_CHAT,
    tags: ["React", "Socket.io", "Node.js"],
    github: "https://github.com/naveenkumar2004759/hotel-managementt",
    demo: "https://hotel-managementt-lake.vercel.app/",
  },
  {
    title: "TaskFlow — Project Tool",
    description:
      "Kanban board with drag-drop, deadlines & collaboration.",
    image: PROJECT_TODO,
    tags: ["React", "MongoDB"],
    github: "https://github.com/naveenkumar2004759/todo",
    demo: "https://todo-flame-iota-57.vercel.app/",
  },
];

export default function ProjectsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  const next = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  const minSwipeDistance = 40;

  const handleTouchStart = (e) => {
    setIsPaused(true);
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX !== null && touchEndX !== null) {
      const distance = touchStartX - touchEndX;
      if (distance > minSwipeDistance) {
        next();
      } else if (distance < -minSwipeDistance) {
        prev();
      }
    }
    setTouchStartX(null);
    setTouchEndX(null);
    setIsPaused(false);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="projects" className="relative py-24 px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Tech Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Heading */}
        <h2
          className="text-3xl mt-6 lg:mt-[-4rem]  md:text-4xl font-bold text-white text-center mb-4"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          My{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <p
          className="text-slate-500 text-center mb-16 max-w-md mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-easing="ease-in-out"
        >
          Projects I've built during my journey
        </p>

        {/* Circular 3D Carousel Container */}
        <div
          className="relative w-full mt-8 sm:mt-12 lg:mt-[-100px] h-[520px] sm:h-[500px] md:h-[550px] flex items-center justify-center [perspective:1200px] overflow-hidden sm:overflow-visible"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {projects.map((project, index) => {
            const total = projects.length;
            // Calculate circular distance from active index
            let offset = (index - activeIndex) % total;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            const isActive = offset === 0;
            const isHidden = Math.abs(offset) > 1;

            return (
              <div
                key={index}
                onClick={() => !isActive && setActiveIndex(index)}
                className="absolute w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[420px] transition-all duration-700 ease-out"
                style={{
                  transform: `translateX(calc(${offset * 105}%)) scale(${1 - Math.abs(offset) * 0.2}) rotateY(${offset * -20}deg)`,
                  zIndex: 10 - Math.abs(offset),
                  opacity: isHidden ? 0 : isActive ? 1 : 0.4,
                  pointerEvents: isHidden ? "none" : "auto",
                }}
              >
                <div
                  className={`w-full h-full rounded-3xl bg-[#12121A]/80 backdrop-blur-xl border border-white/10 overflow-hidden transition-all duration-500 
                    ${isActive
                      ? "hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)] hover:-translate-y-2 cursor-default"
                      : "grayscale-[60%] hover:grayscale-[20%] hover:border-white/30 cursor-pointer"
                    }`}
                >

                  {/* Image */}
                  <div className="h-48 bg-[#1A1A24] overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-5xl opacity-30">
                        {index === 1 ? "🎂" : index === 3 ? "📋" : "📝"}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-white font-bold mb-2">
                      {project.title}
                    </h3>

                    <p className="text-slate-400 text-sm mb-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 hover:bg-purple-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 text-sm">
                      <a
                        href={project.github}
                        target="_blank"
                        onClick={(e) => !isActive && e.preventDefault()}
                        className="flex items-center gap-2 text-slate-400 hover:text-white transition"
                      >
                        <Github size={16} />
                        GitHub
                      </a>

                      <a
                        href={project.demo}
                        target="_blank"
                        onClick={(e) => !isActive && e.preventDefault()}
                        className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Circular Carousel Controls */}
        <div className="flex justify-center items-center mt-6 sm:mt-8 lg:mt-[-40px] gap-6" data-aos="fade-up" data-aos-delay="150">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-cyan-400 transition-all text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Pagination Dots */}
          <div className="flex gap-3">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`transition-all duration-500 rounded-full ${activeIndex === idx
                  ? "w-8 h-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(34,211,238,0.6)]"
                  : "w-2.5 h-2.5 bg-white/20 hover:bg-white/40"
                  }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-400/50 hover:text-cyan-400 transition-all text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

    </section>
  );
}