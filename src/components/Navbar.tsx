import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiSun, FiMoon, FiShoppingCart } from "react-icons/fi";
import { FaMotorcycle } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { navLinks } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? isDark
              ? "bg-dark-950/90 backdrop-blur-2xl shadow-[0_2px_24px_rgba(0,0,0,0.6)] border-b border-white/[0.05]"
              : "bg-white/90 backdrop-blur-2xl shadow-[0_2px_24px_rgba(0,0,0,0.06)] border-b border-black/[0.05]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[68px] lg:h-[72px]">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 rounded-full bg-re-red flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-md shadow-re-red/20">
                <span className="text-white font-heading text-[13px] font-bold tracking-wide">RE</span>
              </div>
              <div className="hidden sm:block">
                <p className={`font-heading text-[14px] tracking-[0.18em] leading-none transition-colors duration-300 ${isDark ? "text-white" : "text-dark-800"}`}>
                  ROYAL ENFIELD
                </p>
                <p className={`text-[8px] tracking-[0.3em] mt-[2px] font-medium transition-colors duration-300 ${isDark ? "text-re-gold/70" : "text-re-gold-dark"}`}>
                  PURE MOTORCYCLING
                </p>
              </div>
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link key={link.name} to={link.path}
                    className={`relative px-3.5 py-2 rounded-lg text-[12px] font-semibold tracking-[0.14em] uppercase transition-all duration-300 ${active ? "text-re-red" : isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-dark-800"}`}>
                    {link.name}
                    {active && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-re-red rounded-full" />}
                  </Link>
                );
              })}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-1.5">
              {/* Theme toggle */}
              <button onClick={toggleTheme}
                className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${isDark ? "text-re-gold hover:bg-white/[0.08]" : "text-dark-400 hover:bg-black/[0.05]"}`}
                aria-label="Toggle theme">
                {isDark ? <FiSun size={17} /> : <FiMoon size={17} />}
              </button>

              {/* Cart icon */}
              <Link to="/cart"
                className={`relative w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${isDark ? "text-gray-400 hover:text-white hover:bg-white/[0.08]" : "text-gray-500 hover:text-dark-800 hover:bg-black/[0.05]"}`}
                aria-label="Cart">
                <FiShoppingCart size={17} />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] bg-re-red text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {totalItems > 9 ? "9+" : totalItems}
                  </span>
                )}
              </Link>

              {/* CTA desktop */}
              <Link to="/contact"
                className="hidden lg:flex items-center gap-1.5 ml-1 px-4 py-2 bg-re-red hover:bg-re-red-dark text-white rounded-lg text-[11px] font-semibold tracking-[0.12em] uppercase transition-all duration-300">
                <FaMotorcycle size={12} /> Test Ride
              </Link>

              {/* Hamburger */}
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-full transition-all duration-300 ${isDark ? "hover:bg-white/[0.08]" : "hover:bg-black/[0.05]"}`}
                aria-label="Menu">
                <span className={`block w-[18px] h-[2px] rounded-full transition-all duration-300 origin-center ${isDark ? "bg-white" : "bg-dark-800"} ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block w-[18px] h-[2px] rounded-full transition-all duration-300 ${isDark ? "bg-white" : "bg-dark-800"} ${mobileOpen ? "opacity-0" : ""}`} />
                <span className={`block w-[18px] h-[2px] rounded-full transition-all duration-300 origin-center ${isDark ? "bg-white" : "bg-dark-800"} ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full z-50 w-[280px] max-w-[80vw] transition-transform duration-400 ease-out lg:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"} ${isDark ? "bg-dark-900" : "bg-white"}`}
        style={{ boxShadow: mobileOpen ? "-8px 0 30px rgba(0,0,0,0.3)" : "none" }}>

        <div className="h-[3px] bg-re-red w-full" />

        <div className={`flex items-center justify-between px-5 py-4 border-b ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-re-red flex items-center justify-center">
              <span className="text-white font-heading text-[11px] font-bold">RE</span>
            </div>
            <div>
              <p className={`font-heading text-[12px] tracking-[0.18em] leading-none ${isDark ? "text-white" : "text-dark-800"}`}>ROYAL ENFIELD</p>
              <p className={`text-[7px] tracking-[0.3em] mt-[1px] ${isDark ? "text-re-gold/60" : "text-re-gold-dark/70"}`}>SINCE 1901</p>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)}
            className={`w-8 h-8 flex items-center justify-center rounded-full text-lg transition-colors ${isDark ? "text-gray-400 hover:text-white hover:bg-white/[0.08]" : "text-gray-500 hover:text-dark-800 hover:bg-black/[0.05]"}`}
            aria-label="Close">
            ✕
          </button>
        </div>

        <div className="py-3 px-3">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.name} to={link.path} onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 ${active ? (isDark ? "bg-re-red/10 text-re-red" : "bg-re-red/[0.06] text-re-red") : isDark ? "text-gray-400 hover:text-white hover:bg-white/[0.04]" : "text-gray-500 hover:text-dark-800 hover:bg-black/[0.03]"}`}>
                {link.name}
                {active && <span className="ml-auto w-1.5 h-1.5 bg-re-red rounded-full" />}
              </Link>
            );
          })}

          {/* Cart link in mobile drawer */}
          <Link to="/cart" onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 ${location.pathname === "/cart" ? (isDark ? "bg-re-red/10 text-re-red" : "bg-re-red/[0.06] text-re-red") : isDark ? "text-gray-400 hover:text-white hover:bg-white/[0.04]" : "text-gray-500 hover:text-dark-800 hover:bg-black/[0.03]"}`}>
            Cart
            {totalItems > 0 && (
              <span className="ml-auto bg-re-red text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        <div className={`mx-5 border-t ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`} />

        <div className="p-5">
          <Link to="/contact" onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-[12px] font-semibold tracking-[0.12em] uppercase transition-all">
            <FaMotorcycle size={13} /> Book Test Ride
          </Link>
        </div>
      </div>
    </>
  );
}
