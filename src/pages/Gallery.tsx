import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaArrowRight, FaCamera, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaMotorcycle } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { galleryImages } from "../data";

export default function Gallery() {
  const { isDark } = useTheme();
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => { AOS.refresh(); }, []);

  const cats = ["All", ...Array.from(new Set(galleryImages.map((g) => g.category)))];

  const filtered = useMemo(() => {
    if (cat === "All") return galleryImages;
    return galleryImages.filter((g) => g.category === cat);
  }, [cat]);

  const open = (i: number) => { setLightbox(i); document.body.style.overflow = "hidden"; };
  const close = () => { setLightbox(null); document.body.style.overflow = ""; };

  const next = useCallback(() => {
    if (lightbox !== null) setLightbox((lightbox + 1) % filtered.length);
  }, [lightbox, filtered.length]);

  const prev = useCallback(() => {
    if (lightbox !== null) setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  }, [lightbox, filtered.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, next, prev]);

  const featuredRides = [
    { title: "Ladakh Odyssey", location: "Leh – Pangong – Nubra", days: "12 Days", riders: "2,500+", image: "https://images.pexels.com/photos/32630752/pexels-photo-32630752.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", desc: "The ultimate high-altitude motorcycle journey through the Himalayas." },
    { title: "Spiti Valley Expedition", location: "Shimla – Kaza – Manali", days: "10 Days", riders: "1,800+", image: "https://images.pexels.com/photos/28238704/pexels-photo-28238704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", desc: "Remote desert mountains, ancient monasteries, and treacherous passes." },
    { title: "Coastal Karnataka", location: "Bangalore – Gokarna – Goa", days: "5 Days", riders: "3,200+", image: "https://images.pexels.com/photos/5884246/pexels-photo-5884246.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", desc: "Winding Western Ghats, pristine beaches, and scenic coastal highways." },
  ];

  const galleryStats = [
    { icon: FaCamera, value: "15K+", label: "Photos Shared" },
    { icon: FaMapMarkerAlt, value: "120+", label: "Ride Routes" },
    { icon: FaCalendarAlt, value: "50+", label: "Annual Rides" },
    { icon: FaUsers, value: "2M+", label: "Community Riders" },
  ];

  const currentImg = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
      {/* ── BANNER ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/28238704/pexels-photo-28238704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=2000" alt="Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 data-aos="fade-up" className="font-heading text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white">
            THE <span className="text-re-red">GALLERY</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-gray-300">
            Moments captured from rides across mountains, highways, and beyond.
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={`py-10 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryStats.map((s, i) => (
              <div key={s.label} data-aos="zoom-in" data-aos-delay={i * 80} className="text-center py-4">
                <s.icon className="text-re-red text-xl mx-auto mb-2" />
                <p className={`font-heading text-3xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>{s.value}</p>
                <p className={`text-xs mt-1 ${isDark ? "text-gray-500" : "text-gray-500"}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className={`py-5 border-b border-t transition-colors ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 flex-wrap justify-center">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-5 py-2 rounded-xl text-xs font-medium tracking-wider uppercase transition-all ${cat === c ? "bg-re-red text-white shadow-lg shadow-re-red/20" : isDark ? "bg-dark-700 text-gray-400 hover:bg-dark-600 border border-white/[0.04]" : "bg-white text-gray-500 hover:bg-gray-50 border border-black/[0.04]"}`}
              >{c}</button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASONRY GALLERY ── */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="masonry">
            {filtered.map((img, i) => (
              <div key={img.id} data-aos="fade-up" data-aos-delay={Math.min(i * 50, 300)} className="masonry-item">
                <div onClick={() => open(i)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all ${isDark ? "border border-white/[0.04]" : "border border-black/[0.04] shadow-sm"}`}>
                  <img src={img.src} alt={img.title} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                    <FaExpand className="text-white/60 text-sm mb-2" />
                    <h3 className="text-white font-heading text-base sm:text-lg tracking-wider leading-tight">{img.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-re-red text-[10px] font-semibold tracking-wider uppercase">{img.bike}</span>
                      <span className="text-white/30 text-[10px]">·</span>
                      <span className="text-white/50 text-[10px]">{img.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED RIDES ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Ride Stories</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>LEGENDARY ROUTES</h2>
            <p className={`mt-3 text-sm max-w-lg mx-auto ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              Every photo tells a story. Here are some of the most iconic RE ride routes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredRides.map((ride, i) => (
              <div key={ride.title} data-aos="fade-up" data-aos-delay={i * 120}
                className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <div className="img-zoom aspect-[16/10]">
                  <img src={ride.image} alt={ride.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className={`font-heading text-xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{ride.title}</h3>
                  <p className={`text-xs mb-4 leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{ride.desc}</p>
                  <div className={`flex items-center gap-4 text-[11px] pt-3 border-t ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
                    <span className={isDark ? "text-gray-400" : "text-gray-500"}>📍 {ride.location}</span>
                    <span className={isDark ? "text-gray-400" : "text-gray-500"}>🗓️ {ride.days}</span>
                  </div>
                  <p className={`text-[10px] mt-2 ${isDark ? "text-re-gold/70" : "text-re-gold-dark"}`}>{ride.riders} riders completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY PARALLAX ── */}
      <section className="relative py-28 lg:py-36">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/33212453/pexels-photo-33212453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=2000" alt="Himalayan ride" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-white mb-4">SHARE YOUR <span className="text-re-red">STORY</span></h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Tag #RoyalEnfield on Instagram to get featured. Your ride could inspire millions.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
            Join the Community <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* ── BEHIND THE LENS ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <div className="rounded-2xl overflow-hidden img-zoom">
                <img src="https://images.pexels.com/photos/4117795/pexels-photo-4117795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1200" alt="Rider on mountain" className="w-full h-[350px] lg:h-[420px] object-cover" loading="lazy" />
              </div>
            </div>
            <div data-aos="fade-left">
              <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Behind the Lens</span>
              <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 mb-5 leading-tight ${isDark ? "text-white" : "text-dark-800"}`}>
                EVERY RIDE IS A <span className="text-re-red">STORY</span>
              </h2>
              <p className={`text-sm leading-relaxed mb-5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                Our community of riders and photographers captures the raw beauty of motorcycling — from the frozen passes of Ladakh to the rain-soaked roads of Kerala.
              </p>
              <ul className="space-y-3">
                {["Shot by riders, for riders — no studio setups", "Curated from 15,000+ community submissions", "Covers 120+ iconic routes across India", "Updated monthly with fresh ride stories"].map((t) => (
                  <li key={t} className={`flex items-center gap-3 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    <span className="w-1.5 h-1.5 bg-re-red rounded-full shrink-0" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── EVENTS ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Events</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>RIDE WITH US</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Rider Mania 2025", date: "Nov 21–23, 2025", loc: "Vagator, Goa", desc: "The world's largest gathering of Royal Enfield riders." },
              { title: "Motoverse", date: "Year-round", loc: "Pan India", desc: "Curated multi-day rides across India's most stunning routes." },
              { title: "One Ride", date: "April 2025", loc: "Global — 60+ countries", desc: "The single largest one-day riding event on the planet." },
            ].map((ev, i) => (
              <div key={ev.title} data-aos="fade-up" data-aos-delay={i * 100}
                className={`p-6 rounded-2xl card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <p className="text-re-red text-[10px] font-semibold tracking-[0.2em] uppercase mb-2">{ev.date}</p>
                <h3 className={`font-heading text-xl tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{ev.title}</h3>
                <p className={`text-[11px] mb-3 ${isDark ? "text-re-gold/60" : "text-re-gold-dark"}`}>📍 {ev.loc}</p>
                <p className={`text-xs leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{ev.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LIGHTBOX WITH FULL BIKE DETAILS
      ══════════════════════════════════════════ */}
      {lightbox !== null && currentImg && (
        <div className="fixed inset-0 z-[100] flex" onClick={close}>
          {/* Dark background */}
          <div className="absolute inset-0 bg-black/95" />

          {/* Close button */}
          <button onClick={close} className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 text-white/50 hover:text-white p-2 transition-colors" aria-label="Close">
            <FaTimes size={20} />
          </button>

          {/* Prev / Next */}
          <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 text-white/40 hover:text-white p-3 transition-colors" aria-label="Previous">
            <FaChevronLeft size={20} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 text-white/40 hover:text-white p-3 transition-colors" aria-label="Next">
            <FaChevronRight size={20} />
          </button>

          {/* Content — image + info panel */}
          <div className="relative z-10 flex flex-col lg:flex-row w-full h-full" onClick={(e) => e.stopPropagation()}>

            {/* Image area */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8 min-h-0">
              <img
                src={currentImg.src}
                alt={currentImg.title}
                className="max-w-full max-h-[50vh] lg:max-h-[85vh] object-contain rounded-xl"
              />
            </div>

            {/* Info panel */}
            <div className="lg:w-[360px] xl:w-[400px] shrink-0 bg-dark-900/80 backdrop-blur-xl lg:border-l border-t lg:border-t-0 border-white/[0.06] overflow-y-auto">
              <div className="p-6 sm:p-8">
                {/* Counter */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">{currentImg.category}</span>
                  <span className="text-white/30 text-xs">{lightbox + 1} / {filtered.length}</span>
                </div>

                {/* Title */}
                <h2 className="font-heading text-3xl sm:text-4xl tracking-wider text-white leading-tight mb-2">
                  {currentImg.title}
                </h2>

                {/* Bike name */}
                <div className="flex items-center gap-2 mb-5">
                  <FaMotorcycle className="text-re-red text-sm" />
                  <span className="text-re-red font-heading text-lg tracking-wider">{currentImg.bike}</span>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {currentImg.description}
                </p>

                {/* Details grid */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-re-gold/70 text-sm mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-500 tracking-wider uppercase">Location</p>
                      <p className="text-white text-sm font-medium">{currentImg.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaMotorcycle className="text-re-gold/70 text-sm mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-500 tracking-wider uppercase">Motorcycle</p>
                      <p className="text-white text-sm font-medium">{currentImg.bike}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FaCamera className="text-re-gold/70 text-sm mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-500 tracking-wider uppercase">Category</p>
                      <p className="text-white text-sm font-medium">{currentImg.category}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-white/[0.06] pt-5 space-y-3">
                  <Link to="/motorcycles" onClick={close}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-[12px] font-semibold tracking-wider uppercase transition-all">
                    <FaMotorcycle size={13} /> Explore {currentImg.bike}
                  </Link>
                  <Link to="/gallery" onClick={close}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[12px] font-semibold tracking-wider uppercase transition-all border border-white/[0.1] text-white/70 hover:text-white hover:bg-white/[0.04]">
                    <FaCamera size={12} /> View All Photos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
