import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus(<p className="text-white bg-green-500 p-3 rounded-lg">Message sent successfully 🎉</p>);
        setForm({ name: "", email: "", mobile: "", message: "" });
      } else {
        setStatus(data.message);
      }
    } catch (error) {
      setStatus("Server error");
    }

    setLoading(false);
  };

  return (
  <>
  
    <section id="contact"/>
    <section className="py-20  bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900"> 
      <h2 className="text-center text-5xl font-bold text-white mb-12" 
        style={{ fontFamily: "'Playfair Display', serif" }}
        data-aos="zoom-in"
        data-aos-delay="200"
      >Let's Start a Conversation</h2>
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">

        {/* Form */}
        <div className=" text-white rounded-2xl p-8 shadow-sm"  
         data-aos="fade-up"
            data-aos-delay="600">
          <h3 className="text-2xl text-[#00fff2] font-semibold mb-6"
           style={{ fontFamily: "'Playfair Display', serif" }}
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            Send Me a Message
            </h3>

          <form onSubmit={handleSubmit} className="space-y-4" 
          
          >

            <input
              type="text"
              placeholder="Your Name"
              required
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              placeholder="Mobile"
              required
              value={form.mobile}
              onChange={(e) =>
                setForm({ ...form, mobile: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />

            <textarea
              placeholder="Your message..."
              required
              rows="4"
              value={form.message}
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
              className="w-full border p-3 rounded-lg"
            />

            <button
              disabled={loading}
              className="w-full bg-[#00fff2] text-black  py-3 rounded-full flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {status && (
            <p className="mt-4 text-center text-sm">
              {status}
            </p>
          )}
        </div>

        {/* Info Section */}
        <div className="space-y-6"
          data-aos="fade-up"
          data-aos-delay="600"
        >
            <h2 className="text-center text-3xl font-bold text-[#00fff2] mb-8 mt-8" 
        style={{ fontFamily: "'Playfair Display', serif" }}
        data-aos="zoom-in"
        data-aos-delay="200"
      >Contact Information</h2>
          {contactInfo.map((info) => (
            <div
              key={info.title}
              className="flex gap-4  p-6 rounded-2xl shadow-sm"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[#D4845A]/10 text-[#00fff2] rounded-lg">
                {info.icon}
              </div>
              <div>
                <h4 className="font-semibold  text-white">
                  {info.title}
                </h4>
                <p className="text-sm text-white">
                  {info.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    </>
  );
}




