import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaCheck, FaArrowRight, FaTruck, FaUndo, FaShieldAlt, FaCreditCard } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { accessories } from "../data";

export default function Accessories() {
  const { isDark } = useTheme();
  const { addItem, items } = useCart();
  const [cat, setCat] = useState("All");
  const [justAdded, setJustAdded] = useState<Set<number>>(new Set());

  useEffect(() => { AOS.refresh(); }, []);

  const cats = ["All", ...Array.from(new Set(accessories.map((a) => a.category)))];

  const filtered = useMemo(() => {
    if (cat === "All") return accessories;
    return accessories.filter((a) => a.category === cat);
  }, [cat]);

  const handleAdd = (product: typeof accessories[0]) => {
    addItem(product);
    setJustAdded((p) => new Set(p).add(product.id));
    setTimeout(() => setJustAdded((p) => { const n = new Set(p); n.delete(product.id); return n; }), 1500);
  };

  const getQtyInCart = (id: number) => {
    const found = items.find((i) => i.product.id === id);
    return found ? found.qty : 0;
  };

  const whyGenuine = [
    { emoji: "✅", title: "Perfect Fit", desc: "Designed, tested, and manufactured specifically for your Royal Enfield model. Zero compatibility issues." },
    { emoji: "🛡️", title: "Certified Safety", desc: "All protective gear meets international CE, DOT, and ISI safety standards." },
    { emoji: "🔬", title: "Quality Tested", desc: "Every product undergoes rigorous testing — UV resistance, abrasion tests, impact tests, and more." },
    { emoji: "📦", title: "Warranty Backed", desc: "Genuine accessories come with a manufacturer warranty and are covered under the RE service network." },
  ];

  const collections = [
    { title: "Urban Commuter", desc: "Lightweight helmets, reflective jackets, and compact bags for the daily city rider.", image: "https://images.pexels.com/photos/25912551/pexels-photo-25912551.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { title: "Touring Essentials", desc: "Waterproof panniers, touring jackets, heated grips, and long-ride comfort accessories.", image: "https://images.pexels.com/photos/12426919/pexels-photo-12426919.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
    { title: "Adventure Ready", desc: "Tank bags, crash guards, knuckle protectors, and off-road boots for serious trail riding.", image: "https://images.pexels.com/photos/8444642/pexels-photo-8444642.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
  ];

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
      {/* ── BANNER ── */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/5794247/pexels-photo-5794247.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1400" alt="Gear banner" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 data-aos="fade-up" className="font-heading text-5xl sm:text-6xl lg:text-7xl tracking-wider text-white">
            GEAR <span className="text-re-red">UP</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="mt-3 text-sm sm:text-base max-w-lg mx-auto text-gray-300">
            Genuine Royal Enfield riding gear and accessories for every adventure.
          </p>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className={`py-5 border-b transition-colors ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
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

      {/* ── PRODUCT GRID ── */}
      <section className="py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => {
              const isJustAdded = justAdded.has(item.id);
              const qtyInCart = getQtyInCart(item.id);
              return (
                <div key={item.id} data-aos="fade-up" data-aos-delay={i * 70}
                  className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}>
                  <div className="img-zoom aspect-square relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-semibold tracking-wider uppercase ${isDark ? "bg-dark-900/70 text-gray-400" : "bg-white/70 text-gray-600"}`}>{item.category}</span>
                    </div>
                    {qtyInCart > 0 && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-re-red text-white">{qtyInCart} in cart</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />
                  </div>
                  <div className="p-5">
                    <h3 className={`font-semibold text-sm mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{item.name}</h3>
                    <p className={`text-xs leading-relaxed mb-4 ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-re-red font-bold text-base">{item.price}</span>
                      <button onClick={() => handleAdd(item)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-semibold tracking-wider transition-all ${isJustAdded ? "bg-green-600 text-white" : "bg-re-red hover:bg-re-red-dark text-white"}`}>
                        {isJustAdded ? <><FaCheck /> Added!</> : <><FaShoppingBag /> Add to Cart</>}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY GENUINE ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Genuine</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>WHY GO GENUINE?</h2>
            <p className={`mt-3 text-sm max-w-lg mx-auto ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              When it's Royal Enfield on your ride, it should be Royal Enfield on your body too.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyGenuine.map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={i * 100}
                className={`p-6 rounded-2xl text-center card-lift ${isDark ? "bg-dark-700 border border-white/[0.04]" : "bg-light-100 border border-black/[0.04]"}`}>
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className={`font-heading text-lg tracking-wider mb-2 ${isDark ? "text-white" : "text-dark-800"}`}>{item.title}</h3>
                <p className={`text-xs leading-relaxed ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CURATED COLLECTIONS ── */}
      <section className={`py-16 lg:py-24 transition-colors ${isDark ? "bg-dark-900" : "bg-light-100"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-up">
            <span className="text-re-red text-[10px] font-semibold tracking-[0.25em] uppercase">Collections</span>
            <h2 className={`font-heading text-4xl sm:text-5xl tracking-wider mt-2 ${isDark ? "text-white" : "text-dark-800"}`}>SHOP BY RIDE STYLE</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {collections.map((col, i) => (
              <div key={col.title} data-aos="fade-up" data-aos-delay={i * 120}
                className={`group rounded-2xl overflow-hidden card-lift ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}>
                <div className="img-zoom aspect-[4/3] relative">
                  <img src={col.image} alt={col.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-heading text-xl tracking-wider text-white mb-1">{col.title}</h3>
                    <p className="text-xs text-gray-300 leading-relaxed">{col.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHIPPING & SUPPORT STRIP ── */}
      <section className={`py-12 transition-colors ${isDark ? "bg-dark-800" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FaTruck, title: "Free Shipping", desc: "On orders above ₹999" },
              { icon: FaUndo, title: "Easy Returns", desc: "7-day hassle-free returns" },
              { icon: FaShieldAlt, title: "Genuine Products", desc: "100% authentic RE gear" },
              { icon: FaCreditCard, title: "Secure Payment", desc: "SSL encrypted checkout" },
            ].map((item, i) => (
              <div key={item.title} data-aos="zoom-in" data-aos-delay={i * 80} className="text-center">
                <item.icon className="text-re-red text-xl mx-auto mb-3" />
                <h4 className={`font-heading text-sm tracking-wider mb-1 ${isDark ? "text-white" : "text-dark-800"}`}>{item.title}</h4>
                <p className={`text-[11px] ${isDark ? "text-gray-500" : "text-gray-500"}`}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARALLAX CTA ── */}
      <section className="relative py-28 lg:py-36">
        <div className="absolute inset-0">
          <img src="https://images.pexels.com/photos/27565420/pexels-photo-27565420.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=800&w=1200" alt="Rider gear" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center" data-aos="zoom-in">
          <h2 className="font-heading text-4xl sm:text-5xl tracking-wider text-white mb-4">RIDE <span className="text-re-red">PROTECTED</span></h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            The right gear doesn't just protect you — it makes every ride more confident, more comfortable, and more you.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
            Visit a Store <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
