const PROJECT_ECOMMERCE =
  "https://mgx-backend-cdn.metadl.com/generate/images/1020940/2026-04-02/b6930815-7f8a-4858-bad2-549f83eb4d4e.png";

const PROJECT_CHAT =
  "https://mgx-backend-cdn.metadl.com/generate/images/1020940/2026-04-02/f7ac4bdc-ddfa-4953-8834-73cf2aeae7a3.png";

const projects = [
  {
    title: "ShopZone — E-Commerce Platform",
    description:
      "Full-featured e-commerce app with cart, auth, payments & admin dashboard.",
    image: PROJECT_ECOMMERCE,
    tags: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "ChatVibe — Real-Time Chat App",
    description:
      "Real-time chat app with groups, typing indicator & media sharing.",
    image: PROJECT_CHAT,
    tags: ["React", "Socket.io", "Node.js"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "TaskFlow — Project Tool",
    description:
      "Kanban board with drag-drop, deadlines & collaboration.",
    image: "",
    tags: ["React", "MongoDB"],
    github: "https://github.com",
    demo: "#",
  },
  {
    title: "DevBlog — Blogging Platform",
    description:
      "Blog platform with editor, likes, comments & profiles.",
    image: "",
    tags: ["React", "Node.js"],
    github: "https://github.com",
    demo: "#",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 
          className="text-3xl mt-[-2rem]  md:text-4xl font-bold text-white text-center mb-4"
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

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group rounded-2xl bg-[#12121A] border border-[#1E1E2E] overflow-hidden 
              hover:border-purple-500/40 transition duration-500 
              hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10"
              data-aos="fade-up"
              data-aos-delay={200 + (idx * 150)}
              data-aos-easing="ease-in-out"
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
                    {idx === 2 ? "📋" : "📝"}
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
                    className="text-slate-400 hover:text-white transition"
                  >
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    className="text-slate-400 hover:text-cyan-400 transition"
                  >
                    Live Demo
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}