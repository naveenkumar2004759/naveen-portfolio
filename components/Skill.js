import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-purple-500 to-fuchsia-500",
    skills: [
      { name: "React.js", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "HTML & CSS", level: 90 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "from-cyan-400 to-blue-500",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST API", level: 85 },
      { name: "MongoDB", level: 75 },
    ],
  },
  
  {
    title: "Tools",
    icon: "🛠️",
    color: "from-orange-400 to-rose-500",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 80 },
    ],
  },
];

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <style>{`
      @keyframes shimmer {
        0% { transform: translateX(-150%) skewX(-15deg); }
        100% { transform: translateX(150%) skewX(-15deg); }
      }
      .animate-shimmer {
        animation: shimmer 2s infinite;
      }
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      .animate-float {
        animation: float 3s ease-in-out infinite;
      }
      @keyframes gradient-shift {
        to { background-position: 200% center; }
      }
      .animate-gradient-shift {
        animation: gradient-shift 3s linear infinite;
      }
    `}</style>
    
    <section id="skills" ref={sectionRef} className="relative py-24 px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Decorative Background Effects */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-[pulse_4s_ease-in-out_infinite] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10">

        {/* Heading */}
        <h2 
          className="text-3xl mt-6 lg:mt-[-2rem] md:text-4xl font-bold text-white text-center mb-4"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          My {" "}
          <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-shift">
            Skills
          </span>
        </h2>

        <p 
          className="text-slate-500 text-center mb-16 max-w-md mx-auto"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-easing="ease-in-out"
        >
          Technologies I work with
        </p>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-3xl bg-[#12121A]/80 backdrop-blur-xl border border-white/10 
              hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:-translate-y-2 
              transition-all duration-500 overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={200 + (idx * 150)}
              data-aos-easing="ease-in-out"
            >

              {/* Animated Shimmer Line */}
              <div className="absolute inset-0 pointer-events-none z-20">
                <div className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] skew-x-[-15deg] group-hover:animate-shimmer" />
              </div>

              {/* Glowing corner effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />

              {/* Title */}
              <div className="relative flex items-center gap-4 mb-8">
                <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-3xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] animate-float">
                  {cat.icon}
                </span>
                <h3 className="text-xl font-bold text-white tracking-wide">
                  {cat.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="relative space-y-6">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skill.name} className="group/skill">
                    
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-slate-400 group-hover/skill:text-white transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span className="text-xs font-bold text-slate-500 group-hover/skill:text-cyan-400 transition-colors duration-300">
                        {isVisible ? skill.level : 0}%
                      </span>
                    </div>

                    <div className="h-2.5 bg-[#1A1A24] rounded-full overflow-hidden border border-white/5 shadow-inner">
                      <div
                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all ease-out relative flex items-center justify-end pr-1`}
                        style={{ 
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDuration: `${1000 + (skillIdx * 200)}ms` 
                        }}
                      >
                        <div className="absolute inset-0 bg-white/20 rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
                        {/* Glowing Tracker Dot */}
                        <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.9)] opacity-0 group-hover/skill:opacity-100 transition-opacity duration-500 z-10" />
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
    </>
  );
}