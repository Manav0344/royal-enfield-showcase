import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaArrowUp } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showTop, setShowTop] = useState(false);

  // Show back-to-top only after scrolling 400px
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); setTimeout(() => setSubscribed(false), 3000); }
  };

  const socials = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaYoutube, label: "YouTube" },
  ];

  return (
    <footer className={`relative transition-colors duration-400 ${isDark ? "bg-dark-950 border-t border-white/[0.04]" : "bg-light-200 border-t border-black/[0.04]"}`}>
      {/* Newsletter */}
      <div className={`border-b ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className={`font-heading text-2xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>
                STAY CONNECTED
              </h3>
              <p className={`text-sm mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                Be the first to know about new launches, rides, and events.
              </p>
            </div>
            <form onSubmit={handleSub} className="flex gap-3 w-full md:w-auto">
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" required
                className={`px-4 py-3 rounded-xl text-sm w-full md:w-64 transition-all focus:ring-2 focus:ring-re-red outline-none ${isDark ? "bg-dark-700 text-white placeholder:text-gray-600 border border-white/[0.06]" : "bg-white text-dark-800 placeholder:text-gray-400 border border-black/[0.06]"}`}
              />
              <button type="submit" className="px-6 py-3 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-sm font-semibold transition-all whitespace-nowrap">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-full bg-re-red flex items-center justify-center">
                <span className="text-white font-heading text-[11px] font-bold">RE</span>
              </div>
              <div>
                <p className={`font-heading text-sm tracking-[0.2em] leading-none ${isDark ? "text-white" : "text-dark-800"}`}>ROYAL ENFIELD</p>
                <p className={`text-[9px] tracking-[0.35em] mt-0.5 ${isDark ? "text-re-gold" : "text-re-gold-dark"}`}>PURE MOTORCYCLING</p>
              </div>
            </Link>
            <p className={`text-sm leading-relaxed max-w-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              The oldest motorcycle brand in continuous production. Since 1901, crafting machines that inspire the spirit of pure motorcycling.
            </p>
            <div className="flex gap-2.5 mt-6">
              {socials.map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isDark ? "bg-white/[0.04] text-gray-500 hover:bg-re-red hover:text-white" : "bg-black/[0.03] text-gray-400 hover:bg-re-red hover:text-white"}`}>
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Motorcycles", links: ["Bullet 350", "Classic 350", "Hunter 350", "Himalayan 450", "Interceptor 650"] },
            { title: "Company", links: ["About Us", "Heritage", "Careers", "Press", "Sustainability"] },
            { title: "Support", links: ["Contact Us", "Dealer Locator", "Service", "Warranty", "FAQs"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className={`font-heading text-xs tracking-[0.2em] uppercase mb-4 ${isDark ? "text-white" : "text-dark-800"}`}>{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className={`text-sm transition-colors ${isDark ? "text-gray-500 hover:text-re-red" : "text-gray-500 hover:text-re-red"}`}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className={`border-t ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className={`text-xs ${isDark ? "text-gray-600" : "text-gray-400"}`}>
            © 2024 Royal Enfield. All rights reserved. Fan project — not affiliated.
          </p>
          <div className="flex gap-4">
            <a href="#" className={`text-xs transition-colors ${isDark ? "text-gray-600 hover:text-gray-400" : "text-gray-400 hover:text-gray-600"}`}>Privacy</a>
            <a href="#" className={`text-xs transition-colors ${isDark ? "text-gray-600 hover:text-gray-400" : "text-gray-400 hover:text-gray-600"}`}>Terms</a>
          </div>
        </div>
      </div>

      {/* Back to top — only appears after scrolling */}
      <button
        onClick={scrollTop}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 bg-re-red hover:bg-re-red-dark text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-400 hover:scale-110 ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <FaArrowUp size={14} />
      </button>
    </footer>
  );
}
