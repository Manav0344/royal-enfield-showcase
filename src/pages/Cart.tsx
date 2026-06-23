import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaMinus, FaPlus, FaArrowRight, FaShoppingBag, FaArrowLeft, FaBoxOpen } from "react-icons/fa";
import AOS from "aos";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { isDark } = useTheme();
  const { items, totalItems, totalPrice, removeItem, updateQty, clearCart } = useCart();

  useEffect(() => { AOS.refresh(); }, []);

  const formatPrice = (n: number) =>
    "₹" + n.toLocaleString("en-IN");

  const parsePrice = (p: string) =>
    parseInt(p.replace(/[^\d]/g, ""), 10) || 0;

  return (
    <div className={`min-h-screen pt-16 sm:pt-[68px] lg:pt-[72px] transition-colors duration-400 ${isDark ? "bg-dark-900" : "bg-light-100"}`}>

      {/* Header */}
      <section className={`py-10 lg:py-14 border-b transition-colors ${isDark ? "border-white/[0.04]" : "border-black/[0.04]"}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/accessories" className={`inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase mb-6 transition-colors ${isDark ? "text-gray-500 hover:text-white" : "text-gray-400 hover:text-dark-800"}`}>
            <FaArrowLeft className="text-[10px]" /> Continue Shopping
          </Link>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h1 data-aos="fade-up" className={`font-heading text-4xl sm:text-5xl tracking-wider ${isDark ? "text-white" : "text-dark-800"}`}>
                YOUR <span className="text-re-red">CART</span>
              </h1>
              <p data-aos="fade-up" data-aos-delay="50" className={`mt-1 text-sm ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                {totalItems === 0 ? "Your cart is empty" : `${totalItems} item${totalItems > 1 ? "s" : ""} in your cart`}
              </p>
            </div>
            {items.length > 0 && (
              <button
                onClick={clearCart}
                data-aos="fade-up"
                className={`text-xs font-medium tracking-wider uppercase px-4 py-2 rounded-lg transition-all ${isDark ? "text-gray-500 hover:text-re-red hover:bg-white/[0.04]" : "text-gray-400 hover:text-re-red hover:bg-black/[0.03]"}`}
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Cart Content */}
      {items.length === 0 ? (
        /* ── EMPTY STATE ── */
        <section className="py-20 lg:py-28">
          <div className="max-w-md mx-auto px-4 text-center" data-aos="fade-up">
            <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${isDark ? "bg-dark-800" : "bg-light-200"}`}>
              <FaBoxOpen className={`text-3xl ${isDark ? "text-gray-600" : "text-gray-400"}`} />
            </div>
            <h2 className={`font-heading text-2xl tracking-wider mb-3 ${isDark ? "text-white" : "text-dark-800"}`}>NOTHING HERE YET</h2>
            <p className={`text-sm mb-8 ${isDark ? "text-gray-500" : "text-gray-500"}`}>
              Looks like you haven't added any gear to your cart. Browse our collection and gear up for your next ride.
            </p>
            <Link to="/accessories" className="inline-flex items-center gap-2 px-8 py-3.5 bg-re-red hover:bg-re-red-dark text-white rounded-xl font-semibold text-sm tracking-wider transition-all">
              <FaShoppingBag size={13} /> Shop Accessories
            </Link>
          </div>
        </section>
      ) : (
        /* ── CART ITEMS + SUMMARY ── */
        <section className="py-8 lg:py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Items List */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, i) => {
                  const unitPrice = parsePrice(item.product.price);
                  const lineTotal = unitPrice * item.qty;
                  return (
                    <div
                      key={item.product.id}
                      data-aos="fade-up"
                      data-aos-delay={i * 60}
                      className={`flex gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl transition-colors ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}
                    >
                      {/* Image */}
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className={`font-semibold text-sm sm:text-base truncate ${isDark ? "text-white" : "text-dark-800"}`}>
                              {item.product.name}
                            </h3>
                            <p className={`text-[11px] mt-0.5 ${isDark ? "text-gray-500" : "text-gray-500"}`}>
                              {item.product.category}
                            </p>
                          </div>
                          {/* Remove */}
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all ${isDark ? "text-gray-600 hover:text-re-red hover:bg-white/[0.04]" : "text-gray-400 hover:text-re-red hover:bg-black/[0.03]"}`}
                            aria-label="Remove"
                          >
                            <FaTrash size={12} />
                          </button>
                        </div>

                        <p className={`text-xs mt-1 hidden sm:block ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                          {item.product.description}
                        </p>

                        {/* Bottom row: Qty + Price */}
                        <div className="flex items-center justify-between mt-3 sm:mt-4">
                          {/* Qty control */}
                          <div className={`flex items-center rounded-xl overflow-hidden ${isDark ? "border border-white/[0.06]" : "border border-black/[0.06]"}`}>
                            <button
                              onClick={() => updateQty(item.product.id, item.qty - 1)}
                              className={`w-8 h-8 flex items-center justify-center transition-colors ${isDark ? "hover:bg-white/[0.06] text-gray-400" : "hover:bg-black/[0.03] text-gray-500"}`}
                              aria-label="Decrease"
                            >
                              <FaMinus size={9} />
                            </button>
                            <span className={`w-10 text-center text-sm font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.product.id, item.qty + 1)}
                              className={`w-8 h-8 flex items-center justify-center transition-colors ${isDark ? "hover:bg-white/[0.06] text-gray-400" : "hover:bg-black/[0.03] text-gray-500"}`}
                              aria-label="Increase"
                            >
                              <FaPlus size={9} />
                            </button>
                          </div>

                          {/* Line total */}
                          <div className="text-right">
                            <p className="text-re-red font-bold text-base">{formatPrice(lineTotal)}</p>
                            {item.qty > 1 && (
                              <p className={`text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                                {item.product.price} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div
                  data-aos="fade-left"
                  className={`rounded-2xl p-6 sticky top-24 ${isDark ? "bg-dark-800 border border-white/[0.04]" : "bg-white border border-black/[0.04] shadow-sm"}`}
                >
                  <h3 className={`font-heading text-xl tracking-wider mb-5 ${isDark ? "text-white" : "text-dark-800"}`}>
                    ORDER SUMMARY
                  </h3>

                  {/* Item breakdown */}
                  <div className="space-y-3 mb-5">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex items-center justify-between gap-2">
                        <p className={`text-xs truncate flex-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                          {item.product.name} × {item.qty}
                        </p>
                        <p className={`text-xs font-semibold shrink-0 ${isDark ? "text-white" : "text-dark-800"}`}>
                          {formatPrice(parsePrice(item.product.price) * item.qty)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className={`border-t pt-4 space-y-3 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
                    <div className="flex justify-between">
                      <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>Subtotal</span>
                      <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>Shipping</span>
                      <span className={`text-xs font-medium ${totalPrice >= 999 ? "text-green-500" : isDark ? "text-white" : "text-dark-800"}`}>
                        {totalPrice >= 999 ? "FREE" : "₹99"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`text-xs ${isDark ? "text-gray-500" : "text-gray-500"}`}>GST (18%)</span>
                      <span className={`text-xs font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>{formatPrice(Math.round(totalPrice * 0.18))}</span>
                    </div>
                  </div>

                  <div className={`border-t mt-4 pt-4 ${isDark ? "border-white/[0.06]" : "border-black/[0.06]"}`}>
                    <div className="flex justify-between items-end">
                      <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-dark-800"}`}>Total</span>
                      <span className="text-re-red font-bold text-2xl font-heading tracking-wider">
                        {formatPrice(
                          totalPrice +
                          (totalPrice >= 999 ? 0 : 99) +
                          Math.round(totalPrice * 0.18)
                        )}
                      </span>
                    </div>
                    <p className={`text-[10px] text-right mt-1 ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                      Inclusive of all taxes
                    </p>
                  </div>

                  <button className="w-full mt-6 py-3.5 bg-re-red hover:bg-re-red-dark text-white rounded-xl text-sm font-semibold tracking-wider transition-all flex items-center justify-center gap-2">
                    Proceed to Checkout <FaArrowRight size={11} />
                  </button>

                  <div className={`mt-4 flex items-center justify-center gap-4 text-[10px] ${isDark ? "text-gray-600" : "text-gray-400"}`}>
                    <span>🔒 Secure Checkout</span>
                    <span>🚚 Fast Delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Continue Shopping Banner */}
      {items.length > 0 && (
        <section className={`py-12 border-t transition-colors ${isDark ? "bg-dark-800 border-white/[0.04]" : "bg-white border-black/[0.04]"}`}>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-aos="fade-up">
            <p className={`text-sm mb-4 ${isDark ? "text-gray-500" : "text-gray-500"}`}>Need anything else for your ride?</p>
            <Link to="/accessories" className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold tracking-wider transition-all border ${isDark ? "border-white/[0.1] text-white hover:bg-white/[0.04]" : "border-black/[0.1] text-dark-800 hover:bg-black/[0.03]"}`}>
              <FaShoppingBag size={13} /> Browse More Accessories
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
