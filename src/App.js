import { useMemo, useState } from "react";
import "./App.css";
import { ArrowUpRight, Clock3, Instagram, MapPin, Menu, MessageCircle, Minus, Plus, ShoppingBag, X, Zap } from "lucide-react";

const WA = "916303040951";
const GENERAL_WA_MESSAGE = "Hello TRUFIT GYM Team! I visited your official website and would like to book a Free Trial Session & enquire about membership packages. Please share your available time for a quick call or visit. Thank you!";
const wa = (message = GENERAL_WA_MESSAGE) => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

const media = {
  branchLogo: "/trufit%20gym%20fcx%20photos/logo.jpg.jpg",
  branchOneAdd: "/trufit%20gym%20fcx%20photos/b1_1.jpg.jpeg",
  branchOneInsideView1: "/trufit%20gym%20fcx%20photos/b1_2.jpg.jpg",
  branchOneInsideView2: "/trufit%20gym%20fcx%20photos/b1_3.jpg.jpg",
  branchOneExterior: "/trufit%20gym%20fcx%20photos/b1_4.jpg.jpg",
  branchOneGympic: "/trufit%20gym%20fcx%20photos/b1_5.jpg.jpeg",
  branchOneOutdoor: "/trufit%20gym%20fcx%20photos/b1_6.jpg.jpeg",
  branchOneOutdoorWorkout: "/trufit%20gym%20fcx%20photos/b1_7.jpg.jpeg",
  branchOneAward1: "/trufit%20gym%20fcx%20photos/b1_8.jpg.jpeg",
  branchOneAward2: "/trufit%20gym%20fcx%20photos/b1_9.jpg.jpeg",
  branchTwoGym1: "/trufit%20gym%20lakshminagar%20photos/b2_1.jpg.jpeg",
  branchTwoGym2: "/trufit%20gym%20lakshminagar%20photos/b2_2.jpg.jpeg",
  branchTwoGym3: "/trufit%20gym%20lakshminagar%20photos/b2_3.jpg.jpeg",
  branchTwoGym4: "/trufit%20gym%20lakshminagar%20photos/b2_4.jpg.jpeg",
  branchTwoGym5: "/trufit%20gym%20lakshminagar%20photos/b2_5.jpg.jpeg",
  videos: [
    { src: "https://files.catbox.moe/ip1j38.mp4", label: "01 / DR. ARCHANA (NTPC)", caption: "Health & lifestyle insights at Trufit" },
    { src: "https://files.catbox.moe/issyjb.mp4", label: "02 / STRENGTH COACHING", caption: "Guided coaching & progressive strength" },
    { src: "https://files.catbox.moe/e1tzb7.mp4", label: "03 / COUPLE & FAMILY WORKOUTS", caption: "Partner mobility & open-air functional exercises on our rooftop turf" },
    { src: "https://files.catbox.moe/jsnf1a.mp4", label: "04 / ADV. PETTAM SRINIVAS (NTPC)", caption: "Morning sunlight, Vitamin D & daily fitness for all ages at Trufit" },
    { src: "https://files.catbox.moe/dan250.mp4#t=1", label: "05 / CONSISTENCY & DISCIPLINE", caption: "Women-friendly & group outdoor conditioning sessions" },
  ],
};

