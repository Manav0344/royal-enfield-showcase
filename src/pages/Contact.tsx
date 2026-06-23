import { useState, useEffect } from "react";
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaFacebookF, FaTwitter, FaInstagram, FaYoutube,
  FaCheck, FaChevronDown,
} from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { faqs } from "../data";

interface FormData { name: string; email: string; phone: string; message: string; }
interface FormErrors { name?: string; email?: string; phone?: string; message?: string; }

export default function Contact() {
  const { isDark } = useTheme();
  const [form, setForm] = useState<FormData>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => { AOS.refresh(); }, []);

  const validate = () => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email format";
    if (!form.message.trim()) e.message = "Message is required";
    if (form.phone && !/^[\d\s\-+()]{7,}$/.test(form.phone)) e.phone = "Invalid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) {
      setSent(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }
  };

  const set = (field: keyof FormData, val: string) => {
    setForm((p) => ({ ...p, [field]: val }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const info = [
    { icon: FaMapMarkerAlt, label: "Registered Office", value: "Royal Enfield, Tiruvottiyur, Chennai, Tamil Nadu 600019" },
    { icon: FaPhone, label: "Toll-Free", value: "1800-210-0007" },
    { icon: FaEnvelope, label: "Email", value: "customercare@royalenfield.com" },
    { icon: FaClock, label: "Hours", value: "Mon–Sat: 9:00 AM – 6:00 PM IST" },
  ];

  const socials = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaYoutube, label: "YouTube" },
  ];

  const inp = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2 ${errors[field] ? "ring-2 ring-red-500 focus:ring-red-500" : "focus:ring-re-red"} ${isDark ? "bg-dark-700 text-white placeholder:text-gray-600 border border-white/[0.06]" : "bg-white text-dark-800 placeholder:text-gray-400 border border-black/[0.06]"}`;

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
      {/* Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/4117795/pexels-photo-4117795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=2000" alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 data-aos="fade-up" className="font-heading text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white">
            GET IN <span className="text-re-red">TOUCH</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-gray-300">
            Have a question about our motorcycles or services? We're here to help.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3" data-aos="fade-right">
              <h2 className={`font-heading text-3xl tracking-wider mb-7 ${isDark ? "text-white" : "text-dark-800"}`}>SEND A MESSAGE</h2>

              {sent ? (
                <div className={`p-10 rounded-2xl text-center ${isDark ? "bg-dark-800 border border-green-500/20" : "bg-white border border-green-500/20"}`}>
                  <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaCheck className="text-white text-xl" />
                  </div>
                  <h3 className={`font-heading text-2xl tracking-wider mb-2 ${isDark ? "text-white" : "text-dark-800"}`}>MESSAGE SENT</h3>
                  <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>Thank you! Our team will respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[11px] font-medium tracking-wider uppercase mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Full Name *</label>
                      <input type="text" placeholder="John Doe" value={form.name} onChange={(e) => set("name", e.target.value)} className={inp("name")} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className={`block text-[11px] font-medium tracking-wider uppercase mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Email *</label>
                      <input type="email" placeholder="john@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={inp("email")} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label className={`block text-[11px] font-medium tracking-wider uppercase mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Phone</label>
                    <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inp("phone")} />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className={`block text-[11px] font-medium tracking-wider uppercase mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Message *</label>
                    <textarea rows={5} placeholder="Tell us about your inquiry..." value={form.message} onChange={(e) => set("message", e.target.value)} className={`${inp("message")} resize-none`} />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button type="submit" className="w-full sm:w-auto px-10 py-3.5 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-2" data-aos="fade-left">
              <h2 className={`font-heading text-3xl tracking-wider mb-7 ${isDark ? "text-white" : "text-dark-800"}`}>CONTACT INFO</h2>
              <div className="space-y-5 mb-8">
                {info.map((it) => (
                  <div key={it.label} className="flex items-start gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isDark ? "bg-re-red/[0.08]" : "bg-re-red/[0.05]"}`}>
                      <it.icon className="text-re-red text-sm" />
                    </div>
                    <div>
                      <p className={`text-[10px] font-semibold tracking-[0.2em] uppercase mb-0.5 ${isDark ? "text-gray-500" : "text-gray-400"}`}>{it.label}</p>
                      <p className={`text-sm ${isDark ? "text-white" : "text-dark-800"}`}>{it.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className={`font-heading text-lg tracking-wider mb-3 ${isDark ? "text-white" : "text-dark-800"}`}>FOLLOW US</h3>
              <div className="flex gap-2.5 mb-8">
                {socials.map(({ icon: Icon, label }) => (
                  <a key={label} href="#" aria-label={label} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isDark ? "bg-dark-700 text-gray-500 hover:bg-re-red hover:text-white border border-white/[0.04]" : "bg-white text-gray-400 hover:bg-re-red hover:text-white border border-black/[0.04]"}`}>
                    <Icon size={14} />
                  </a>
                ))}
              </div>

              {/* Map */}
              <div className={`rounded-2xl overflow-hidden h-44 ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04]"}`}>
                <div className="w-full h-full flex items-center justify-center flex-col gap-2">
                  <FaMapMarkerAlt className="text-re-red text-2xl" />
                  <p className={`text-xs font-medium ${isDark ? "text-gray-500" : "text-gray-500"}`}>Chennai, Tamil Nadu, India</p>
                  <p className={`text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>Interactive Map</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`py-14 lg:py-20 transition-colors duration-400 ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">FAQ</span>
            <h2 className={`font-heading text-4xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>COMMON QUESTIONS</h2>
          </div>
          <div className="space-y-2.5">
            {faqs.map((faq, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={i * 60}
                className={`rounded-2xl overflow-hidden transition-colors ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-left transition-colors ${isDark ? "hover:bg-white/[0.02]" : "hover:bg-black/[0.02]"}`}
                >
                  <span className={`text-sm font-medium pr-4 ${isDark ? "text-white" : "text-dark-800"}`}>{faq.q}</span>
                  <FaChevronDown className={`text-re-red text-xs shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-40 pb-4" : "max-h-0"}`}>
                  <p className={`px-5 text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-500"}`}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
