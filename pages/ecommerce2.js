import { useState, useEffect, useCallback } from "react";

// ── Fonts ──────────────────────────────────────────────────────────────────
const FONT_LINK = document.createElement("link");
FONT_LINK.rel = "stylesheet";
FONT_LINK.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap";
document.head.appendChild(FONT_LINK);

// ── Mock Data ──────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "Obsidian Wireless Headphones", price: 129.99, category: "Audio", rating: 4.8, reviews: 342, image: "🎧", badge: "Bestseller", desc: "40hr playtime, ANC, premium leather cushions. Studio-grade audio for the discerning ear." },
  { id: 2, name: "Crystal Desk Lamp", price: 89.00, category: "Lighting", rating: 4.6, reviews: 128, image: "💡", badge: "New", desc: "Adjustable 3-tone warm-to-cool LED. Minimalist glass-and-brass construction." },
  { id: 3, name: "Marble Mechanical Keyboard", price: 219.00, category: "Peripherals", rating: 4.9, reviews: 567, image: "⌨️", badge: "Hot", desc: "TKL layout, POM switches, aluminium frame. Tactile satisfaction in every keystroke." },
  { id: 4, name: "Ember Ceramic Mug", price: 34.99, category: "Lifestyle", rating: 4.7, reviews: 890, image: "☕", badge: null, desc: "Temperature-controlled smart mug. Your coffee, always exactly right." },
  { id: 5, name: "Slate Monitor Stand", price: 74.00, category: "Peripherals", rating: 4.5, reviews: 203, image: "🖥️", badge: null, desc: "Solid walnut + anodized aluminium. Cable management built in." },
  { id: 6, name: "Ivory Notebook Set", price: 28.50, category: "Stationery", rating: 4.8, reviews: 445, image: "📓", badge: "New", desc: "Fountain pen-friendly 90gsm ivory paper. Set of 3 with lay-flat binding." },
  { id: 7, name: "Onyx Wireless Charger", price: 59.99, category: "Accessories", rating: 4.4, reviews: 312, image: "🔋", badge: null, desc: "15W Qi2 fast charging. Matte tempered glass surface, no-slip base." },
  { id: 8, name: "Copper Pour-Over Set", price: 95.00, category: "Lifestyle", rating: 4.9, reviews: 178, image: "🫖", badge: "Bestseller", desc: "Hand-hammered copper kettle + carafe. The ritual, elevated." },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];

