import { createContext, useContext, useReducer, useState, useEffect } from "react";

// ── Cart Context ─────────────────────────────────────────────────────────────
const CartContext = createContext(null);
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const ex = state.find(i => i.id === action.product.id);
      if (ex) return state.map(i => i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...state, { ...action.product, qty: 1 }];
    }
    case "REMOVE": return state.filter(i => i.id !== action.id);
    case "INC": return state.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i);
    case "DEC": return state.map(i => i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i);
    case "CLEAR": return [];
    default: return state;
  }
}
function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  return <CartContext.Provider value={{ cart, dispatch, total, count }}>{children}</CartContext.Provider>;
}
const useCart = () => useContext(CartContext);

// ── Products ─────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1,  name: "Sony WH-1000XM5 Headphones",      price: 24999, category: "Electronics", emoji: "🎧", badge: "Bestseller", rating: 4.8, reviews: 2341, bg: "linear-gradient(135deg,#1a1a2e,#16213e)", desc: "Industry-leading noise cancellation" },
  { id: 2,  name: "Keychron Q1 Mechanical Keyboard",  price: 12999, category: "Electronics", emoji: "⌨️", badge: "New",        rating: 4.7, reviews: 891,  bg: "linear-gradient(135deg,#0f2027,#203a43)", desc: "Gasket-mounted, aluminum body" },
  { id: 3,  name: "Apple MagSafe Wireless Charger",   price: 3999,  category: "Electronics", emoji: "🔋", badge: null,         rating: 4.5, reviews: 1203, bg: "linear-gradient(135deg,#1a1a1a,#2d2d2d)", desc: "15W fast charging, auto-align" },
  { id: 4,  name: "Logitech MX Master 3S Mouse",      price: 8999,  category: "Electronics", emoji: "🖱️", badge: "Hot",        rating: 4.9, reviews: 3102, bg: "linear-gradient(135deg,#141e30,#243b55)", desc: "8000 DPI, silent clicks" },
  { id: 5,  name: "Samsung 27\" 4K Monitor",           price: 34999, category: "Electronics", emoji: "🖥️", badge: "Sale",       rating: 4.6, reviews: 742,  bg: "linear-gradient(135deg,#0d0d0d,#1a1a2e)", desc: "IPS panel, 144Hz, USB-C" },
  { id: 6,  name: "JBL Flip 6 Bluetooth Speaker",     price: 9999,  category: "Electronics", emoji: "🔊", badge: null,         rating: 4.7, reviews: 1567, bg: "linear-gradient(135deg,#11001c,#2c003e)", desc: "IP67 waterproof, 12hr battery" },
  { id: 7,  name: "Merino Wool Crew Sweater",          price: 3499,  category: "Apparel",     emoji: "🧥", badge: "Sale",       rating: 4.5, reviews: 432,  bg: "linear-gradient(135deg,#3d1a00,#6b3300)", desc: "100% ethically sourced wool" },
  { id: 8,  name: "Slim Fit Chino Pants",              price: 1999,  category: "Apparel",     emoji: "👖", badge: null,         rating: 4.3, reviews: 678,  bg: "linear-gradient(135deg,#1a2a1a,#2d4a2d)", desc: "Stretch fabric, tapered fit" },
  { id: 9,  name: "Classic White Oxford Shirt",        price: 2499,  category: "Apparel",     emoji: "👔", badge: "New",        rating: 4.6, reviews: 289,  bg: "linear-gradient(135deg,#1a1a2e,#2e2e4e)", desc: "Egyptian cotton, anti-wrinkle" },
  { id: 10, name: "Leather Chelsea Boots",             price: 7999,  category: "Apparel",     emoji: "👢", badge: "Bestseller", rating: 4.8, reviews: 1024, bg: "linear-gradient(135deg,#2a1500,#4a2700)", desc: "Full-grain leather, elastic side" },
  { id: 11, name: "Minimalist Analog Watch",           price: 5999,  category: "Apparel",     emoji: "⌚", badge: null,         rating: 4.7, reviews: 832,  bg: "linear-gradient(135deg,#0a0a0a,#1e1e1e)", desc: "Sapphire crystal, 50m water-resist" },
  { id: 12, name: "Ceramic Pour-Over Coffee Set",      price: 2299,  category: "Kitchen",     emoji: "☕", badge: null,         rating: 4.6, reviews: 543,  bg: "linear-gradient(135deg,#3b1f0a,#5a3010)", desc: "Hand-thrown ceramic, 600ml" },
  { id: 13, name: "Zwilling Chef's Knife 8\"",          price: 6499,  category: "Kitchen",     emoji: "🔪", badge: "Bestseller", rating: 4.9, reviews: 2109, bg: "linear-gradient(135deg,#1a1a1a,#333333)", desc: "German steel, full tang" },
  { id: 14, name: "Bamboo Cutting Board Set",          price: 1499,  category: "Kitchen",     emoji: "🪨", badge: null,         rating: 4.4, reviews: 891,  bg: "linear-gradient(135deg,#1a3a1a,#2d5a2d)", desc: "3-piece, antimicrobial surface" },
  { id: 15, name: "Stainless Steel Water Bottle",      price: 1999,  category: "Kitchen",     emoji: "🍶", badge: "Sale",       rating: 4.7, reviews: 1432, bg: "linear-gradient(135deg,#0a1628,#142040)", desc: "1L, 24hr cold / 12hr hot" },
  { id: 16, name: "Cast Iron Skillet 10\"",             price: 3999,  category: "Kitchen",     emoji: "🍳", badge: "Hot",        rating: 4.8, reviews: 1876, bg: "linear-gradient(135deg,#1a0a00,#2e1500)", desc: "Pre-seasoned, oven-safe 500C" },
  { id: 17, name: "Scented Soy Candle - Cedar",        price: 899,   category: "Home",        emoji: "🕯️", badge: "Sale",       rating: 4.5, reviews: 654,  bg: "linear-gradient(135deg,#2a1a0a,#3d2810)", desc: "60hr burn time, hand-poured" },
  { id: 18, name: "Linen Throw Blanket",               price: 2999,  category: "Home",        emoji: "🛋️", badge: null,         rating: 4.6, reviews: 342,  bg: "linear-gradient(135deg,#1e1a14,#2e2820)", desc: "100% stonewashed linen" },
  { id: 19, name: "Monstera Deliciosa Plant",          price: 1299,  category: "Home",        emoji: "🌿", badge: "New",        rating: 4.4, reviews: 211,  bg: "linear-gradient(135deg,#0a1f0a,#142814)", desc: "Live plant, 30cm, with pot" },
  { id: 20, name: "Geometric Wall Clock",              price: 1799,  category: "Home",        emoji: "🕐", badge: null,         rating: 4.3, reviews: 178,  bg: "linear-gradient(135deg,#1a1a1a,#2e2e2e)", desc: "Silent quartz, 35cm diameter" },
  { id: 21, name: "Aromatherapy Diffuser",             price: 2499,  category: "Home",        emoji: "💨", badge: "Bestseller", rating: 4.7, reviews: 943,  bg: "linear-gradient(135deg,#1a1a3e,#2a2a5a)", desc: "500ml, 7-color LED, auto-off" },
  { id: 22, name: "Leuchtturm A5 Notebook",            price: 1199,  category: "Stationery",  emoji: "📓", badge: null,         rating: 4.8, reviews: 2341, bg: "linear-gradient(135deg,#1a0a2e,#2d1a4e)", desc: "249 numbered pages, dotted" },
  { id: 23, name: "Lamy Safari Fountain Pen",          price: 2999,  category: "Stationery",  emoji: "🖊️", badge: "New",        rating: 4.7, reviews: 543,  bg: "linear-gradient(135deg,#0a1a2e,#142a4e)", desc: "ABS body, stainless steel nib" },
  { id: 24, name: "Desk Organizer - Walnut",           price: 3499,  category: "Stationery",  emoji: "🗂️", badge: null,         rating: 4.6, reviews: 289,  bg: "linear-gradient(135deg,#2a1500,#4a2700)", desc: "Solid walnut, 5 compartments" },
  { id: 25, name: "Washi Tape Collection (12pk)",      price: 699,   category: "Stationery",  emoji: "🎨", badge: "Sale",       rating: 4.5, reviews: 1023, bg: "linear-gradient(135deg,#1a0a1a,#2e1a2e)", desc: "Japanese rice paper, 15mm" },
  { id: 26, name: "Vitamin C Serum 30ml",              price: 1999,  category: "Beauty",      emoji: "✨", badge: "Bestseller", rating: 4.7, reviews: 3421, bg: "linear-gradient(135deg,#2a1a00,#4e3300)", desc: "20% L-ascorbic acid, niacinamide" },
  { id: 27, name: "Gua Sha Facial Tool - Rose",        price: 1499,  category: "Beauty",      emoji: "💎", badge: null,         rating: 4.6, reviews: 876,  bg: "linear-gradient(135deg,#2e0a1a,#4e1a2e)", desc: "Natural rose quartz stone" },
  { id: 28, name: "Bamboo Toothbrush Set (4pk)",       price: 599,   category: "Beauty",      emoji: "🪥", badge: "Sale",       rating: 4.4, reviews: 654,  bg: "linear-gradient(135deg,#0a1f0a,#142814)", desc: "Biodegradable, soft bristle" },
  { id: 29, name: "Reef-Safe Sunscreen SPF 50",        price: 899,   category: "Beauty",      emoji: "☀️", badge: "New",        rating: 4.5, reviews: 432,  bg: "linear-gradient(135deg,#2a1a00,#4a3000)", desc: "Mineral, zero white cast" },
  { id: 30, name: "Cork Yoga Mat + Strap",             price: 3999,  category: "Sports",      emoji: "🧘", badge: "Hot",        rating: 4.8, reviews: 1234, bg: "linear-gradient(135deg,#1a2e1a,#2e4e2e)", desc: "6mm, non-slip, eco-friendly" },
  { id: 31, name: "Resistance Band Set (5 levels)",    price: 1299,  category: "Sports",      emoji: "💪", badge: null,         rating: 4.6, reviews: 2109, bg: "linear-gradient(135deg,#1a0a0a,#2e1010)", desc: "Natural latex, door anchor incl." },
  { id: 32, name: "Stainless Shaker Bottle 700ml",     price: 1499,  category: "Sports",      emoji: "🥤", badge: "Sale",       rating: 4.5, reviews: 876,  bg: "linear-gradient(135deg,#001a2e,#002e4e)", desc: "BPA-free, leak-proof flip lid" },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];

