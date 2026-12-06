import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import emailjs from "emailjs-com";

const contactInfo = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Visit Us",
    detail: "New Bus Stand, Tirupur, Tamil Nadu",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Call Us",
    detail: "+91 9597452268",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Us",
    detail: "naveenkumar24712@gmail.com",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
            "service_fx1xet5",     // 🔴 replace
            "template_mxr9e9n",    // 🔴 replace
        {
          name: form.name,
          email: form.email,
          mobile: form.mobile,
          message: form.message,
        },
             "2Y9ljGLsJm1EwTPpC"    // 🔴 replace
      );

      setStatus(
        <p className="text-green-400 bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
          Message sent successfully 🎉
        </p>
      );

      setForm({ name: "", email: "", mobile: "", message: "" });

    } catch (error) {
      setStatus(
        <p className="text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
          Failed to send message ❌
        </p>
      );
    }

    setLoading(false);
  };

  return (
    
    <section id="contact" className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 overflow-x-clip"> 
    
      <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 sm:mb-12"
        data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out">
        Let's Start a Conversation
      </h2>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12">

        {/* Form */}
        <div className="min-w-0 text-white rounded-2xl p-4 sm:p-8 bg-white/[0.02] border border-white/10">
          <h3 className="text-2xl text-[#00fff2] font-semibold mb-6"
            data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out">
            Send Me a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4"
            data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out">

            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />

            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />

            <input
              type="text"
              placeholder="Mobile"
              required
              value={form.mobile}
              onChange={(e) =>
                setForm({ ...form, mobile: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />

            <textarea
              placeholder="Your message..."
              required
              rows="4"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 p-3 rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
            />

            <button
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold py-3.5 rounded-full flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {status && <div className="mt-4 text-center">{status}</div>}
        </div>

        {/* Info */}
        <div className="min-w-0 space-y-6">
          <h2 className="text-center text-3xl font-bold text-[#00fff2] mb-8 mt-8"
            data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out">
            Contact Information
          </h2>

          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="flex gap-3 sm:gap-4 p-4 sm:p-6 bg-[#12121A]/80 border border-[#1E1E2E] rounded-2xl"
                data-aos="fade-right"
            data-aos-delay="200"
            data-aos-easing="ease-in-out"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#00fff2]/10 text-[#00fff2] rounded-lg">
                {info.icon}
              </div>
              <div>
                <h4 className="font-semibold text-white">{info.title}</h4>
                <p className="text-sm text-white">{info.detail}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}