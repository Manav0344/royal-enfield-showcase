import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaFilter, FaSort, FaTachometerAlt, FaBolt, FaCog, FaArrowRight, FaShieldAlt, FaTools, FaHeadset, FaStar } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { motorcycles } from "../data";

export default function Motorcycles() {
  const { isDark } = useTheme();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => { AOS.refresh(); }, []);

  const categories = ["All", ...Array.from(new Set(motorcycles.map((m) => m.category)))];

  const filtered = useMemo(() => {
    let result = motorcycles.filter((m) => {
      const q = search.toLowerCase();
      const match = m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
      const catMatch = category === "All" || m.category === category;
      return match && catMatch;
    });
    result = [...result].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return parseInt(a.price.replace(/\D/g, "")) - parseInt(b.price.replace(/\D/g, ""));
      if (sortBy === "power") return parseInt(b.power) - parseInt(a.power);
      return 0;
    });
    return result;
  }, [search, category, sortBy]);

  const compareSpecs = [
    { label: "350cc Singles", models: "Bullet, Classic, Hunter, Meteor", engine: "349cc J-Series / UCE", power: "20.2 HP", torque: "27 Nm", weight: "~195 kg", type: "Single Cylinder" },
    { label: "450cc Adventure", models: "Himalayan 450", engine: "452cc Sherpa", power: "40 HP", torque: "40 Nm", weight: "196 kg", type: "Single Cylinder" },
    { label: "650cc Twins", models: "Interceptor, Continental GT, Super Meteor, Shotgun", engine: "648cc Parallel Twin", power: "47 HP", torque: "52 Nm", weight: "~215 kg", type: "Parallel Twin" },
  ];

  const techFeatures = [
    { icon: "🔧", title: "Tripper Navigation", desc: "Turn-by-turn navigation pod powered by Google Maps. Available on Meteor 350 and all 650 Twins." },
    { icon: "🛡️", title: "Dual-Channel ABS", desc: "Standard across the entire range for confident braking on any surface, rain or shine." },
    { icon: "⚡", title: "USB Charging", desc: "Integrated USB charger keeps your devices powered up on every ride." },
    { icon: "🎨", title: "Make It Yours (MIY)", desc: "Customise your motorcycle online with colors, seats, and accessories before you buy." },
    { icon: "📱", title: "Royal Enfield App", desc: "Track rides, service history, locate dealers, and connect with the global RE community." },
    { icon: "🌍", title: "Global Service Network", desc: "2,100+ touchpoints across India and 1,000+ international service centres in 60+ countries." },
  ];

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
      {/* ── BANNER ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/4297505/pexels-photo-4297505.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=2000" alt="Motorcycles banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 data-aos="fade-up" className="font-heading text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white">
            OUR <span className="text-re-red">MOTORCYCLES</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-gray-300">
            From the timeless Bullet 350 to the mighty 650 Twins — find your ride.
          </p>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className={`sticky top-16 sm:top-[68px] lg:top-[72px] z-20 py-3 border-b transition-colors duration-300 ${isDark ? "bg-dark-900/95 backdrop-blur-2xl border-white/[0.04]" : "bg-light-100/95 backdrop-blur-2xl border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <FaSearch className={`absolute left-3.5 top-1/2 -translate-y-1/2 text-xs ${isDark ? "text-gray-600" : "text-gray-400"}`} />
              <input type="text" placeholder="Search models..." value={search} onChange={(e) => setSearch(e.target.value)}
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-re-red ${isDark ? "bg-dark-700 text-white placeholder:text-gray-600 border border-white/[0.06]" : "bg-white text-dark-800 placeholder:text-gray-400 border border-black/[0.06]"}`} />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <FaFilter className={`text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`} />
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-medium tracking-wider uppercase transition-all ${category === c ? "bg-re-red text-white" : isDark ? "bg-dark-600 text-gray-400 hover:bg-dark-500" : "bg-white text-gray-500 hover:bg-gray-100 border border-black/[0.04]"}`}
                >{c}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <FaSort className={`text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className={`px-3 py-2 rounded-xl text-[11px] font-medium outline-none ${isDark ? "bg-dark-700 text-gray-400 border border-white/[0.06]" : "bg-white text-gray-500 border border-black/[0.06]"}`}>
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="power">Power</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOTORCYCLE GRID ── */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className={`text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>No motorcycles found. Try a different search or filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((bike, i) => (
                <div key={bike.id} data-aos="fade-up" data-aos-delay={i * 80}
                  className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}>
                  <div className="img-zoom aspect-[16/10] relative">
                    <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-re-red/90 text-white text-[10px] font-semibold tracking-wider rounded-lg uppercase">{bike.category}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className={`font-heading text-2xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{bike.name}</h3>
                    <p className={`text-xs mb-4 leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{bike.tagline}</p>
                    <div className={`grid grid-cols-3 gap-2 py-3 border-t border-b mb-4 ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
                      <div className="text-center">
                        <FaTachometerAlt className={`mx-auto mb-0.5 text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`} />
                        <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{bike.engine}</p>
                        <p className={`text-[9px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>Engine</p>
                      </div>
                      <div className="text-center">
                        <FaBolt className={`mx-auto mb-0.5 text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`} />
                        <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{bike.power}</p>
                        <p className={`text-[9px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>Power</p>
                      </div>
                      <div className="text-center">
                        <FaCog className={`mx-auto mb-0.5 text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`} />
                        <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{bike.torque}</p>
                        <p className={`text-[9px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>Torque</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>Ex-showroom</p>
                        <p className="text-re-red font-bold text-lg">{bike.price}</p>
                      </div>
                      <Link to={`/motorcycles/${bike.slug}`} className="group/btn px-4 py-2 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5">
                        Explore <FaArrowRight className="text-[10px] transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── COMPARE PLATFORMS ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Compare</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>CHOOSE YOUR PLATFORM</h2>
            <p className={`mt-3 text-sm max-w-lg mx-auto ${isDark ? "text-gray-500" : "text-gray-500"}`}>Three engine families. One legendary DNA.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {compareSpecs.map((spec, i) => (
              <div key={spec.label} data-aos="fade-up" data-aos-delay={i * 120}
                className={`rounded-2xl p-7 transition-all card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <h3 className={`font-heading text-2xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{spec.label}</h3>
                <p className={`text-xs mb-5 ${isDark ? "text-gray-500" : "text-gray-500"}`}>{spec.models}</p>
                <div className="space-y-3">
                  {[
                    ["Engine", spec.engine],
                    ["Power", spec.power],
                    ["Torque", spec.torque],
                    ["Weight", spec.weight],
                    ["Type", spec.type],
                  ].map(([label, val]) => (
                    <div key={label} className={`flex justify-between items-center py-2 border-b ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
                      <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>{label}</span>
                      <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGY & FEATURES ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Technology</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>BUILT WITH PURPOSE</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techFeatures.map((feat, i) => (
              <div key={feat.title} data-aos="fade-up" data-aos-delay={i * 80}
                className={`p-6 rounded-2xl card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}>
                <div className="text-3xl mb-4">{feat.icon}</div>
                <h3 className={`font-heading text-lg tracking-wider mb-2 ${isDark ? "text-white" : "text-dark-800"}`}>{feat.title}</h3>
                <p className={`text-xs leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARALLAX CTA ── */}
      <section className="relative py-28 lg:py-36">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/5015300/pexels-photo-5015300.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=2000" alt="Mountain road" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-white mb-4">FIND YOUR <span className="text-re-red">RIDE</span></h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Visit any of our 2,100+ dealerships across India or book a test ride online. Your next adventure starts with a single ride.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
            Book a Test Ride <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ── OWNERSHIP BENEFITS ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Ownership</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>THE RE PROMISE</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FaShieldAlt, title: "3-Year Warranty", desc: "Comprehensive coverage up to 40,000 km with extendable plans up to 5 years." },
              { icon: FaTools, title: "Genuine Parts", desc: "Over 1,200 genuine accessories and spare parts available at every touchpoint." },
              { icon: FaHeadset, title: "24/7 RSA", desc: "Round-the-clock roadside assistance with pan-India coverage for peace of mind." },
              { icon: FaStar, title: "RE Community", desc: "Access to Rider Mania, Motoverse, curated rides, and a global brotherhood of riders." },
            ].map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={i * 100}
                className={`p-6 rounded-2xl text-center card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <item.icon className="text-re-red text-2xl mx-auto mb-4" />
                <h3 className={`font-heading text-lg tracking-wider mb-2 ${isDark ? "text-white" : "text-dark-800"}`}>{item.title}</h3>
                <p className={`text-xs leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
