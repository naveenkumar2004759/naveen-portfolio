const timeline = [
  {
    year: "2020 — 2022",
    title:"Higher Secondary (12th Grade)",
    institution: "kongu vellalar Matric Higher Secondary School - Tirupur",
    description:
     "Focused on Economics, Commerce and Accountancy. Scored 75%+.",
    type: "education",
  },
  {
    year: "2022 — 2025",
    title: "Bachelor of Commerce With Information Technology (B.Com IT)",
    institution: "Sri Ramakrishna College of Arts & Science  (Autonomous) - Coimbatore",
    description:
      "Graduated with a strong foundation in commerce and information technology. CGPA: 7.55/10.",
    type: "education",
  },
  {
    year: "2025-Present",
    title: "Master of Computer Applications (MCA)",
    subtitle: "Pursuing",
    institution: "Nandha Engineering College (Autonomous) - Erode",
    description:
      "Pursuing advanced studies in computer applications with a focus on modern web development.",
     
    type: "education",
  },
  {
    year: "2026",
    title: "Full Stack Developer (MERN Stack) Certification",
    institution: "Hazhtech CDC -TIRUPUR",
    description:
      "Comprehensive training in MongoDB, Express.js, React, and Node.js. Built real-world applications covering RESTful APIs, CRUD operations, aggregation, and data modeling.",
    type: "certification",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative py-24 px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 overflow-hidden">
      
      {/* Decorative Background Effects */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-[pulse_4s_ease-in-out_infinite] pointer-events-none" />

      <div className="relative max-w-4xl mt-0 lg:mt-[-2rem] mx-auto z-10">

        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-easing="ease-in-out">
          
          Education &{" "}
          <span className="bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Certifications
          </span>
        </h2>

        <p className="text-slate-500 text-center mb-16 max-w-md mx-auto" 
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-easing="ease-in-out">
          My academic background and certifications
        </p>

        {/* Timeline */}
        <div className="relative">

          {/* Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, idx) => (
              <div
                key={idx}
                className={`relative group flex flex-col md:flex-row ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-start gap-8`}
                data-aos="fade-up"
                data-aos-delay={300 + (idx * 150)}
                data-aos-easing="ease-in-out"
              >
                
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 border-4 border-gray-900 z-10 mt-1.5 shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-125 transition-transform duration-300" />

                {/* Card */}
                <div
                  className={`ml-10 sm:ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                    idx % 2 === 0 ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="p-4 sm:p-6 rounded-2xl bg-[#12121A]/60 backdrop-blur-md border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300 group-hover:-translate-y-2">

                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:bg-purple-500/20 group-hover:text-purple-300 group-hover:border-purple-500/30 transition-colors duration-300">
                        {item.year}
                      </span>

                      {item.subtitle && (
                        <span className="text-xs text-black font-semibold bg-green-400 px-2 py-0.5 rounded-full">
                          {item.subtitle}
                        </span>
                      )}

                      <span className="text-xs text-slate-300">
                        {item.type === "certification"
                          ? "📜 Certificate"
                          : "🎓 Education"}
                      </span>
                    </div>

                    <h3 className="text-white font-bold text-base mb-1">
                      {item.title}
                    </h3>
                    

                    <p className="text-cyan-400 text-sm mb-2">
                      {item.institution}
                    </p>

                    <p className="text-slate-400 text-sm">
                      {item.description}
                    </p>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}