const branchGalleries = {
  fci: [
    { url: media.branchLogo, title: "Trufit Gym - Logo" },
    { url: media.branchOneAdd, title: "Trufit Gym — FCI X Roads" },
    { url: media.branchOneInsideView1, title: "Modern Strength Floor" },
    { url: media.branchOneInsideView2, title: "Biceps & Free Weights Zone" },
    { url: media.branchOneExterior, title: "FCI X Roads Building Exterior" },
    { url: media.branchOneGympic, title: "Trufit Team & Trainers" },
    { url: media.branchOneOutdoor, title: "Open-Air Rooftop Turf" },
    { url: media.branchOneOutdoorWorkout, title: "Morning Group Conditioning" },
    { url: media.branchOneAward1, title: "WPC & WPSO India Champions" },
    { url: media.branchOneAward2, title: "WPC National Powerlifting Bronze" },
  ],
  laxmi: [
    { url: media.branchTwoGym1, title: "Laxmi Nagar — Main Gym Floor" },
    { url: media.branchTwoGym2, title: "Laxmi Nagar — Cardio & Strength" },
    { url: media.branchTwoGym3, title: "Laxmi Nagar — Free Weights" },
    { url: media.branchTwoGym4, title: "Laxmi Nagar — Training Zone" },
    { url: media.branchTwoGym5, title: "Laxmi Nagar — Equipment" },
  ],
};

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const products = [
  { id: "whey", name: "Whey Protein", detail: "Concentrate / Isolate · 1kg / 2kg", category: "Whey & Mass Gainers", price: 2499, colors: ["Kulfi", "Rasmalai", "Rich Chocolate", "Strawberry", "Mango", "Café Mocha"], image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80", badge: "Best Seller" },
  { id: "oats", name: "High-Protein Oats", detail: "1kg · 20g protein per serving", category: "Protein Oats & Muesli", price: 599, colors: ["Chocolate", "Kulfi", "Strawberry", "Masala", "Unflavored"], image: "https://images.pexels.com/photos/36429456/pexels-photo-36429456.png?auto=compress&cs=tinysrgb&w=900", badge: "Clean Fuel" },
  { id: "muesli", name: "Crunchy Protein Muesli", detail: "750g / 1kg · high fibre", category: "Protein Oats & Muesli", price: 749, colors: ["Rasmalai", "Kulfi", "Dark Chocolate & Almond", "Berry Blast"], image: "https://images.unsplash.com/photo-1517093728432-a0440f8d45af?auto=format&fit=crop&w=900&q=80", badge: "New" },
  { id: "peanut", name: "Natural Crunchy Peanut Butter", detail: "500g / 1kg · no added sugar", category: "Peanut Butter", price: 449, colors: ["Classic Crunchy", "Dark Chocolate Crunchy", "Honey Crunch"], image: "https://i.ibb.co/CsNnptGK/P-1.jpg", badge: "Zero Sugar" },
  { id: "gainer", name: "Mass Gainer", detail: "2kg · calorie-dense recovery", category: "Whey & Mass Gainers", price: 2199, colors: ["Chocolate", "Kulfi", "Fruit Punch"], image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=900&q=80", badge: "Train Bigger" },
  { id: "preworkout", name: "Pre-Workout / Creatine", detail: "300g · monohydrate", category: "Pre-Workout & Creatine", price: 899, colors: ["Fruit Punch", "Blue Raspberry", "Chocolate"], image: "https://images.pexels.com/photos/19406090/pexels-photo-19406090.jpeg?auto=compress&cs=tinysrgb&w=900", badge: "Daily Edge" },
];

const programs = [
  ["01", "Strength & Weight Training", "Progressive overload with modern machines and a plan that evolves with you.", "barbell"],
  ["02", "CrossFit & Functional", "High-intensity conditioning for athletes who want to move, lift and live stronger.", "bolt"],
  ["03", "Aerobics & Group Sessions", "Fun, energetic group sessions built for fat burn, rhythm and stamina.", "pulse"],
  ["04", "HIIT Training", "30–45 minute calorie-torching workouts that respect your time and raise your ceiling.", "flame"],
  ["05", "1-on-1 Personal Training", "Custom coaching under Mohammad Abdul Shakeel and certified trainers.", "person"],
  ["06", "Weight Gain & Nutrition", "Custom Indian diet plans and smart supplement pairing for steady progress.", "plate"],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [fulfillment, setFulfillment] = useState("Gym Pickup — FCI X Roads");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [category, setCategory] = useState("All Products");
  const [activeGallery, setActiveGallery] = useState("fci");
  const [cart, setCart] = useState([]);
  const [trial, setTrial] = useState({ name: "", phone: "", branch: "FCI X Roads", goal: "Muscle Gain", time: "Morning" });
  const [showDirections, setShowDirections] = useState(null);
  const filtered = useMemo(() => category === "All Products" ? products : products.filter((p) => p.category === category), [category]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (product, flavor, size) => {
    const key = `${product.id}-${flavor}-${size}`;
    setCart((items) => {
      const existing = items.find((item) => item.key === key);
      return existing ? items.map((item) => item.key === key ? { ...item, qty: item.qty + 1 } : item) : [...items, { key, id: product.id, name: product.name, flavor, size, price: product.price, qty: 1 }];
    });
    setCartOpen(true);
  };
  const updateQty = (key, delta) => setCart((items) => items.map((item) => item.key === key ? { ...item, qty: Math.max(0, item.qty + delta) } : item).filter((item) => item.qty));
  const orderCart = (event) => {
  event.preventDefault();
  const lines = cart.map((item) => `• ${item.name} (${item.flavor}, ${item.size}) × ${item.qty} — ₹${item.price * item.qty}`).join("\n");
  window.location.href = wa(
    `Hi TRUFIT GYM! I'd like to order:\n${lines}\n\nEstimated total: ₹${cartTotal}\nPickup / delivery: ${fulfillment}\nName: ${customerName}\nPhone: ${customerPhone}`
  );
};
  const submitTrial = (event) => {
    event.preventDefault();
    window.location.href = wa(
      `Hi TRUFIT GYM!\n\nI visited your official website and would like to book a *Free Trial Session* & enquire about membership packages.\n\n• *Name:* ${trial.name}\n• *Phone:* ${trial.phone}\n• *Branch:* ${trial.branch}\n• *Goal:* ${trial.goal}\n• *Preferred Time:* ${trial.time}\n.\nPlease share your available time for a quick call or visit. Thank you!`
    );
  };

  return <div className="site-shell">
    <div className="top-strip"><span><span className="live-dot" /> Ramagundam&apos;s highest-rated fitness center</span><span className="top-note">4.9★ from 117+ Google & Justdial reviews</span></div>
    <header className="site-header">
      <a className="brand" href="#top" data-testid="brand-home"><span className="brand-mark">T</span><span>TRUFIT <em>GYM</em><small>A COMPLETE FITNESS CENTER</small></span></a>
      <nav className={menuOpen ? "main-nav open" : "main-nav"} data-testid="main-navigation">
        <a href="#branches" data-testid="nav-branches">Branches</a><a href="#programs" data-testid="nav-programs">Programs</a><a href="#store" data-testid="nav-store">Store <b>NEW</b></a><a href="#memberships" data-testid="nav-memberships">Memberships</a><a href="#reviews" data-testid="nav-reviews">Reviews</a>
      </nav>
      <div className="header-actions"><button className="cart-button" onClick={() => setCartOpen(true)} data-testid="header-cart-button"><ShoppingBag size={17} /><span className="cart-count">{cartCount}</span></button><a href={wa()} target="_blank" rel="noreferrer" className="button button-lime header-cta" data-testid="header-free-trial-button"><MessageCircle size={16} /> Book Free Trial</a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} data-testid="mobile-menu-button">{menuOpen ? <X /> : <Menu />}</button></div>
    </header>

    <main id="top">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span>EST. 2023</span><i /> FOUNDED BY MOHAMMAD ABDUL SHAKEEL</div>
          <h1>Train harder.<br /><span>Fuel smarter.</span><br />Transform at Trufit.</h1>
          <p className="hero-sub">Ramagundam&apos;s highest-rated women-friendly &amp; family-friendly fitness center — now across 2 locations with certified coaching, custom programs, outdoor gym activities, and 100% authentic nutrition &amp; supplements.</p>
          <div className="hero-actions"><button className="button button-lime" onClick={() => scrollTo("trial")}>Claim Free Trial Session <ArrowUpRight size={18} /></button><button className="button button-ghost" onClick={() => scrollTo("store")}>Shop Gym Supplements <ShoppingBag size={17} /></button></div>
          <div className="hero-proof"><div className="avatar-stack"><span>Q</span><span>Z</span><span>R</span><span>+</span></div><div><strong>Trusted by 500+ members</strong><small>Women-friendly &amp; family-friendly fitness community</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(11,13,16,.5),transparent 40%),url("https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1100&q=85")`, backgroundSize: "cover",
            backgroundPosition: "center top", filter: "none" }} />
          <div className="hero-image-label"><span>01</span><div><strong>Built in Ramagundam.</strong><small>Strength is a local thing.</small></div></div>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        </div>
      </section>

      <section className="stats-bar section-wrap"><div><strong>4.9<span>★</span></strong><small>Rated by members</small></div><div><strong>02</strong><small>Ramagundam branches</small></div><div><strong>5:00<span>AM</span></strong><small>Early opening</small></div><div><strong>100<span>%</span></strong><small>Genuine supplements</small></div></section>

      <section className="section-wrap intro-section">
        <div className="section-kicker">01 / FIND YOUR FLOOR</div>
        <div className="section-heading"><div><h2>Two branches.<br /><span>One standard.</span></h2></div><p>Wherever you are in Ramagundam, your next breakthrough is closer than you think. Same coaching energy, same early starts, same Trufit standard.</p></div>
        <div className="branch-grid" id="branches">
          <Branch number="01" name="FCI X Roads" tag="MAIN BRANCH" image={media.branchOneAdd} address="Hyundai Showroom Upstairs, FCI X Roads, near More Supermarket & SBI Bank, TTS Twp, Ramagundam – 505215" instagram="@trufitgym2023" onDirections={() => setShowDirections("fci")} />
          <Branch number="02" name="Laxmi Nagar" tag="GODAVARIKHANI" image={media.branchTwoGym1} address="H.No. 18-5-21, Gayatri Bank Upstairs, Laxmi Nagar, Godavarikhani, Ramagundam – 505209" instagram="@trufitgym2026  /  @trufitgym_2" onDirections={() => setShowDirections("laxmi")} />
        </div>
        <div style={{ marginTop: "40px" }}>
          <div className="filter-tabs" style={{ marginBottom: "20px" }}>
            <button className={activeGallery === "fci" ? "active" : ""} onClick={() => setActiveGallery("fci")}>FCI X Roads Photos ({branchGalleries.fci.length})</button>
            <button className={activeGallery === "laxmi" ? "active" : ""} onClick={() => setActiveGallery("laxmi")}>Laxmi Nagar Photos ({branchGalleries.laxmi.length})</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {branchGalleries[activeGallery].map((photo, idx) => (
              <div key={idx} className="media-tile" style={{ height: "240px", border: "1px solid #252c34" }}>
                <img src={photo.url} alt={photo.title} />
                <span>{photo.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="store-section" id="store">
        <div className="section-wrap">
          <div className="section-kicker lime">02 / TRUFIT NUTRITION</div>
          <div className="section-heading store-heading">
            <div><h2>Fuel the work.<br /><span>Trust the source.</span></h2></div>
            <p>100% authentic supplements, handpicked for your goals. Choose your flavour, add to bag, and order straight from the gym.</p>
          </div>
          <div className="store-toolbar">
            <div className="filter-tabs">
              {["All Products", "Whey & Mass Gainers", "Protein Oats & Muesli", "Peanut Butter", "Pre-Workout & Creatine"].map((item) => (
                <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>
              ))}
            </div>
            <button className="cart-pill" onClick={() => setCartOpen(true)}>
              <ShoppingBag size={16} /> Bag <b>{cartCount}</b>
            </button>
          </div>
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))}
          </div>
        </div>
      </section>

      <section className="social-section section-wrap">
        <div className="section-kicker">05 / THE TRUFIT COMMUNITY</div>
        <div className="social-heading">
          <h2>See the energy.<br /><span>Feel the difference.</span></h2>
          <a className="text-link" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={18} /> @imshakku <ArrowUpRight size={15} /></a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "16px" }}>
          {media.videos.map((vid) => (
            <div key={vid.src} style={{ background: "var(--panel)", border: "1px solid #262d35", display: "flex", flexDirection: "column" }}>
              <video controls preload="auto" playsInline style={{ width: "100%", height: "320px", objectFit: "cover", background: "#000" }}>
                <source src={vid.src} type="video/mp4" />
              </video>

              <div style={{ padding: "14px" }}>
                <span style={{ color: "var(--lime)", font: "9px 'DM Mono', monospace", display: "block", marginBottom: "6px" }}>{vid.label}</span>
                <p style={{ color: "#c0c5cb", fontSize: "12px", lineHeight: 1.5, margin: 0 }}>{vid.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="review-trial section-wrap" id="reviews">
        <div className="reviews-col">
          <div className="section-kicker lime">06 / MEMBER WORDS</div>
          <h2>Progress feels<br /><span>better together.</span></h2>
          <div className="review-card" style={{ marginBottom: "20px" }}>
            <div className="stars">★★★★★</div>
            <p>“Excellent professional trainers with a truly women-friendly and family-friendly environment where parents, spouses, and children can all work out together. Custom training packages tailored to our requirements and refreshing outdoor gym activities make Trufit stand out!”</p>
            <div className="reviewer"><span>T</span><div><strong>Trufit Gym Client</strong><small>Verified Google Review · Ramagundam</small></div></div>
          </div>
          <div className="review-mini"><span>Q</span><p>“The equipment is top class and the trainers are very supportive. I have seen a big change in my strength and confidence.”<strong>Qamar <small>Member since 2023 · FCI X Roads</small></strong></p></div>
          <div className="review-mini"><span>Z</span><p>“Best gym in Ramagundam. Clean, motivating and the coaches always push you the right way.”<strong>Zaki <small>Long-term member</small></strong></p></div>
        </div>
        <div className="trial-card" id="trial">
          <div className="trial-top"><div className="section-kicker">07 / YOUR FIRST STEP</div><span className="trial-number">07</span></div>
          <h2>Try the Trufit<br /><span>feeling free.</span></h2>
          <p>Tell us where you want to start. We&apos;ll set up your first session on WhatsApp.</p>
          <form onSubmit={submitTrial}>
            <label>Name<input required value={trial.name} onChange={(e) => setTrial({ ...trial, name: e.target.value })} placeholder="Your full name" /></label>
            <label>Phone<input required type="tel" value={trial.phone} onChange={(e) => setTrial({ ...trial, phone: e.target.value })} placeholder="10-digit mobile number" /></label>
            <div className="form-row">
              <label>Branch<select value={trial.branch} onChange={(e) => setTrial({ ...trial, branch: e.target.value })}><option>FCI X Roads</option><option>Laxmi Nagar</option></select></label>
              <label>Goal<select value={trial.goal} onChange={(e) => setTrial({ ...trial, goal: e.target.value })}><option>Muscle Gain</option><option>Weight Loss</option><option>Family Fitness</option><option>CrossFit</option><option>General Fitness</option></select></label>
            </div>
            <div className="time-pills">
              <span>Preferred time</span>
              {["Morning", "Evening"].map((time) => (
                <button type="button" className={trial.time === time ? "selected" : ""} onClick={() => setTrial({ ...trial, time })} key={time}>{time}</button>
              ))}
            </div>
            <button className="button button-lime full-button" type="submit">Enquire on WhatsApp <MessageCircle size={17} /></button>
          </form>
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <a className="brand" href="#top"><span className="brand-mark">T</span><span>TRUFIT <em>GYM</em><small>A COMPLETE FITNESS CENTER</small></span></a>
          <p>Train hard. Fuel smart.<br />Ramagundam, Telangana.</p>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social"><Instagram size={16} /> @imshakku <ArrowUpRight size={14} /></a>
        </div>
        <div><h4>Explore</h4><a href="#programs">Programs</a><a href="#store">Supplement Store</a><a href="#memberships">Memberships</a><a href="#reviews">Reviews</a></div>
        <div><h4>Branches</h4><p>FCI X Roads<br /><span>+91 63030 40951</span></p><p>Laxmi Nagar<br /><span>+91 63030 40951</span></p></div>
        <div><h4>Open daily</h4><p>Mon—Sat<br /><span>5:00—10:00 AM<br />5:00—9:30 PM</span></p><p>Sunday<br /><span>5:00—10:00 AM</span></p></div>
      </div>
      <div className="section-wrap footer-bottom"><span>© 2026 Trufit Gym — Founded by Mohammad Abdul Shakeel.</span><span>100% Authentic Supplements · Ramagundam, Telangana</span></div>
    </footer>

    <div className="mobile-bottom"><button onClick={() => scrollTo("trial")}><Zap size={17} /> Free Trial</button><button onClick={() => scrollTo("store")}><ShoppingBag size={17} /> Shop Supplements</button></div>

   {cartOpen && (
      <div className="modal-backdrop" onClick={() => setCartOpen(false)} style={{ zIndex: 9999 }}>
        <div
          className="cart-drawer"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "min(420px, 100vw)",
            height: "100vh",
            background: "var(--panel, #12161b)",
            borderLeft: "1px solid #262d35",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflowY: "auto",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <span className="section-kicker lime">YOUR BAG</span>
                <h3 style={{ margin: 0 }}>Supplement Order ({cartCount})</h3>
              </div>
              <button className="modal-close" onClick={() => setCartOpen(false)}><X /></button>
            </div>

            {cart.length === 0 ? (
              <p style={{ color: "#9aa2ac", marginTop: "40px" }}>Your bag is empty. Pick a supplement and flavour to get started.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {cart.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px",
                      background: "#0b0d10",
                      border: "1px solid #252c34",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <strong style={{ display: "block" }}>{item.name}</strong>
                      <small style={{ color: "#9aa2ac" }}>{item.flavor} · {item.size}</small>
                      <div style={{ color: "var(--lime)", fontWeight: 600, marginTop: "4px" }}>
                        ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        style={{ background: "#1b2027", border: "1px solid #2d3540", color: "#fff", width: "28px", height: "28px", display: "grid", placeItems: "center", cursor: "pointer" }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ minWidth: "20px", textAlign: "center" }}>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        style={{ background: "#1b2027", border: "1px solid #2d3540", color: "#fff", width: "28px", height: "28px", display: "grid", placeItems: "center", cursor: "pointer" }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

         {cart.length > 0 && (
  <form onSubmit={orderCart} style={{ borderTop: "1px solid #262d35", paddingTop: "16px", marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
    <label>
      <small style={{ display: "block", color: "#9aa2ac", marginBottom: "4px" }}>Your Name</small>
      <input
        required
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        placeholder="Enter your full name"
        style={{ width: "100%", padding: "10px", background: "#0b0d10", color: "#fff", border: "1px solid #262d35" }}
      />
    </label>

    <label>
      <small style={{ display: "block", color: "#9aa2ac", marginBottom: "4px" }}>Phone Number</small>
      <input
        required
        type="tel"
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
        placeholder="10-digit mobile number"
        style={{ width: "100%", padding: "10px", background: "#0b0d10", color: "#fff", border: "1px solid #262d35" }}
      />
    </label>

    <label>
      <small style={{ display: "block", color: "#9aa2ac", marginBottom: "4px" }}>Pickup / Delivery</small>
      <select
        value={fulfillment}
        onChange={(e) => setFulfillment(e.target.value)}
        style={{ width: "100%", padding: "10px", background: "#0b0d10", color: "#fff", border: "1px solid #262d35" }}
      >
        <option>Gym Pickup — FCI X Roads</option>
        <option>Gym Pickup — Laxmi Nagar</option>
        <option>Local Delivery — Ramagundam</option>
      </select>
    </label>

    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" }}>
      <span style={{ color: "#9aa2ac" }}>Estimated Total</span>
      <strong style={{ fontSize: "20px" }}>₹{cartTotal.toLocaleString("en-IN")}</strong>
    </div>

<button type="submit" className="button button-lime full-button">
              Order on WhatsApp <MessageCircle size={17} />
            </button>
          </form>
        )}
        </div>
      </div>
    )}

    {showDirections && (
      <div className="modal-backdrop" onClick={() => setShowDirections(null)} style={{ zIndex: 9999 }}>
        <div className="direction-modal" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setShowDirections(null)}><X /></button>
          <span className="section-kicker lime">GET THERE</span>
          <h3>{showDirections === "fci" ? "FCI X Roads" : "Laxmi Nagar"}</h3>
          <p>Open Google Maps for directions to the {showDirections === "fci" ? "main" : "Godavarikhani"} branch.</p>
          <a
            className="button button-lime"
            href={
              showDirections === "fci"
                ? "https://google.com"
                : "https://google.com"
            }
            target="_blank"
            rel="noreferrer"
          >
            Open Google Maps <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    )}
  </div>;
}

function Branch({ number, name, tag, image, address, instagram }) {
  const mapsUrl =
    name === "FCI X Roads"
      ? "https://www.google.com/maps/place/TRUFIT+GYM/@18.76189,79.4833503,17z/data=!4m10!1m2!2m1!1sTRUFIT+GYM,+Hyundai+Showroom+Upstairs,+FCI+X+Roads,+near+More+Supermarket+%26+SBI+Bank,+TTS+Twp,+Ramagundam,+Telangana+505215!3m6!1s0x3a32cfb328cc5097:0x60988ec28ce7e049!8m2!3d18.76189!4d79.4833503!15sCntUUlVGSVQgR1lNLCBIeXVuZGFpIFNob3dyb29tIFVwc3RhaXJzLCBGQ0kgWCBSb2FkcywgbmVhciBNb3JlIFN1cGVybWFya2V0ICYgU0JJIEJhbmssIFRUUyBUd3AsIFJhbWFndW5kYW0sIFRlbGFuZ2FuYSA1MDUyMTUiA4gBAZIBA2d5beABAA!16s%2Fg%2F11y1x31mgk?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
      : "https://www.google.com/maps/place/Trufit+gym+Godavarikhani/@18.755684,79.4963407,15z/data=!4m10!1m2!2m1!1sTRUFIT+GYM,+H.No.+18-5-21,+Gayatri+Bank+Upstairs,+Laxmi+Nagar,+Godavarikhani,+Ramagundam,+Telangana+505209!3m6!1s0x3a32cf006e0207d9:0x14cadb164df25ece!8m2!3d18.749478!4d79.509331!15sCmpUUlVGSVQgR1lNLCBILk5vLiAxOC01LTIxLCBHYXlhdHJpIEJhbmsgVXBzdGFpcnMsIExheG1pIE5hZ2FyLCBHb2RhdmFyaWtoYW5pLCBSYW1hZ3VuZGFtLCBUZWxhbmdhbmEgNTA1MjA5IgOIAQGSAQNneW3gAQA!16s%2Fg%2F11z3zq_3g_?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

  return (
    <article className="branch-card">
      <div className="branch-image">
        <div
          className="branch-image-bg"
          style={{
            backgroundImage: `linear-gradient(180deg, transparent 50%, rgba(11,13,16,.72)), url('${image}')`,
            filter: "none",
          }}
        />
        <span className="branch-num">{number}</span>
        <span className="branch-tag">{tag}</span>
      </div>
      <div className="branch-content">
        <h3>{name}</h3>
        <p className="address"><MapPin size={15} />{address}</p>
        <p className="hours"><Clock3 size={15} /> Mon–Sat: 5:00–10:00 AM &amp; 5:00–9:30 PM<br /><span>Sunday: 5:00–10:00 AM · Same timings for all</span></p>
        <div className="branch-social"><Instagram size={15} /> {instagram}</div>
        <div className="card-actions">
          <a
            className="button button-dark"
            href={wa(`Hello TRUFIT GYM Team! I visited your website and would like to enquire about memberships at the ${name} branch. Please share your available time for a quick call or visit.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
          <a
            className="button button-outline"
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Directions <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductCard({ product, onAdd }) {
  const [flavor, setFlavor] = useState(product.colors[0]);
  const sizes = product.id === "whey" ? ["1kg", "2kg"] : product.id === "muesli" ? ["750g", "1kg"] : product.id === "peanut" ? ["500g", "1kg"] : ["Standard"];
  const [size, setSize] = useState(sizes[0]);
  return (
    <article className="product-card">
      <div className="product-image"><img src={product.image} alt={product.name} /><span>{product.badge}</span><button className="quick-add" onClick={() => onAdd(product, flavor, size)}><Plus size={18} /></button></div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.detail}</p>
        <div className="product-options">
          {product.colors.slice(0, 4).map((color) => <button className={flavor === color ? "selected" : ""} onClick={() => setFlavor(color)} key={color}>{color}</button>)}
          {product.colors.length > 4 && <select value={flavor} onChange={(e) => setFlavor(e.target.value)}>{product.colors.map((color) => <option key={color}>{color}</option>)}</select>}
          <select value={size} onChange={(e) => setSize(e.target.value)}>{sizes.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
        <div className="product-bottom">
          <div><strong>₹{product.price.toLocaleString("en-IN")}</strong><small>sample price · ask at desk</small></div>
          <button className="button button-lime add-product" onClick={() => onAdd(product, flavor, size)}>Add to bag <Plus size={15} /></button>
        </div>
      </div>
    </article>
  );
}

function Plan({ title, duration, price, note, popular }) {
  return (
    <article className={popular ? "plan-card popular" : "plan-card"}>
      {popular && <span className="popular-tag">MOST POPULAR</span>}
      <span className="plan-duration">{duration}</span>
      <h3>{title}</h3>
      <strong className="plan-price">{price}</strong>
      <p>{note}</p>
      <a
        className="button button-outline"
        href={wa(`Hello TRUFIT GYM Team! I visited your website and would like to enquire about the ${duration} ${title} Plan. Please share your available time for a quick call or visit.`)}
        target="_blank"
        rel="noreferrer"
      >
        Enquire on WhatsApp <ArrowUpRight size={15} />
      </a>
    </article>
  );
}

export default App;
