import { useEffect } from "react";
import { FaTrophy, FaHeart, FaEye, FaGlobeAmericas, FaCogs, FaUsers, FaMedal, FaMotorcycle } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { timeline } from "../data";

export default function About() {
  const { isDark } = useTheme();
  useEffect(() => { AOS.refresh(); }, []);

  const achievements = [
    { icon: FaTrophy, value: "1901", label: "Year Founded" },
    { icon: FaMedal, value: "123+", label: "Years of Legacy" },
    { icon: FaMotorcycle, value: "9.5L+", label: "Annual Sales" },
    { icon: FaGlobeAmericas, value: "60+", label: "Countries" },
    { icon: FaUsers, value: "2100+", label: "Service Centres" },
    { icon: FaCogs, value: "3", label: "Manufacturing Plants" },
  ];

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
      {/* Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/5884246/pexels-photo-5884246.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=2000" alt="About" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 data-aos="fade-up" className="font-heading text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white">
            OUR <span className="text-re-red">HERITAGE</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-gray-300">
            From Redditch, England to Chennai, India — a story of resilience, passion, and the open road.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <div className="rounded-2xl overflow-hidden img-zoom">
                <img src="https://images.pexels.com/photos/36322962/pexels-photo-36322962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200" alt="Classic Enfield" className="w-full h-[400px] lg:h-[480px] object-cover" loading="lazy" />
              </div>
            </div>
            <div data-aos="fade-left">
              <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Our Story</span>
              <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 mb-5 leading-tight ${isDark ? "text-white" : "text-dark-800"}`}>
                THE OLDEST
                <br /><span className="text-re-red">MOTORCYCLE BRAND</span>
              </h2>
              <p className={`leading-relaxed mb-4 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                Royal Enfield was founded in 1901 in Redditch, Worcestershire, England. Originally
                manufacturing bicycles and then motorcycles, the company supplied machines to the
                British War Office during both World Wars. Their motto — "Made Like a Gun, Goes Like a Bullet."
              </p>
              <p className={`leading-relaxed text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                In 1955, production began in Madras (now Chennai), India. The Bullet 350, originally
                designed for the Indian Army and police, became an icon of Indian motorcycling.
                Today, Royal Enfield is the world's oldest motorcycle brand in continuous production
                and sells over 9.5 lakh motorcycles annually across 60+ countries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={`py-20 transition-colors duration-400 ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div data-aos="fade-right" className={`p-10 rounded-2xl ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
              <div className="w-14 h-14 bg-re-red/10 rounded-2xl flex items-center justify-center mb-5">
                <FaHeart className="text-re-red text-xl" />
              </div>
              <h3 className={`font-heading text-3xl tracking-wider mb-4 ${isDark ? "text-white" : "text-dark-800"}`}>OUR MISSION</h3>
              <p className={`leading-relaxed text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                To bring accessible, evocative, and engaging motorcycling to riders across the world.
                To create a global community built around the joy of pure motorcycling — machines that
                are simple, beautifully crafted, and built for real-world riding.
              </p>
            </div>
            <div data-aos="fade-left" className={`p-10 rounded-2xl ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
              <div className="w-14 h-14 bg-re-red/10 rounded-2xl flex items-center justify-center mb-5">
                <FaEye className="text-re-red text-xl" />
              </div>
              <h3 className={`font-heading text-3xl tracking-wider mb-4 ${isDark ? "text-white" : "text-dark-800"}`}>OUR VISION</h3>
              <p className={`leading-relaxed text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                To be the global leader in mid-size motorcycling by championing a new wave of
                riding culture. To lead with authenticity, sustainability, and innovation while
                staying true to the pure, unhurried spirit of motorcycling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Timeline</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>
              OUR JOURNEY
            </h2>
          </div>

          <div className="relative">
            <div className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-px ${isDark ? "bg-white/[0.06]" : "bg-black/[0.06]"}`} />
            {timeline.map((e, i) => (
              <div
                key={e.year}
                data-aos={i % 2 === 0 ? "fade-right" : "fade-left"}
                data-aos-delay={i * 80}
                className={`relative flex items-start mb-10 last:mb-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-[3px] z-10 mt-1 ${isDark ? "bg-re-red border-dark-900" : "bg-re-red border-light-100"}`} />
                <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-re-red font-heading text-2xl tracking-wider">{e.year}</span>
                  <h3 className={`font-heading text-lg tracking-wider mt-0.5 ${isDark ? "text-white" : "text-dark-800"}`}>{e.title}</h3>
                  <p className={`text-xs mt-1.5 leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{e.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className={`py-20 transition-colors duration-400 ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Achievements</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>
              BY THE NUMBERS
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {achievements.map((a, i) => (
              <div key={a.label} data-aos="zoom-in" data-aos-delay={i * 80}
                className={`p-8 rounded-2xl text-center card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}
              >
                <a.icon className="text-re-red text-2xl mx-auto mb-3" />
                <div className={`font-heading text-3xl sm:text-4xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{a.value}</div>
                <p className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heritage Parallax */}
      <section className="relative py-32 lg:py-44">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/32630752/pexels-photo-32630752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000" alt="Pangong Lake Ladakh" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white mb-5">
            MADE LIKE A GUN
          </h2>
          <p className="font-serif italic text-re-gold text-xl sm:text-2xl mb-5">"Goes Like a Bullet"</p>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            This motto has defined Royal Enfield for over a century.
            Every motorcycle we build carries the spirit of adventure,
            the heritage of craftsmanship, and the promise of the open road.
          </p>
        </div>
      </section>
    </div>
  );
}
