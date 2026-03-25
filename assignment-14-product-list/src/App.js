import { useState, useMemo } from "react";

// ── Product Data ──
const PRODUCTS = [
  { id:1,  name:"Wireless Headphones", category:"Electronics", price:2499, rating:4.5, emoji:"🎧" },
  { id:2,  name:"Mechanical Keyboard",  category:"Electronics", price:3999, rating:4.3, emoji:"⌨️" },
  { id:3,  name:"Running Shoes",        category:"Footwear",    price:2999, rating:4.7, emoji:"👟" },
  { id:4,  name:"Leather Wallet",       category:"Accessories", price:999,  rating:4.2, emoji:"👛" },
  { id:5,  name:"Coffee Maker",         category:"Kitchen",     price:4599, rating:4.6, emoji:"☕" },
  { id:6,  name:"Yoga Mat",             category:"Fitness",     price:799,  rating:4.4, emoji:"🧘" },
  { id:7,  name:"Smart Watch",          category:"Electronics", price:8999, rating:4.8, emoji:"⌚" },
  { id:8,  name:"Backpack",             category:"Accessories", price:1799, rating:4.1, emoji:"🎒" },
  { id:9,  name:"Protein Powder",       category:"Fitness",     price:1299, rating:4.3, emoji:"💪" },
  { id:10, name:"Gaming Mouse",         category:"Electronics", price:1999, rating:4.6, emoji:"🖱️" },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];

// ── Star Rating Display ──
function Stars({ rating }) {
  return (
    <span style={{ color:"#f59e0b", fontSize:".85rem" }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color:"#888", fontSize:".75rem", marginLeft:4 }}>({rating})</span>
    </span>
  );
}

// ── Single Product Card ──
function ProductCard({ product }) {
  const [inCart, setInCart] = useState(false);

  return (
    <div style={{
      background:"#fff", borderRadius:12, overflow:"hidden",
      boxShadow:"0 2px 12px rgba(0,0,0,.08)", transition:"transform .2s, box-shadow .2s",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.15)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 2px 12px rgba(0,0,0,.08)"; }}
    >
      {/* Product Image Placeholder */}
      <div style={{ background:"#f8fafc", padding:"28px", textAlign:"center", fontSize:"3.5rem" }}>
        {product.emoji}
      </div>

      <div style={{ padding:"14px 16px" }}>
        {/* Category Tag */}
        <span style={{ background:"#dbeafe", color:"#1d4ed8", fontSize:".7rem", padding:"2px 8px", borderRadius:10, fontWeight:600 }}>
          {product.category}
        </span>

        <h3 style={{ fontSize:".95rem", margin:"8px 0 4px", color:"#111" }}>{product.name}</h3>
        <Stars rating={product.rating} />

        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:10 }}>
          <span style={{ fontWeight:700, fontSize:"1.1rem", color:"#1e3a5f" }}>₹{product.price.toLocaleString()}</span>
          <button
            onClick={() => setInCart(p => !p)}
            style={{
              padding:"6px 14px", border:"none", borderRadius:8, cursor:"pointer",
              background: inCart ? "#dcfce7" : "#2563eb",
              color:      inCart ? "#16a34a" : "#fff",
              fontWeight:600, fontSize:".82rem", transition:"all .2s",
            }}
          >
            {inCart ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main App ──
export default function App() {
  const [search,    setSearch]    = useState("");
  const [category,  setCategory]  = useState("All");
  const [maxPrice,  setMaxPrice]  = useState(10000);
  const [sortBy,    setSortBy]    = useState("default");

  // useMemo: only recalculate when filters change (performance)
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // 1. Category filter
    if (category !== "All") result = result.filter(p => p.category === category);

    // 2. Search filter (case-insensitive)
    if (search.trim()) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

    // 3. Price filter
    result = result.filter(p => p.price <= maxPrice);

    // 4. Sort
    if (sortBy === "price-asc")    result = [...result].sort((a,b) => a.price - b.price);
    if (sortBy === "price-desc")   result = [...result].sort((a,b) => b.price - a.price);
    if (sortBy === "rating")       result = [...result].sort((a,b) => b.rating - a.rating);
    if (sortBy === "name")         result = [...result].sort((a,b) => a.name.localeCompare(b.name));

    return result;
  }, [search, category, maxPrice, sortBy]);

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>🛍️ Product Store</h1>

      {/* ── Filter Bar ── */}
      <div style={styles.filterBar}>

        {/* Search */}
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search products…"
          style={styles.searchBox}
        />

        {/* Category Tabs */}
        <div style={styles.catTabs}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              style={{ ...styles.catBtn, background: category===cat?"#2563eb":"#f1f5f9", color: category===cat?"#fff":"#555" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Price Slider + Sort */}
        <div style={styles.controls}>
          <div>
            <label style={styles.controlLabel}>Max Price: ₹{maxPrice.toLocaleString()}</label>
            <input type="range" min="500" max="10000" step="100"
              value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
              style={{ width:"100%" }} />
          </div>
          <div>
            <label style={styles.controlLabel}>Sort By</label>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={styles.sortSelect}>
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p style={{ color:"#888", marginBottom:16, fontSize:".88rem" }}>
        Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} products
      </p>

      {/* ── Product Grid ── */}
      {filteredProducts.length === 0
        ? <div style={{ textAlign:"center", padding:"60px 0", color:"#94a3b8" }}>
            <div style={{ fontSize:"3rem" }}>🔍</div>
            <p>No products match your filters</p>
          </div>
        : <div style={styles.grid}>
            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
      }
    </div>
  );
}

const styles = {
  page:         { maxWidth:1100, margin:"0 auto", padding:"32px 24px", fontFamily:"Segoe UI,sans-serif" },
  heading:      { textAlign:"center", fontSize:"2rem", marginBottom:24, color:"#1e293b" },
  filterBar:    { background:"#fff", borderRadius:14, padding:"20px 24px", boxShadow:"0 2px 12px rgba(0,0,0,.07)", marginBottom:24 },
  searchBox:    { width:"100%", padding:"10px 14px", border:"2px solid #e2e8f0", borderRadius:8, fontSize:".95rem", marginBottom:12, outline:"none", boxSizing:"border-box" },
  catTabs:      { display:"flex", flexWrap:"wrap", gap:8, marginBottom:16 },
  catBtn:       { padding:"6px 14px", border:"none", borderRadius:20, cursor:"pointer", fontWeight:600, fontSize:".8rem", transition:"all .2s" },
  controls:     { display:"flex", gap:24, flexWrap:"wrap" },
  controlLabel: { display:"block", fontSize:".82rem", fontWeight:600, color:"#555", marginBottom:4 },
  sortSelect:   { padding:"7px 10px", border:"2px solid #e2e8f0", borderRadius:8, fontSize:".85rem", cursor:"pointer" },
  grid:         { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:16 },
};