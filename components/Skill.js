const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "from-purple-500 to-purple-700",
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
    color: "from-cyan-500 to-cyan-700",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 80 },
      { name: "REST API", level: 85 },
    ],
  },
  {
    title: "Database",
    icon: "🗄️",
    color: "from-green-500 to-green-700",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 65 },
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    color: "from-orange-500 to-orange-700",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 80 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 
          className="text-3xl mt-[-2rem]  md:text-4xl font-bold text-white text-center mb-4"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          My {" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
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
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#12121A] border border-[#1E1E2E] 
              hover:border-purple-500/40 hover:scale-[1.02] 
              transition duration-300"
              data-aos="fade-up"
              data-aos-delay={200 + (idx * 150)}
              data-aos-easing="ease-in-out"
            >

              {/* Title */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-xl font-bold text-white">
                  {cat.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="h-2 bg-[#1E1E2E] rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${cat.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}