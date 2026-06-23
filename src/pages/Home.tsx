import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaStar, FaQuoteLeft, FaMotorcycle, FaGlobeAmericas, FaHistory, FaWrench } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { motorcycles, testimonials } from "../data";

export default function Home() {
  const { isDark } = useTheme();
  useEffect(() => { AOS.refresh(); }, []);

  const featured = motorcycles.slice(0, 3);

  const stats = [
    { icon: FaHistory, value: "123+", label: "Years of Legacy" },
    { icon: FaGlobeAmericas, value: "60+", label: "Countries" },
    { icon: FaMotorcycle, value: "9.5L+", label: "Bikes Sold / Year" },
    { icon: FaWrench, value: "2100+", label: "Service Centres" },
  ];

  const pillars = [
    { emoji: "🏔️", title: "Born for Adventure", desc: "From the winding roads of Ladakh to the streets of London — Royal Enfield machines are built for every journey." },
    { emoji: "⚙️", title: "Handcrafted Heritage", desc: "Over a century of engineering excellence, with every engine tuned for that signature thump." },
    { emoji: "🤝", title: "Community of Riders", desc: "Join millions of riders worldwide in clubs, rides, and events like Rider Mania and Motoverse." },
  ];

  return (
    <div className="overflow-hidden">
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
            alt="Royal Enfield Himalayan on mountain cliff"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
          <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${isDark ? "from-dark-900" : "from-dark-900/80"}`} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div data-aos="fade-up" data-aos-duration="800">
              <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-semibold tracking-[0.25em] uppercase mb-6 border ${isDark ? "bg-re-red/10 text-re-red border-re-red/20" : "bg-re-red/10 text-re-red border-re-red/20"}`}>
                Since 1901 — Pure Motorcycling
              </span>
            </div>
            <h1
              data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100"
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-wider leading-[0.95] mb-6 text-white"
            >
              ROYAL
              <br />
              <span className="text-shimmer-re">ENFIELD</span>
            </h1>
            <p
              data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200"
              className="text-base sm:text-lg max-w-lg leading-relaxed mb-8 text-gray-300"
            >
              The oldest motorcycle brand in continuous production.
              From the legendary Bullet to the all-new Himalayan 450 —
              discover machines built for the soul.
            </p>
            <div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" className="flex flex-wrap gap-4">
              <Link
                to="/motorcycles"
                className="group px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all duration-300 flex items-center gap-2 hover:gap-3"
              >
                Explore Motorcycles
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 rounded-xl font-semibold text-sm tracking-wider transition-all duration-300 border border-white/25 text-white hover:bg-white/[0.08]"
              >
                Our Heritage
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce-arrow">
          <HiChevronDown className="w-7 h-7 text-white/40" />
        </div>
      </section>

      {/* ─── FEATURED BIKES ─── */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Featured</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>
              THE LINEUP
            </h2>
            <p className={`mt-3 max-w-lg mx-auto text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              Icons of the road. Each with a story, a soul, and over a century of legacy behind it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featured.map((bike, i) => (
              <div
                key={bike.id}
                data-aos="fade-up" data-aos-delay={i * 150}
                className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}
              >
                <div className="img-zoom aspect-[16/10] relative">
                  <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-re-red/90 text-white text-[10px] font-semibold tracking-wider rounded-lg uppercase">{bike.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className={`font-heading text-2xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{bike.name}</h3>
                  <p className={`text-xs mb-4 leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{bike.tagline}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-re-red font-bold text-lg">{bike.price}</span>
                    <Link to={`/motorcycles/${bike.slug}`} className={`text-xs font-medium flex items-center gap-1 transition-all group-hover:gap-2 ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-dark-800"}`}>
                      Explore <FaArrowRight className="text-[10px]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12" data-aos="fade-up">
            <Link to="/motorcycles" className="inline-flex items-center gap-2 px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
              View All Models <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className={`py-20 transition-colors duration-400 ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={s.label} data-aos="zoom-in" data-aos-delay={i * 100} className="text-center">
                <s.icon className="w-7 h-7 text-re-red mx-auto mb-3" />
                <div className={`font-heading text-4xl sm:text-5xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{s.value}</div>
                <p className={`text-xs mt-1 tracking-wider ${isDark ? "text-gray-500" : "text-gray-500"}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PILLARS ─── */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Why Royal Enfield</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>
              BUILT DIFFERENT
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {pillars.map((p, i) => (
              <div
                key={p.title} data-aos="fade-up" data-aos-delay={i * 150}
                className={`p-8 rounded-2xl text-center card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}
              >
                <div className="text-5xl mb-5">{p.emoji}</div>
                <h3 className={`font-heading text-xl tracking-wider mb-3 ${isDark ? "text-white" : "text-dark-800"}`}>{p.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PARALLAX / CTA ─── */}
      <section className="relative py-32 lg:py-44">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/6097784/pexels-photo-6097784.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=2000" alt="Mountain ride" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl tracking-wider text-white mb-5">
            LEAVE <span className="text-re-red">EVERYTHING</span> BEHIND
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-8">
            The open road calls. Whether it's a solo ride through the Himalayas or a weekend
            cruise with friends — every Royal Enfield journey is unforgettable.
          </p>
          <Link to="/gallery" className="inline-flex items-center gap-2 px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
            View Gallery <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ─── IMAGE + TEXT ─── */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right" data-aos-duration="1000">
              <div className="rounded-2xl overflow-hidden img-zoom">
                <img src="https://images.pexels.com/photos/28758292/pexels-photo-28758292.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200" alt="Engine detail" className="w-full h-[400px] lg:h-[480px] object-cover" loading="lazy" />
              </div>
            </div>
            <div data-aos="fade-left" data-aos-duration="1000">
              <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Engineering</span>
              <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 mb-5 leading-tight ${isDark ? "text-white" : "text-dark-800"}`}>
                THE <span className="text-re-red">THUMP</span>
                <br />THAT MOVES YOU
              </h2>
              <p className={`leading-relaxed mb-5 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                That iconic Royal Enfield thump isn't just a sound — it's a feeling.
                Born from a long-stroke engine design refined over decades, it's the
                heartbeat that connects rider to machine on every ride.
              </p>
              <ul className="space-y-2.5">
                {["UCE & J-Series single-cylinder engines", "648cc Parallel Twin with 270° firing order", "All-new 452cc Sherpa engine (Himalayan 450)", "Ride-by-wire throttle & dual-channel ABS"].map((t) => (
                  <li key={t} className={`flex items-center gap-3 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    <span className="w-1.5 h-1.5 bg-re-red rounded-full shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className={`py-20 lg:py-28 transition-colors duration-400 ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Testimonials</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>
              RIDER STORIES
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <div
                key={t.id} data-aos="flip-up" data-aos-delay={i * 150}
                className={`p-8 rounded-2xl card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}
              >
                <FaQuoteLeft className="text-re-red/20 text-3xl mb-4" />
                <p className={`text-sm leading-relaxed mb-5 italic ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <FaStar key={j} className="text-re-gold text-xs" />
                  ))}
                </div>
                <p className={`font-semibold text-sm ${isDark ? "text-white" : "text-dark-800"}`}>{t.name}</p>
                <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>{t.bike}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className={`py-20 transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-3xl mx-auto px-4 text-center" data-aos="fade-up">
          <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mb-4 ${isDark ? "text-white" : "text-dark-800"}`}>
            JOIN THE <span className="text-re-red">RIDE</span>
          </h2>
          <p className={`mb-8 text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>
            Get updates on new launches, ride events, and exclusive Royal Enfield content.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email" placeholder="Your email address"
              className={`flex-1 px-5 py-3.5 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-re-red ${isDark ? "bg-dark-700 text-white placeholder:text-gray-600 border border-white/[0.06]" : "bg-white text-dark-800 placeholder:text-gray-400 border border-black/[0.06]"}`}
            />
            <button type="submit" className="px-8 py-3.5 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
