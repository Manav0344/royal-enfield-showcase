import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight, FaTachometerAlt, FaBolt, FaCog, FaGasPump, FaWeight, FaRulerVertical, FaRoad, FaTachometerAlt as FaSpeed, FaMotorcycle, FaPalette, FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { motorcycles } from "../data";

export default function MotorcycleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  useEffect(() => { AOS.refresh(); }, [slug]);

  const bike = motorcycles.find((m) => m.slug === slug);
  const bikeIndex = motorcycles.findIndex((m) => m.slug === slug);
  const prevBike = bikeIndex > 0 ? motorcycles[bikeIndex - 1] : null;
  const nextBike = bikeIndex < motorcycles.length - 1 ? motorcycles[bikeIndex + 1] : null;
  const otherBikes = motorcycles.filter((m) => m.id !== bike?.id).slice(0, 3);

  if (!bike) {
    return (
      <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] flex items-center justify-center ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="text-center px-4">
          <h1 className={`font-heading text-5xl tracking-wider mb-4 ${isDark ? "text-white" : "text-dark-800"}`}>MOTORCYCLE NOT FOUND</h1>
          <p className={`text-sm mb-8 ${isDark ? "text-gray-500" : "text-gray-500"}`}>The motorcycle you're looking for doesn't exist.</p>
          <Link to="/motorcycles" className="px-6 py-3 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-sm font-semibold transition-all">
            View All Motorcycles
          </Link>
        </div>
      </div>
    );
  }

  const specs = [
    { icon: FaTachometerAlt, label: "Engine", value: bike.engine },
    { icon: FaBolt, label: "Power", value: bike.power },
    { icon: FaCog, label: "Torque", value: bike.torque },
    { icon: FaGasPump, label: "Displacement", value: bike.displacement },
    { icon: FaWeight, label: "Kerb Weight", value: bike.weight },
    { icon: FaRulerVertical, label: "Seat Height", value: bike.seatHeight },
    { icon: FaRoad, label: "Mileage", value: bike.mileage },
    { icon: FaSpeed, label: "Top Speed", value: bike.topSpeed },
  ];

  const detailSpecs = [
    ["Displacement", bike.displacement],
    ["Engine Type", bike.engine],
    ["Max Power", bike.power],
    ["Max Torque", bike.torque],
    ["Fuel System", bike.fuelSystem],
    ["Gearbox", bike.gearbox],
    ["Brakes (F/R)", bike.brakes],
    ["Kerb Weight", bike.weight],
    ["Fuel Tank", bike.fuelTank],
    ["Seat Height", bike.seatHeight],
    ["Mileage (approx)", bike.mileage],
    ["Top Speed", bike.topSpeed],
  ];

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>

      {/* ── HERO IMAGE ── */}
      <section className="relative h-[50vh] sm:h-[55vh] lg:h-[65vh] overflow-hidden">
        <img src={bike.image} alt={bike.name} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t via-black/30 to-black/10 ${isDark ? "from-dark-900" : "from-dark-900/90"}`} />
        {/* Back button */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
          <button onClick={() => navigate("/motorcycles")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all bg-black/40 text-white hover:bg-black/60 backdrop-blur-sm">
            <FaArrowLeft className="text-[10px]" /> All Models
          </button>
        </div>
        {/* Category badge */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10">
          <span className="px-3 py-1.5 bg-re-red/90 text-white text-[10px] font-semibold tracking-wider rounded-lg uppercase">{bike.category}</span>
        </div>
        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-14 z-10">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl tracking-wider leading-none text-white" data-aos="fade-up">
              {bike.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base font-serif italic max-w-lg text-gray-300" data-aos="fade-up" data-aos-delay="100">
              {bike.tagline}
            </p>
            <p className="text-re-red font-heading text-3xl tracking-wider mt-3" data-aos="fade-up" data-aos-delay="150">
              {bike.price} <span className="text-xs font-body tracking-normal text-gray-400">Ex-showroom</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── QUICK SPECS BAR ── */}
      <section className={`py-6 border-b transition-colors ${isDark ? "bg-dark-800 border-white/[0.04]" : "bg-white border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {specs.map((s) => (
              <div key={s.label} className="text-center py-2" data-aos="fade-up">
                <s.icon className={`text-re-red text-sm mx-auto mb-1`} />
                <p className={`text-[11px] font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{s.value}</p>
                <p className={`text-[9px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BUTTONS ── */}
      <section className={`py-8 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3" data-aos="fade-up">
            <Link to="/contact" className="px-8 py-3.5 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-sm font-semibold tracking-wider transition-all flex items-center gap-2">
              <FaMotorcycle size={14} /> Book Test Ride
            </Link>
            <Link to="/contact" className={`px-8 py-3.5 rounded-xl text-sm font-semibold tracking-wider transition-all border ${isDark ? "border-white/20 text-white hover:bg-white/[0.04]" : "border-dark-800/20 text-dark-800 hover:bg-black/[0.03]"}`}>
              Get Price Quote
            </Link>
            <Link to="/accessories" className={`px-8 py-3.5 rounded-xl text-sm font-semibold tracking-wider transition-all border ${isDark ? "border-white/20 text-white hover:bg-white/[0.04]" : "border-dark-800/20 text-dark-800 hover:bg-black/[0.03]"}`}>
              View Accessories
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT THIS BIKE ── */}
      <section className={`py-16 lg:py-20 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div data-aos="fade-right">
              <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">About</span>
              <h2 className={`font-heading text-3xl sm:text-4xl tracking-wider mt-2 mb-5 ${isDark ? "text-white" : "text-dark-800"}`}>
                THE {bike.name.toUpperCase()}
              </h2>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                {bike.description}
              </p>
              {/* Highlights */}
              <div className="space-y-3">
                {bike.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <FaCheckCircle className="text-re-red text-sm mt-0.5 shrink-0" />
                    <p className={`text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}>{h}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Colors */}
            <div data-aos="fade-left">
              <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Colours</span>
              <h3 className={`font-heading text-2xl tracking-wider mt-2 mb-5 ${isDark ? "text-white" : "text-dark-800"}`}>AVAILABLE IN</h3>
              <div className="flex flex-wrap gap-3 mb-8">
                {bike.colors.map((c) => (
                  <span key={c} className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${isDark ? "bg-dark-600 text-gray-300 border border-white/[0.06]" : "bg-light-200 text-gray-600 border border-black/[0.04]"}`}>
                    <FaPalette className="inline mr-1.5 text-[10px] text-re-red" />
                    {c}
                  </span>
                ))}
              </div>
              {/* Key stats */}
              <div className={`grid grid-cols-2 gap-4 p-6 rounded-2xl ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <div className="text-center">
                  <p className="text-re-red font-heading text-3xl tracking-wider">{bike.power}</p>
                  <p className={`text-[10px] mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Max Power</p>
                </div>
                <div className="text-center">
                  <p className="text-re-red font-heading text-3xl tracking-wider">{bike.torque}</p>
                  <p className={`text-[10px] mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Max Torque</p>
                </div>
                <div className="text-center">
                  <p className={`font-heading text-3xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{bike.topSpeed}</p>
                  <p className={`text-[10px] mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Top Speed</p>
                </div>
                <div className="text-center">
                  <p className={`font-heading text-3xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{bike.mileage}</p>
                  <p className={`text-[10px] mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Mileage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL SPEC SHEET ── */}
      <section className={`py-16 lg:py-20 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Specifications</span>
            <h2 className={`font-heading text-3xl sm:text-4xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>TECH SHEET</h2>
          </div>
          <div className={`rounded-2xl overflow-hidden ${isDark ? "border border-white/[0.04]" : "border border-black/[0.04] shadow-sm"}`} data-aos="fade-up">
            {detailSpecs.map(([label, val], i) => (
              <div key={label} className={`flex items-center justify-between px-6 py-4 ${i % 2 === 0 ? (isDark ? "bg-dark-800" : "bg-white") : (isDark ? "bg-dark-700" : "bg-light-200")} ${i < detailSpecs.length - 1 ? (isDark ? "border-b border-white/[0.03]" : "border-b border-black/[0.03]") : ""}`}>
                <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>{label}</span>
                <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WARRANTY ── */}
      <section className={`py-12 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" data-aos="fade-up">
            {[
              { icon: FaShieldAlt, title: "3-Year Warranty", desc: "Standard manufacturer warranty up to 40,000 km." },
              { icon: FaRoad, title: "24/7 RSA", desc: "Pan-India roadside assistance with every purchase." },
              { icon: FaGasPump, title: "Easy EMI", desc: "Financing from ₹2,999/month with leading banks." },
            ].map((item) => (
              <div key={item.title} className={`flex items-center gap-4 p-5 rounded-2xl ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <item.icon className="text-re-red text-xl shrink-0" />
                <div>
                  <h4 className={`font-heading text-sm tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{item.title}</h4>
                  <p className={`text-[11px] ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PREV / NEXT NAV ── */}
      <section className={`py-6 border-t border-b transition-colors ${isDark ? "bg-dark-900 border-white/[0.04]" : "bg-light-100 border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {prevBike ? (
              <Link to={`/motorcycles/${prevBike.slug}`} className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-dark-800"}`}>
                <FaArrowLeft className="text-xs" /> {prevBike.name}
              </Link>
            ) : <span />}
            {nextBike ? (
              <Link to={`/motorcycles/${nextBike.slug}`} className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-dark-800"}`}>
                {nextBike.name} <FaArrowRight className="text-xs" />
              </Link>
            ) : <span />}
          </div>
        </div>
      </section>

      {/* ── YOU MAY ALSO LIKE ── */}
      <section className={`py-16 lg:py-20 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Explore More</span>
            <h2 className={`font-heading text-3xl sm:text-4xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>YOU MAY ALSO LIKE</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherBikes.map((b, i) => (
              <Link to={`/motorcycles/${b.slug}`} key={b.id} data-aos="fade-up" data-aos-delay={i * 100}
                className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}>
                <div className="img-zoom aspect-[16/10]">
                  <img src={b.image} alt={b.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-5">
                  <h3 className={`font-heading text-xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{b.name}</h3>
                  <p className={`text-[11px] mb-3 ${isDark ? "text-gray-500" : "text-gray-500"}`}>{b.tagline}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-re-red font-bold text-sm">{b.price}</span>
                    <span className={`text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      View <FaArrowRight className="text-[10px]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
