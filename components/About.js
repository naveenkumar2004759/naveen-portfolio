const PROFILE_IMG =
  "https://mgx-backend-cdn.metadl.com/generate/images/1020940/2026-04-02/3b8dabc1-c678-4dd8-8172-277250e467fc.png";

const highlights = [
  { icon: "🎓", title: "B.Tech in CS", desc: "Computer Science Graduate" },
  { icon: "💻", title: "MERN Stack", desc: "Full Stack Development" },
  { icon: "🚀", title: "Quick Learner", desc: "Adaptable & Curious" },
  { icon: "🤝", title: "Team Player", desc: "Collaborative Mindset" },
];

export default function AboutSection() {
  return (
    <section   className="py-24 px-6  bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900">
      <div  id="about" className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 
          className="text-3xl md:text-4xl font-bold text-white text-center mt-35  mb-4"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          About{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <p 
       
          className="text-slate-500 text-center mb-16 max-w-md mx-auto"
          style={{ fontFamily: "'Poppins', sans-serif" }}
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-easing="ease-in-out"
        >
          Get to know me a little better
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div 
            className="flex justify-center"
            data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out"
          >
            <div className="relative group">

              {/* Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur-lg opacity-40 group-hover:opacity-70 transition duration-500" />

              {/* Image */}
              <img
                src={PROFILE_IMG}
                alt="Profile"
                className="relative w-72 h-72 md:w-80 md:h-80 object-cover rounded-2xl border-2 border-[#1E1E2E] transform transition duration-500 group-hover:scale-105"
              />

            </div>
          </div>

          {/* Content */}
          <div
            data-aos="fade-left"
            data-aos-delay="300"
            data-aos-easing="ease-in-out"
              style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <p className="text-slate-300 leading-relaxed mb-6">
              I'm a Computer Science graduate passionate about{" "}
              <span className="text-purple-400 font-semibold">
                Full Stack Development
              </span>{" "}
              using the MERN stack.
            </p>

            <p className="text-slate-400 mb-8">
              I build modern, responsive web apps and enjoy solving real-world problems with clean code.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl bg-[#12121A] border border-[#1E1E2E] 
                  hover:border-purple-500/40 hover:scale-105 
                  transition duration-300 cursor-pointer"
                  data-aos="fade-up"
                  data-aos-delay={400 + (idx * 100)}
                  data-aos-easing="ease-in-out"
                >
                  <span className="text-2xl mb-2 block">{item.icon}</span>

                  <h4 className="text-white font-semibold text-sm">
                    {item.title}
                  </h4>

                  <p className="text-slate-500 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}