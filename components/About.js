const PROFILE_IMG =
 "10005685961.jpg.jpeg"; // Replace with your actual profile image path
const highlights = [
  { icon: "🎓", title: "MCA", desc: "Computer Science Student" },
  { icon: "💻", title: "MERN Stack", desc: "Full Stack Development" },
  { icon: "🚀", title: "Quick Learner", desc: "Adaptable & Curious" },
  { icon: "🤝", title: "Team Player", desc: "Collaborative Mindset" },
];

export default function AboutSection() {
  return (
  <>
   
    <section   className="py-24 px-6  bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900">
      <div id="about"  className="max-w-6xl mx-auto">


        {/* Heading */}
        <h2 
          className="text-3xl md:text-4xl font-bold text-white text-center mt-19   mb-4"
          data-aos="fade-up"
          data-aos-easing="ease-in-out"
        >
          About{" "}
          <span className="bg-gradient-to-r mt-10 from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Me
          </span>
        </h2>

        <p 
       
          className="text-slate-500 text-center mb-10 max-w-md mx-auto"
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

              {/* Name Tooltip on Hover */}
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300">
                <p className="text-white text-2xl font-bold">Naveenkmar</p>
              </div>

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
              I'm a Computer Science Student passionate about{" "}
              <span className="text-purple-400 font-semibold">
                Full Stack Development
              </span>{" "}
              using the MERN stack.
            </p>

            <p className="text-slate-400 mb-8">
              I build modern, responsive web applications and enjoy solving real-world problems with clean code.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="group relative p-5 rounded-2xl bg-white/5 border border-white/10 
                  hover:border-purple-400/50 hover:shadow-[0_0_30px_rgba(192,132,252,0.1)] hover:-translate-y-2 
                  transition-all duration-300 cursor-pointer overflow-hidden"
                  data-aos="fade-up"
                  data-aos-delay={400 + (idx * 100)}
                  data-aos-easing="ease-in-out"
                >
                  {/* Shimmer effect */}
                  <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent 
                  -translate-x-full skew-x-[-20deg] group-hover:translate-x-[250%] 
                  transition-transform duration-700 ease-in-out pointer-events-none" />
                  
                  {/* Content */}
                  <div className="relative flex flex-col items-center text-center">
                    <span className="text-4xl mb-4 block group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300">
                      {item.icon}
                    </span>

                    <h4 className="text-white font-bold text-base mb-1">
                      {item.title}
                    </h4>

                    <p className="text-slate-400 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
 
</>);
}