// ── Stars ─────────────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span style={{ color: "#f5a623", fontSize: 11 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }) {
  const { count } = useCart();
  return (
    <nav style={{
      background: "rgba(8,8,12,0.97)", backdropFilter: "blur(12px)",
      padding: "0 32px", height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 200,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
    }}>
      <div onClick={() => setPage("shop")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: "linear-gradient(135deg,#a78bfa,#7c3aed)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
        }}>◆</div>
        <span style={{ color: "#fff", fontSize: 17, fontWeight: 900, letterSpacing: "-0.5px", fontFamily: "'Syne', sans-serif" }}>
          NOVA<span style={{ color: "#a78bfa" }}>MART</span>
        </span>
      </div>

      <div style={{ display: "flex", gap: 28 }}>
        {CATEGORIES.slice(0, 5).map(cat => (
          <span key={cat} onClick={() => setPage("shop")} style={{ color: "#9ca3af", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>{cat}</span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        {page !== "shop" && (
          <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", color: "#9ca3af", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13 }}>← Shop</button>
        )}
        <button onClick={() => setPage("cart")} style={{
          background: count > 0 ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.08)",
          border: "none", borderRadius: 24, padding: "9px 20px",
          cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700, color: "#fff",
          display: "flex", alignItems: "center", gap: 8, transition: "all 0.2s",
        }}>
          Cart {count > 0 && <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 10, padding: "1px 7px", fontSize: 11, fontWeight: 800 }}>{count}</span>}
        </button>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function HeroBanner({ setCategory }) {
  const [active, setActive] = useState(0);
  const slides = [
    { tag: "New Arrivals", title: "Audio That\nTransports You", sub: "Premium headphones from Rs.1,999", cat: "Electronics", bg: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)", accent: "#a78bfa", emoji: "🎧" },
    { tag: "Limited Stock", title: "Kitchen\nMastery",          sub: "Chef-grade tools for home cooks",   cat: "Kitchen",     bg: "linear-gradient(135deg,#1a0a00,#3d1f00,#5a3010)", accent: "#f5a623", emoji: "🔪" },
    { tag: "Trending Now", title: "Dress With\nIntent",         sub: "Wardrobe essentials reimagined",     cat: "Apparel",     bg: "linear-gradient(135deg,#0a1628,#1a2d4e,#0a1628)", accent: "#60a5fa", emoji: "👔" },
  ];
  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, []);
  const s = slides[active];

  return (
    <div style={{
      background: s.bg, borderRadius: 20, margin: "24px 24px 0",
      padding: "52px 56px", display: "flex", alignItems: "center",
      justifyContent: "space-between", overflow: "hidden", position: "relative",
      minHeight: 270, transition: "background 0.8s ease",
    }}>
      <div style={{ position: "absolute", right: -60, top: -60, width: 320, height: 320, borderRadius: "50%", background: `${s.accent}18` }} />
      <div style={{ position: "absolute", right: 40, top: 40, width: 160, height: 160, borderRadius: "50%", background: `${s.accent}12` }} />

      <div style={{ zIndex: 1 }}>
        <span style={{ display: "inline-block", background: `${s.accent}22`, color: s.accent, fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", borderRadius: 20, padding: "4px 14px", marginBottom: 16, border: `1px solid ${s.accent}44` }}>
          {s.tag}
        </span>
        <h1 style={{ margin: "0 0 12px", color: "#fff", fontSize: 42, fontWeight: 900, lineHeight: 1.1, letterSpacing: "-1.5px", whiteSpace: "pre-line", fontFamily: "'Syne', sans-serif" }}>
          {s.title}
        </h1>
        <p style={{ color: "#9ca3af", margin: "0 0 24px", fontSize: 15 }}>{s.sub}</p>
        <button onClick={() => setCategory(s.cat)} style={{ background: s.accent, color: "#fff", border: "none", borderRadius: 10, padding: "12px 28px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14 }}>
          Shop {s.cat} →
        </button>
      </div>

      <div style={{ fontSize: 140, opacity: 0.18, userSelect: "none", position: "absolute", right: 80, top: "50%", transform: "translateY(-50%)" }}>
        {s.emoji}
      </div>

      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 6 }}>
        {slides.map((_, i) => (
          <div key={i} onClick={() => setActive(i)} style={{ width: i === active ? 24 : 6, height: 6, borderRadius: 3, background: i === active ? s.accent : "rgba(255,255,255,0.3)", cursor: "pointer", transition: "all 0.3s" }} />
        ))}
      </div>
    </div>
  );
}

// ── Product Card ──────────────────────────────────────────────────────────────
function ProductCard({ product }) {
  const { dispatch, cart } = useCart();
  const inCart = cart.find(i => i.id === product.id);
  const [added, setAdded] = useState(false);
  const [wish, setWish] = useState(false);

  function handleAdd(e) {
    e.stopPropagation();
    dispatch({ type: "ADD", product });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  const badgeColors = { "Bestseller": "#7c3aed", "New": "#059669", "Sale": "#dc2626", "Hot": "#ea580c" };

  return (
    <div style={{
      background: "#111118", borderRadius: 16, overflow: "hidden",
      display: "flex", flexDirection: "column",
      border: "1px solid rgba(255,255,255,0.07)",
      transition: "transform 0.25s, border-color 0.25s, box-shadow 0.25s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "rgba(167,139,250,0.35)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(124,58,237,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ height: 200, background: product.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, position: "relative" }}>
        <span style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }}>{product.emoji}</span>
        {product.badge && (
          <span style={{ position: "absolute", top: 12, left: 12, background: badgeColors[product.badge] || "#374151", color: "#fff", fontSize: 9, fontWeight: 800, borderRadius: 4, padding: "3px 9px", letterSpacing: "1px", textTransform: "uppercase" }}>
            {product.badge}
          </span>
        )}
        <button onClick={e => { e.stopPropagation(); setWish(w => !w); }} style={{
          position: "absolute", top: 10, right: 10, background: "rgba(0,0,0,0.45)", border: "none", borderRadius: "50%",
          width: 32, height: 32, cursor: "pointer", fontSize: 15,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: wish ? "#ef4444" : "#9ca3af",
        }}>{wish ? "♥" : "♡"}</button>
      </div>

      <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 10, color: "#6b7280", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 700 }}>{product.category}</span>
        <p style={{ margin: "5px 0 4px", fontWeight: 700, fontSize: 14, lineHeight: 1.35, color: "#f9fafb" }}>{product.name}</p>
        <p style={{ margin: "0 0 8px", fontSize: 12, color: "#6b7280", lineHeight: 1.4 }}>{product.desc}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <Stars rating={product.rating} />
          <span style={{ fontSize: 11, color: "#6b7280" }}>{product.rating} ({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 19, fontWeight: 800, color: "#fff", fontFamily: "'Syne', sans-serif" }}>
            Rs.{product.price.toLocaleString()}
          </span>
          <button onClick={handleAdd} style={{
            background: added ? "#059669" : inCart ? "rgba(124,58,237,0.2)" : "linear-gradient(135deg,#7c3aed,#a78bfa)",
            color: added ? "#fff" : inCart ? "#a78bfa" : "#fff",
            border: inCart && !added ? "1px solid rgba(167,139,250,0.4)" : "none",
            borderRadius: 8, padding: "8px 16px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, transition: "all 0.25s",
          }}>
            {added ? "✓ Added!" : inCart ? "+ More" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shop Page ─────────────────────────────────────────────────────────────────
function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  let filtered = PRODUCTS.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  if (sort === "low") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ background: "#08080c", minHeight: "100vh" }}>
      <HeroBanner setCategory={setActiveCategory} />

      {/* Stats bar */}
      <div style={{ display: "flex", margin: "20px 24px 0", background: "#111118", borderRadius: 12, border: "1px solid rgba(255,255,255,0.07)", overflow: "hidden" }}>
        {[["32+", "Products"], ["8", "Categories"], ["Free Shipping", "above Rs.2,000"], ["Easy", "Returns"]].map(([v, l], i) => (
          <div key={i} style={{ flex: 1, padding: "14px 20px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
            <div style={{ color: "#a78bfa", fontWeight: 900, fontSize: 18, fontFamily: "'Syne', sans-serif" }}>{v}</div>
            <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ padding: "20px 24px 0" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", flex: 1 }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: "7px 18px", borderRadius: 24, border: "1px solid",
                borderColor: activeCategory === cat ? "#7c3aed" : "rgba(255,255,255,0.1)",
                background: activeCategory === cat ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.04)",
                color: activeCategory === cat ? "#fff" : "#9ca3af",
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12,
                transition: "all 0.18s",
              }}>{cat}</button>
            ))}
          </div>
          <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{
            padding: "8px 16px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.05)", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: "#f9fafb", outline: "none", width: 180,
          }} />
          <select value={sort} onChange={e => setSort(e.target.value)} style={{
            padding: "8px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)",
            background: "#111118", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: "#9ca3af", outline: "none", cursor: "pointer",
          }}>
            <option value="default">Sort: Default</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <p style={{ color: "#4b5563", fontSize: 12, margin: "12px 0 0" }}>{filtered.length} products</p>
      </div>

      {/* Grid */}
      <div style={{ padding: "16px 24px 48px" }}>
        {filtered.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0", color: "#4b5563" }}>
            <div style={{ fontSize: 56 }}>🔍</div>
            <p style={{ marginTop: 12 }}>No products found for "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Cart Page ─────────────────────────────────────────────────────────────────
function CartPage({ setPage }) {
  const { cart, dispatch, total } = useCart();
  const shipping = total >= 2000 ? 0 : 149;
  const grand = total + shipping;

  if (cart.length === 0) return (
    <div style={{ background: "#08080c", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ fontSize: 80, marginBottom: 16 }}>🛒</div>
      <h2 style={{ color: "#fff", fontWeight: 800, marginBottom: 8, fontFamily: "'Syne', sans-serif" }}>Your cart is empty</h2>
      <p style={{ color: "#6b7280", marginBottom: 28 }}>Looks like you haven't added anything yet.</p>
      <button onClick={() => setPage("shop")} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 10, padding: "13px 32px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>
        Start Shopping
      </button>
    </div>
  );

  return (
    <div style={{ background: "#08080c", minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h2 style={{ color: "#fff", fontWeight: 900, fontSize: 30, letterSpacing: "-1px", marginBottom: 24, fontFamily: "'Syne', sans-serif" }}>
          Shopping Cart <span style={{ color: "#6b7280", fontSize: 18, fontWeight: 500 }}>({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          {cart.map(item => (
            <div key={item.id} style={{ background: "#111118", borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ width: 68, height: 68, borderRadius: 12, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 14, color: "#f9fafb", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                <p style={{ margin: "3px 0 0", color: "#6b7280", fontSize: 12 }}>Rs.{item.price.toLocaleString()} x {item.qty}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {["-","","+"]. map((ch, idx) => idx === 1 ? (
                  <span key="mid" style={{ width: 24, textAlign: "center", fontWeight: 700, color: "#fff" }}>{item.qty}</span>
                ) : (
                  <button key={ch} onClick={() => dispatch({ type: idx === 0 ? "DEC" : "INC", id: item.id })} style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 16 }}>{ch}</button>
                ))}
              </div>
              <span style={{ fontWeight: 800, color: "#a78bfa", fontSize: 16, minWidth: 80, textAlign: "right" }}>Rs.{(item.price * item.qty).toLocaleString()}</span>
              <button onClick={() => dispatch({ type: "REMOVE", id: item.id })} style={{ background: "none", border: "none", color: "#4b5563", cursor: "pointer", fontSize: 18 }}>✕</button>
            </div>
          ))}
        </div>

        <div style={{ background: "#111118", borderRadius: 16, padding: "24px", border: "1px solid rgba(167,139,250,0.2)" }}>
          <h3 style={{ color: "#fff", margin: "0 0 20px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Order Summary</h3>
          {[["Subtotal", `Rs.${total.toLocaleString()}`], ["Shipping", shipping === 0 ? "Free!" : `Rs.${shipping}`]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 14 }}>
              <span style={{ color: "#6b7280" }}>{l}</span>
              <span style={{ color: l === "Shipping" && shipping === 0 ? "#10b981" : "#d1d5db", fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "16px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Total</span>
            <span style={{ color: "#a78bfa", fontWeight: 900, fontSize: 22, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</span>
          </div>
          {total < 2000 && (
            <p style={{ color: "#f5a623", fontSize: 12, margin: "0 0 16px", textAlign: "center" }}>
              Add Rs.{(2000 - total).toLocaleString()} more for free shipping!
            </p>
          )}
          <button onClick={() => setPage("checkout")} style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "15px", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
            Checkout · Rs.{grand.toLocaleString()} →
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Checkout Page ─────────────────────────────────────────────────────────────
function CheckoutPage({ setPage }) {
  const { cart, dispatch, total } = useCart();
  const [step, setStep] = useState(1);
  const [payMethod, setPayMethod] = useState("card");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pin: "", card: "", expiry: "", cvv: "", upi: "" });
  const shipping = total >= 2000 ? 0 : 149;
  const grand = total + shipping;

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }
  function placeOrder() { setStep(3); dispatch({ type: "CLEAR" }); }

  const inp = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.05)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#f9fafb", outline: "none", boxSizing: "border-box" };
  const lbl = { fontSize: 11, fontWeight: 700, color: "#6b7280", marginBottom: 6, display: "block", textTransform: "uppercase", letterSpacing: "0.8px" };

  if (step === 3) return (
    <div style={{ background: "#08080c", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
        <h2 style={{ color: "#fff", fontWeight: 900, fontSize: 32, fontFamily: "'Syne', sans-serif", margin: "0 0 10px" }}>Order Confirmed!</h2>
        <p style={{ color: "#9ca3af", lineHeight: 1.7, marginBottom: 28 }}>
          Thanks <strong style={{ color: "#a78bfa" }}>{form.name || "there"}</strong>! We'll send updates to <strong style={{ color: "#a78bfa" }}>{form.email || "your email"}</strong>.
        </p>
        <div style={{ background: "#111118", borderRadius: 14, padding: "18px 24px", marginBottom: 28, border: "1px solid rgba(167,139,250,0.2)", display: "flex", justifyContent: "space-between" }}>
          <div>
            <p style={{ margin: 0, color: "#6b7280", fontSize: 12 }}>Order ID</p>
            <p style={{ margin: "4px 0 0", color: "#fff", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>#NVM{Math.floor(100000 + Math.random() * 900000)}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ margin: 0, color: "#6b7280", fontSize: 12 }}>Amount Paid</p>
            <p style={{ margin: "4px 0 0", color: "#a78bfa", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</p>
          </div>
        </div>
        <button onClick={() => setPage("shop")} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "13px 32px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>
          Continue Shopping
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ background: "#08080c", minHeight: "100vh", padding: "32px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>
        <div>
          {/* Steps indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 28 }}>
            {["Delivery", "Payment"].map((label, idx) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", fontWeight: 800, fontSize: 13, background: step > idx + 1 ? "#10b981" : step === idx + 1 ? "linear-gradient(135deg,#7c3aed,#a78bfa)" : "rgba(255,255,255,0.08)", color: step >= idx + 1 ? "#fff" : "#4b5563", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {step > idx + 1 ? "✓" : idx + 1}
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: step === idx + 1 ? "#fff" : "#4b5563" }}>{label}</span>
                {idx === 0 && <div style={{ width: 40, height: 2, background: step > 1 ? "#7c3aed" : "rgba(255,255,255,0.1)", margin: "0 4px" }} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h3 style={{ color: "#fff", margin: "0 0 4px", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Delivery Details</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label style={lbl}>Full Name</label><input style={inp} name="name" value={form.name} onChange={handleChange} placeholder="Arjun Kumar" /></div>
                <div><label style={lbl}>Email</label><input style={inp} name="email" value={form.email} onChange={handleChange} placeholder="arjun@email.com" /></div>
              </div>
              <div><label style={lbl}>Phone</label><input style={inp} name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" /></div>
              <div><label style={lbl}>Address</label><input style={inp} name="address" value={form.address} onChange={handleChange} placeholder="Flat / House No, Street" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label style={lbl}>City</label><input style={inp} name="city" value={form.city} onChange={handleChange} placeholder="Chennai" /></div>
                <div><label style={lbl}>PIN Code</label><input style={inp} name="pin" value={form.pin} onChange={handleChange} placeholder="600001" /></div>
              </div>
              <button onClick={() => setStep(2)} style={{ background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 15, marginTop: 6 }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h3 style={{ color: "#fff", margin: "0 0 4px", fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Payment Details</h3>
              <div style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 10, padding: "10px 16px", fontSize: 12, color: "#f5a623", fontWeight: 600 }}>
                Demo store — no real payment processed
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["card","Card"],["upi","UPI"],["netbanking","Net Banking"],["cod","Cash on Delivery"]].map(([val, label]) => (
                  <button key={val} onClick={() => setPayMethod(val)} style={{ padding: "8px 16px", borderRadius: 24, border: "1px solid", borderColor: payMethod === val ? "#7c3aed" : "rgba(255,255,255,0.1)", background: payMethod === val ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.04)", color: payMethod === val ? "#a78bfa" : "#6b7280", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>
                    {label}
                  </button>
                ))}
              </div>
              {payMethod === "card" && <>
                <div><label style={lbl}>Card Number</label><input style={inp} name="card" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" maxLength={19} /></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div><label style={lbl}>Expiry</label><input style={inp} name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" maxLength={5} /></div>
                  <div><label style={lbl}>CVV</label><input style={inp} name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={3} /></div>
                </div>
              </>}
              {payMethod === "upi" && <div><label style={lbl}>UPI ID</label><input style={inp} name="upi" value={form.upi} onChange={handleChange} placeholder="arjun@upi" /></div>}
              {(payMethod === "netbanking" || payMethod === "cod") && (
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "16px", border: "1px solid rgba(255,255,255,0.07)", color: "#9ca3af", fontSize: 13 }}>
                  {payMethod === "netbanking" ? "You will be redirected to your bank portal." : `Pay Rs.${grand.toLocaleString()} in cash on delivery.`}
                </div>
              )}
              <button onClick={placeOrder} style={{ background: "linear-gradient(135deg,#059669,#10b981)", color: "#fff", border: "none", borderRadius: 12, padding: "14px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 800, fontSize: 15, marginTop: 6 }}>
                Place Order · Rs.{grand.toLocaleString()}
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        <div style={{ background: "#111118", borderRadius: 16, padding: "20px", border: "1px solid rgba(255,255,255,0.07)", position: "sticky", top: 80 }}>
          <h3 style={{ color: "#fff", margin: "0 0 16px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 280, overflowY: "auto", marginBottom: 16 }}>
            {cart.map(item => (
              <div key={item.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, color: "#d1d5db", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#6b7280" }}>x{item.qty}</p>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#a78bfa" }}>Rs.{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "12px 0" }} />
          {[["Subtotal", `Rs.${total.toLocaleString()}`], ["Shipping", shipping === 0 ? "Free" : `Rs.${shipping}`]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: "#6b7280" }}>{l}</span>
              <span style={{ color: l === "Shipping" && shipping === 0 ? "#10b981" : "#d1d5db", fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "12px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Total</span>
            <span style={{ color: "#a78bfa", fontWeight: 900, fontSize: 20, fontFamily: "'Syne', sans-serif" }}>Rs.{grand.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("shop");
  return (
    <CartProvider>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; }
        button:hover { opacity: 0.88; }
        input::placeholder { color: #4b5563; }
        select option { background: #111118; color: #f9fafb; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #374151; border-radius: 2px; }
      `}</style>
      <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#08080c", minHeight: "100vh", color: "#f9fafb" }}>
        <Navbar page={page} setPage={setPage} />
        {page === "shop" && <ShopPage />}
        {page === "cart" && <CartPage setPage={setPage} />}
        {page === "checkout" && <CheckoutPage setPage={setPage} />}
      </div>
    </CartProvider>
  );
}