// ── CSS ────────────────────────────────────────────────────────────────────
const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #0a0a0a; }

  .app {
    font-family: 'DM Sans', sans-serif;
    background: #0d0d0d;
    min-height: 100vh;
    color: #e8e4dc;
  }

  /* NAV */
  .nav {
    background: #0d0d0d;
    border-bottom: 1px solid #1e1e1e;
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo {
    font-family: 'DM Serif Display', serif;
    font-size: 1.4rem;
    letter-spacing: 0.02em;
    color: #e8e4dc;
    cursor: pointer;
  }
  .nav-logo span { color: #c9a96e; }
  .nav-links { display: flex; gap: 0.25rem; }
  .nav-btn {
    background: none;
    border: none;
    color: #888;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    border-radius: 6px;
    transition: color 0.15s, background 0.15s;
  }
  .nav-btn:hover { color: #e8e4dc; background: #1a1a1a; }
  .nav-btn.active { color: #c9a96e; }
  .nav-right { display: flex; align-items: center; gap: 0.75rem; }
  .cart-pill {
    display: flex; align-items: center; gap: 0.4rem;
    background: #1a1a1a;
    border: 1px solid #2a2a2a;
    border-radius: 20px;
    padding: 0.35rem 0.8rem;
    cursor: pointer;
    font-size: 0.8rem;
    font-weight: 500;
    color: #e8e4dc;
    transition: border-color 0.15s, background 0.15s;
  }
  .cart-pill:hover { border-color: #c9a96e; background: #1f1a10; }
  .cart-count {
    background: #c9a96e;
    color: #0d0d0d;
    font-size: 0.65rem;
    font-weight: 700;
    width: 18px; height: 18px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .user-avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: #1e1e1e;
    border: 1px solid #2e2e2e;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    font-size: 0.75rem;
    color: #888;
    transition: border-color 0.15s;
  }
  .user-avatar:hover { border-color: #c9a96e; color: #c9a96e; }

  /* HERO */
  .hero {
    padding: 5rem 2rem 4rem;
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  .hero-eyebrow {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #c9a96e;
    margin-bottom: 1.25rem;
  }
  .hero-title {
    font-family: 'DM Serif Display', serif;
    font-size: 3.5rem;
    line-height: 1.1;
    color: #e8e4dc;
    margin-bottom: 1.25rem;
  }
  .hero-title em { font-style: italic; color: #c9a96e; }
  .hero-sub {
    font-size: 1rem;
    color: #666;
    line-height: 1.7;
    margin-bottom: 2rem;
    font-weight: 300;
  }
  .hero-cta {
    display: flex; gap: 0.75rem;
  }
  .btn-primary {
    background: #c9a96e;
    color: #0d0d0d;
    border: none;
    padding: 0.75rem 1.75rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
  }
  .btn-primary:hover { background: #ddb97e; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .btn-outline {
    background: none;
    color: #888;
    border: 1px solid #2a2a2a;
    padding: 0.75rem 1.75rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    border-radius: 8px;
    cursor: pointer;
    transition: color 0.15s, border-color 0.15s;
  }
  .btn-outline:hover { color: #e8e4dc; border-color: #444; }
  .hero-visual {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  .hero-card {
    background: #141414;
    border: 1px solid #1e1e1e;
    border-radius: 12px;
    padding: 1.25rem;
    display: flex; flex-direction: column; align-items: flex-start;
  }
  .hero-card:first-child { margin-top: 2rem; }
  .hero-card-icon { font-size: 2rem; margin-bottom: 0.75rem; }
  .hero-card-name { font-size: 0.8rem; font-weight: 500; color: #e8e4dc; margin-bottom: 0.25rem; }
  .hero-card-price { font-size: 0.75rem; color: #c9a96e; font-weight: 600; }

  /* SHOP */
  .shop { max-width: 1200px; margin: 0 auto; padding: 2rem; }
  .shop-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 1.5rem;
  }
  .shop-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.5rem;
    color: #e8e4dc;
  }
  .filter-bar { display: flex; gap: 0.4rem; flex-wrap: wrap; }
  .filter-btn {
    background: none;
    border: 1px solid #1e1e1e;
    color: #666;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    padding: 0.35rem 0.9rem;
    border-radius: 20px;
    cursor: pointer;
    transition: all 0.15s;
  }
  .filter-btn:hover { border-color: #444; color: #aaa; }
  .filter-btn.active { background: #c9a96e; border-color: #c9a96e; color: #0d0d0d; }

  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1.25rem;
  }

  .product-card {
    background: #111;
    border: 1px solid #1a1a1a;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.2s, transform 0.2s;
    position: relative;
  }
  .product-card:hover { border-color: #2a2a2a; transform: translateY(-3px); }
  .product-thumb {
    background: #161616;
    height: 180px;
    display: flex; align-items: center; justify-content: center;
    font-size: 4rem;
    border-bottom: 1px solid #1a1a1a;
    position: relative;
  }
  .badge {
    position: absolute;
    top: 0.75rem; left: 0.75rem;
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 0.25rem 0.6rem;
    border-radius: 4px;
    background: #c9a96e;
    color: #0d0d0d;
  }
  .product-body { padding: 1.1rem; }
  .product-cat { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #555; margin-bottom: 0.35rem; }
  .product-name { font-size: 0.9rem; font-weight: 500; color: #d8d4cc; margin-bottom: 0.5rem; line-height: 1.4; }
  .product-rating { display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.75rem; }
  .stars { color: #c9a96e; font-size: 0.65rem; letter-spacing: 1px; }
  .rating-val { font-size: 0.7rem; color: #666; }
  .product-footer { display: flex; align-items: center; justify-content: space-between; }
  .product-price { font-size: 1rem; font-weight: 600; color: #e8e4dc; }
  .add-btn {
    background: #1a1a1a;
    border: 1px solid #2a2a2a;
    color: #c9a96e;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.4rem 0.9rem;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.15s;
  }
  .add-btn:hover { background: #c9a96e; color: #0d0d0d; border-color: #c9a96e; }

  /* DETAIL */
  .detail { max-width: 900px; margin: 0 auto; padding: 2.5rem 2rem; }
  .back-btn {
    display: flex; align-items: center; gap: 0.4rem;
    background: none; border: none;
    color: #666; font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem; cursor: pointer;
    margin-bottom: 2.5rem;
    transition: color 0.15s;
  }
  .back-btn:hover { color: #e8e4dc; }
  .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
  .detail-visual {
    background: #111;
    border: 1px solid #1e1e1e;
    border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    height: 320px;
    font-size: 7rem;
  }
  .detail-eyebrow { font-size: 0.65rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: #555; margin-bottom: 0.5rem; }
  .detail-name { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: #e8e4dc; line-height: 1.2; margin-bottom: 0.75rem; }
  .detail-rating { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem; }
  .detail-desc { font-size: 0.9rem; color: #666; line-height: 1.8; margin-bottom: 1.5rem; font-weight: 300; }
  .detail-price-row { display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 1.5rem; }
  .detail-price { font-size: 1.8rem; font-weight: 600; color: #e8e4dc; }
  .detail-price-label { font-size: 0.75rem; color: #555; }
  .qty-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; }
  .qty-label { font-size: 0.75rem; color: #555; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; }
  .qty-ctrl { display: flex; align-items: center; gap: 0; background: #141414; border: 1px solid #222; border-radius: 8px; overflow: hidden; }
  .qty-btn { background: none; border: none; color: #888; width: 32px; height: 32px; cursor: pointer; font-size: 1rem; transition: color 0.15s; }
  .qty-btn:hover { color: #e8e4dc; }
  .qty-val { font-size: 0.85rem; font-weight: 600; color: #e8e4dc; min-width: 28px; text-align: center; }

  /* CART */
  .cart { max-width: 800px; margin: 0 auto; padding: 2.5rem 2rem; }
  .cart-title { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: #e8e4dc; margin-bottom: 2rem; }
  .cart-empty { text-align: center; padding: 4rem 2rem; color: #444; }
  .cart-empty-icon { font-size: 3rem; margin-bottom: 1rem; }
  .cart-item {
    display: flex; align-items: center; gap: 1.25rem;
    padding: 1.1rem 0;
    border-bottom: 1px solid #1a1a1a;
  }
  .cart-item-icon { font-size: 2rem; width: 56px; height: 56px; background: #141414; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .cart-item-info { flex: 1; }
  .cart-item-name { font-size: 0.85rem; font-weight: 500; color: #d8d4cc; margin-bottom: 0.2rem; }
  .cart-item-cat { font-size: 0.7rem; color: #555; }
  .cart-item-qty { display: flex; align-items: center; gap: 0.5rem; }
  .cart-item-price { font-size: 0.9rem; font-weight: 600; color: #e8e4dc; min-width: 70px; text-align: right; }
  .remove-btn { background: none; border: none; color: #333; cursor: pointer; font-size: 0.85rem; padding: 0.25rem; transition: color 0.15s; }
  .remove-btn:hover { color: #c45; }
  .cart-summary { background: #111; border: 1px solid #1a1a1a; border-radius: 16px; padding: 1.5rem; margin-top: 2rem; }
  .cart-summary-row { display: flex; justify-content: space-between; font-size: 0.85rem; color: #666; margin-bottom: 0.6rem; }
  .cart-summary-total { display: flex; justify-content: space-between; font-size: 1rem; font-weight: 600; color: #e8e4dc; padding-top: 0.75rem; border-top: 1px solid #1e1e1e; margin-top: 0.5rem; }
  .checkout-btn {
    width: 100%; margin-top: 1.25rem;
    background: #c9a96e; color: #0d0d0d;
    border: none; padding: 0.9rem;
    font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 700;
    border-radius: 10px; cursor: pointer;
    transition: background 0.15s;
    letter-spacing: 0.04em;
  }
  .checkout-btn:hover { background: #ddb97e; }

  /* CHECKOUT */
  .checkout { max-width: 700px; margin: 0 auto; padding: 2.5rem 2rem; }
  .checkout-title { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: #e8e4dc; margin-bottom: 2rem; }
  .checkout-section { margin-bottom: 2rem; }
  .checkout-section-title { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #555; margin-bottom: 1rem; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 0.75rem; }
  .form-full { margin-bottom: 0.75rem; }
  .form-label { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #555; display: block; margin-bottom: 0.4rem; }
  .form-input {
    width: 100%; background: #111; border: 1px solid #222;
    border-radius: 8px; padding: 0.65rem 0.9rem;
    font-family: 'DM Sans', sans-serif; font-size: 0.85rem;
    color: #e8e4dc; outline: none;
    transition: border-color 0.15s;
  }
  .form-input:focus { border-color: #c9a96e; }
  .form-input::placeholder { color: #333; }

  /* AUTH */
  .auth { max-width: 400px; margin: 3rem auto; padding: 0 2rem; }
  .auth-card { background: #111; border: 1px solid #1e1e1e; border-radius: 20px; padding: 2.5rem; }
  .auth-title { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: #e8e4dc; margin-bottom: 0.5rem; }
  .auth-sub { font-size: 0.85rem; color: #555; margin-bottom: 2rem; }
  .auth-toggle { text-align: center; margin-top: 1.25rem; font-size: 0.8rem; color: #555; }
  .auth-toggle button { background: none; border: none; color: #c9a96e; cursor: pointer; font-family: 'DM Sans', sans-serif; font-size: 0.8rem; }

  /* ADMIN */
  .admin { max-width: 1100px; margin: 0 auto; padding: 2.5rem 2rem; }
  .admin-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2rem; }
  .admin-title { font-family: 'DM Serif Display', serif; font-size: 1.8rem; color: #e8e4dc; }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2rem; }
  .stat-card { background: #111; border: 1px solid #1a1a1a; border-radius: 12px; padding: 1.25rem; }
  .stat-label { font-size: 0.65rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #555; margin-bottom: 0.5rem; }
  .stat-val { font-size: 1.6rem; font-weight: 600; color: #e8e4dc; }
  .stat-sub { font-size: 0.7rem; color: #c9a96e; margin-top: 0.2rem; }
  .admin-table { width: 100%; border-collapse: collapse; }
  .admin-table th { font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #555; text-align: left; padding: 0.75rem 1rem; border-bottom: 1px solid #1a1a1a; }
  .admin-table td { font-size: 0.82rem; color: #aaa; padding: 0.9rem 1rem; border-bottom: 1px solid #141414; }
  .admin-table tr:hover td { background: #111; color: #ddd; }
  .status-badge {
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
    padding: 0.2rem 0.6rem; border-radius: 4px;
  }
  .status-active { background: #0f2a1a; color: #4c9; }
  .status-low { background: #2a1a0f; color: #c94; }

  /* SUCCESS */
  .success-screen { max-width: 500px; margin: 4rem auto; padding: 0 2rem; text-align: center; }
  .success-icon { font-size: 4rem; margin-bottom: 1.5rem; }
  .success-title { font-family: 'DM Serif Display', serif; font-size: 2rem; color: #e8e4dc; margin-bottom: 0.75rem; }
  .success-sub { font-size: 0.9rem; color: #555; line-height: 1.7; margin-bottom: 2rem; }
  .order-id { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #c9a96e; background: #1a1510; border-radius: 8px; padding: 0.75rem 1.5rem; display: inline-block; margin-bottom: 2rem; }

  /* DIVIDER */
  .section-div { border: none; border-top: 1px solid #161616; margin: 0; }
`;

const styleEl = document.createElement("style");
styleEl.textContent = css;
document.head.appendChild(styleEl);

// ── Helpers ───────────────────────────────────────────────────────────────
const Stars = ({ rating }) => "★".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "½" : "");
const fmt = (n) => "$" + n.toFixed(2);

// ── APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [qty, setQty] = useState(1);
  const [category, setCategory] = useState("All");
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [orderDone, setOrderDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", card: "", expiry: "", cvv: "" });

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const addToCart = (product, q = 1) => {
    setCart(c => {
      const ex = c.find(i => i.id === product.id);
      if (ex) return c.map(i => i.id === product.id ? { ...i, qty: i.qty + q } : i);
      return [...c, { ...product, qty: q }];
    });
    showToast(`${product.name} added to cart`);
  };

  const removeFromCart = (id) => setCart(c => c.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(c =>
    c.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
  );

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const filtered = category === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);

  const openProduct = (p) => { setSelected(p); setQty(1); setPage("detail"); };

  const placeOrder = () => {
    setCart([]);
    setOrderDone(true);
    setPage("success");
  };

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("home")}>
          Arc<span>ane</span>
        </div>
        <div className="nav-links">
          {["home","shop","admin"].map(p => (
            <button key={p} className={`nav-btn ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
              {p === "home" ? "Home" : p === "shop" ? "Shop" : "Admin"}
            </button>
          ))}
        </div>
        <div className="nav-right">
          <button className="cart-pill" onClick={() => setPage("cart")}>
            🛒 Cart
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          {user
            ? <button className="user-avatar" onClick={() => setUser(null)} title="Logout">{user[0].toUpperCase()}</button>
            : <button className="user-avatar" onClick={() => setPage("auth")}>→</button>
          }
        </div>
      </nav>

      {/* TOAST */}
      {toast && (
        <div style={{ position: "fixed", bottom: "2rem", left: "50%", transform: "translateX(-50%)", background: "#1a1a1a", border: "1px solid #2e2a1e", color: "#c9a96e", padding: "0.65rem 1.5rem", borderRadius: "30px", fontSize: "0.8rem", fontWeight: 500, zIndex: 999, whiteSpace: "nowrap" }}>
          ✓ {toast}
        </div>
      )}

      {/* HOME */}
      {page === "home" && (
        <>
          <div className="hero">
            <div>
              <p className="hero-eyebrow">Curated Objects for Modern Life</p>
              <h1 className="hero-title">The things you<br /><em>actually</em> want</h1>
              <p className="hero-sub">Arcane stocks only objects we'd use ourselves. No noise, no clutter — just beautifully considered goods.</p>
              <div className="hero-cta">
                <button className="btn-primary" onClick={() => setPage("shop")}>Shop Now</button>
                <button className="btn-outline" onClick={() => setPage("shop")}>View All Categories</button>
              </div>
            </div>
            <div className="hero-visual">
              {PRODUCTS.slice(0, 4).map((p, i) => (
                <div key={p.id} className="hero-card" onClick={() => openProduct(p)} style={{ cursor: "pointer", animationDelay: `${i * 0.1}s` }}>
                  <div className="hero-card-icon">{p.image}</div>
                  <div className="hero-card-name">{p.name}</div>
                  <div className="hero-card-price">{fmt(p.price)}</div>
                </div>
              ))}
            </div>
          </div>
          <hr className="section-div" />
          {/* Featured */}
          <div className="shop" style={{ paddingTop: "3rem" }}>
            <div className="shop-header">
              <h2 className="shop-title">Bestsellers</h2>
              <button className="btn-outline" style={{ padding: "0.5rem 1.1rem", fontSize: "0.75rem" }} onClick={() => setPage("shop")}>See all →</button>
            </div>
            <div className="product-grid">
              {PRODUCTS.filter(p => p.badge === "Bestseller").map(p => <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} />)}
            </div>
          </div>
        </>
      )}

      {/* SHOP */}
      {page === "shop" && (
        <div className="shop">
          <div className="shop-header">
            <h2 className="shop-title">All Products</h2>
            <div className="filter-bar">
              {CATEGORIES.map(c => (
                <button key={c} className={`filter-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {filtered.map(p => <ProductCard key={p.id} p={p} onOpen={openProduct} onAdd={addToCart} />)}
          </div>
        </div>
      )}

      {/* DETAIL */}
      {page === "detail" && selected && (
        <div className="detail">
          <button className="back-btn" onClick={() => setPage("shop")}>← Back to shop</button>
          <div className="detail-grid">
            <div className="detail-visual">{selected.image}</div>
            <div>
              <p className="detail-eyebrow">{selected.category}</p>
              <h1 className="detail-name">{selected.name}</h1>
              <div className="detail-rating">
                <span className="stars" style={{ fontSize: "0.8rem" }}>{Stars({ rating: selected.rating })}</span>
                <span style={{ fontSize: "0.8rem", color: "#666" }}>{selected.rating} · {selected.reviews} reviews</span>
              </div>
              <p className="detail-desc">{selected.desc}</p>
              <div className="detail-price-row">
                <span className="detail-price">{fmt(selected.price)}</span>
                <span className="detail-price-label">free shipping</span>
              </div>
              <div className="qty-row">
                <span className="qty-label">Qty</span>
                <div className="qty-ctrl">
                  <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                  <span className="qty-val">{qty}</span>
                  <button className="qty-btn" onClick={() => setQty(q => q + 1)}>+</button>
                </div>
              </div>
              <button className="btn-primary" style={{ width: "100%", padding: "0.85rem" }} onClick={() => { addToCart(selected, qty); }}>
                Add to Cart — {fmt(selected.price * qty)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {page === "cart" && (
        <div className="cart">
          <h1 className="cart-title">Your Cart</h1>
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p style={{ marginBottom: "1.5rem", fontSize: "0.9rem" }}>Your cart is empty</p>
              <button className="btn-primary" onClick={() => setPage("shop")}>Start Shopping</button>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-icon">{item.image}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-cat">{item.category}</div>
                  </div>
                  <div className="cart-item-qty">
                    <div className="qty-ctrl" style={{ transform: "scale(0.9)" }}>
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <span className="cart-item-price">{fmt(item.price * item.qty)}</span>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              ))}
              <div className="cart-summary">
                <div className="cart-summary-row"><span>Subtotal</span><span>{fmt(cartTotal)}</span></div>
                <div className="cart-summary-row"><span>Shipping</span><span style={{ color: "#4c9" }}>Free</span></div>
                <div className="cart-summary-row"><span>Tax (8%)</span><span>{fmt(cartTotal * 0.08)}</span></div>
                <div className="cart-summary-total"><span>Total</span><span>{fmt(cartTotal * 1.08)}</span></div>
                <button className="checkout-btn" onClick={() => setPage("checkout")}>Proceed to Checkout</button>
              </div>
            </>
          )}
        </div>
      )}

      {/* CHECKOUT */}
      {page === "checkout" && (
        <div className="checkout">
          <button className="back-btn" onClick={() => setPage("cart")}>← Back to cart</button>
          <h1 className="checkout-title">Checkout</h1>
          <div className="checkout-section">
            <p className="checkout-section-title">Shipping Information</p>
            <div className="form-row">
              <div><label className="form-label">Full Name</label><input className="form-input" placeholder="Jane Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
              <div><label className="form-label">Email</label><input className="form-input" placeholder="jane@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
            </div>
            <div className="form-full"><label className="form-label">Address</label><input className="form-input" placeholder="123 Elm Street, Apt 4B" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></div>
            <div className="form-full"><label className="form-label">City</label><input className="form-input" placeholder="New York" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} /></div>
          </div>
          <div className="checkout-section">
            <p className="checkout-section-title">Payment</p>
            <div className="form-full"><label className="form-label">Card Number</label><input className="form-input" placeholder="4242 4242 4242 4242" value={form.card} onChange={e => setForm(f => ({ ...f, card: e.target.value }))} /></div>
            <div className="form-row">
              <div><label className="form-label">Expiry</label><input className="form-input" placeholder="MM / YY" value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry: e.target.value }))} /></div>
              <div><label className="form-label">CVV</label><input className="form-input" placeholder="•••" value={form.cvv} onChange={e => setForm(f => ({ ...f, cvv: e.target.value }))} /></div>
            </div>
          </div>
          <div style={{ background: "#111", border: "1px solid #1a1a1a", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#666", marginBottom: "0.4rem" }}>
              <span>{cartCount} items</span><span>{fmt(cartTotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1rem", fontWeight: 600, color: "#e8e4dc" }}>
              <span>Total (incl. tax)</span><span>{fmt(cartTotal * 1.08)}</span>
            </div>
          </div>
          <button className="checkout-btn" onClick={placeOrder}>Place Order</button>
        </div>
      )}

      {/* SUCCESS */}
      {page === "success" && (
        <div className="success-screen">
          <div className="success-icon">✦</div>
          <h1 className="success-title">Order Placed</h1>
          <p className="success-sub">Thank you for your order. You'll receive a confirmation email shortly. We typically ship within 1–2 business days.</p>
          <div className="order-id">Order #ARC-{Math.floor(Math.random() * 90000 + 10000)}</div>
          <button className="btn-primary" onClick={() => { setOrderDone(false); setPage("shop"); }}>Continue Shopping</button>
        </div>
      )}

      {/* AUTH */}
      {page === "auth" && (
        <div className="auth">
          <div className="auth-card">
            <h1 className="auth-title">{authMode === "login" ? "Welcome back" : "Create account"}</h1>
            <p className="auth-sub">{authMode === "login" ? "Sign in to your Arcane account" : "Join Arcane today"}</p>
            {authMode === "register" && (
              <div className="form-full" style={{ marginBottom: "0.75rem" }}>
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Jane Smith" />
              </div>
            )}
            <div className="form-full" style={{ marginBottom: "0.75rem" }}>
              <label className="form-label">Email</label>
              <input className="form-input" placeholder="jane@email.com" />
            </div>
            <div className="form-full" style={{ marginBottom: "1.25rem" }}>
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" />
            </div>
            <button className="btn-primary" style={{ width: "100%", padding: "0.85rem" }} onClick={() => { setUser("jane@email.com"); setPage("home"); showToast("Signed in successfully"); }}>
              {authMode === "login" ? "Sign In" : "Create Account"}
            </button>
            <div className="auth-toggle">
              {authMode === "login" ? "No account? " : "Already have one? "}
              <button onClick={() => setAuthMode(m => m === "login" ? "register" : "login")}>
                {authMode === "login" ? "Register" : "Sign In"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN */}
      {page === "admin" && (
        <div className="admin">
          <div className="admin-header">
            <h1 className="admin-title">Admin Dashboard</h1>
            <button className="btn-primary" onClick={() => showToast("Product form coming soon")}>+ Add Product</button>
          </div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-label">Total Products</div><div className="stat-val">{PRODUCTS.length}</div><div className="stat-sub">↑ 2 this month</div></div>
            <div className="stat-card"><div className="stat-label">Cart Items</div><div className="stat-val">{cartCount}</div><div className="stat-sub">Active session</div></div>
            <div className="stat-card"><div className="stat-label">Revenue</div><div className="stat-val">{fmt(cartTotal * 1.08)}</div><div className="stat-sub">Current cart</div></div>
            <div className="stat-card"><div className="stat-label">Categories</div><div className="stat-val">{CATEGORIES.length - 1}</div><div className="stat-sub">Across all products</div></div>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th><th>Category</th><th>Price</th><th>Rating</th><th>Reviews</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map(p => (
                <tr key={p.id}>
                  <td style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}><span>{p.image}</span><span style={{ color: "#ccc" }}>{p.name}</span></td>
                  <td>{p.category}</td>
                  <td style={{ color: "#c9a96e" }}>{fmt(p.price)}</td>
                  <td>{p.rating}</td>
                  <td>{p.reviews}</td>
                  <td><span className={`status-badge ${p.reviews > 300 ? "status-active" : "status-low"}`}>{p.reviews > 300 ? "Active" : "Low stock"}</span></td>
                  <td><button style={{ background: "none", border: "1px solid #2a2a2a", color: "#555", borderRadius: "5px", padding: "0.25rem 0.6rem", cursor: "pointer", fontSize: "0.7rem" }} onClick={() => showToast(`Editing ${p.name}`)}>Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ProductCard({ p, onOpen, onAdd }) {
  return (
    <div className="product-card" onClick={() => onOpen(p)}>
      <div className="product-thumb">
        {p.badge && <span className="badge">{p.badge}</span>}
        <span>{p.image}</span>
      </div>
      <div className="product-body">
        <p className="product-cat">{p.category}</p>
        <p className="product-name">{p.name}</p>
        <div className="product-rating">
          <span className="stars">{"★".repeat(Math.floor(p.rating))}</span>
          <span className="rating-val">{p.rating} ({p.reviews})</span>
        </div>
        <div className="product-footer">
          <span className="product-price">{fmt(p.price)}</span>
          <button className="add-btn" onClick={e => { e.stopPropagation(); onAdd(p); }}>+ Add</button>
        </div>
      </div>
    </div>
  );
}