import { useState, useEffect, useRef } from "react";

const T = {
  beige:"#F5F0E8",cream:"#FDFAF5",sand:"#E8DFC8",earth:"#C4A882",bark:"#8B6B4A",
  forest:"#4A6741",sage:"#7A9E76",mist:"#B8C9B5",charcoal:"#2C2C2A",warm:"#5C4A32",
  accent:"#D4845A",white:"#FFFFFF",offwhite:"#F9F6F1",
};

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{scroll-behavior:smooth}
    body{font-family:'DM Sans',sans-serif;background:${T.cream};color:${T.charcoal};-webkit-font-smoothing:antialiased}
    ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${T.beige}}::-webkit-scrollbar-thumb{background:${T.earth};border-radius:3px}
    .serif{font-family:'Cormorant Garamond',serif}
    input,select,button{font-family:'DM Sans',sans-serif;outline:none}
    a{text-decoration:none;color:inherit}

    @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes shimmer{0%{background-position:-600px 0}100%{background-position:600px 0}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
    @keyframes heroZoom{from{transform:scale(1.08)}to{transform:scale(1)}}
    @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
    @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
    @keyframes spin{to{transform:rotate(360deg)}}

    .fade-up{animation:fadeUp 0.75s cubic-bezier(.22,1,.36,1) both}
    .fade-in{animation:fadeIn 0.5s ease both}
    .card-hover{transition:transform 0.35s cubic-bezier(.22,1,.36,1),box-shadow 0.35s ease;cursor:pointer}
    .card-hover:hover{transform:translateY(-8px);box-shadow:0 24px 56px rgba(44,44,42,0.14)}
    .img-hover img{transition:transform 0.6s cubic-bezier(.22,1,.36,1)}
    .img-hover:hover img{transform:scale(1.07)}
    .overflow-hidden{overflow:hidden}

    .btn-primary{background:${T.charcoal};color:${T.cream};border:none;border-radius:100px;padding:14px 32px;font-size:14px;font-weight:500;cursor:pointer;transition:all 0.25s ease;letter-spacing:.3px}
    .btn-primary:hover{background:${T.warm};transform:translateY(-2px);box-shadow:0 8px 24px rgba(44,44,42,.25)}
    .btn-primary:active{transform:scale(0.97)}
    .btn-forest{background:${T.forest};color:${T.cream};border:none;border-radius:100px;padding:15px 32px;font-size:14px;font-weight:500;cursor:pointer;transition:all .25s ease}
    .btn-forest:hover{background:#3a5333;transform:translateY(-2px);box-shadow:0 8px 24px rgba(74,103,65,.35)}
    .btn-outline{background:transparent;color:${T.charcoal};border:1.5px solid ${T.charcoal};border-radius:100px;padding:12px 28px;font-size:14px;cursor:pointer;transition:all .2s ease}
    .btn-outline:hover{background:${T.charcoal};color:${T.cream}}
    .btn-ghost{background:rgba(255,255,255,.15);color:${T.cream};border:1.5px solid rgba(255,255,255,.4);border-radius:100px;padding:10px 22px;font-size:13px;cursor:pointer;transition:all .2s ease;backdrop-filter:blur(8px)}
    .btn-ghost:hover{background:rgba(255,255,255,.28)}

    input[type="range"]{-webkit-appearance:none;height:3px;border-radius:2px;background:${T.sand};outline:none;width:100%}
    input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:${T.charcoal};cursor:pointer}
    input[type="checkbox"]{accent-color:${T.forest};width:16px;height:16px;cursor:pointer}

    .glass{background:rgba(253,250,245,.9);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.65)}
    .tag{display:inline-block;background:${T.beige};color:${T.warm};border-radius:100px;padding:4px 12px;font-size:11px;font-weight:500;letter-spacing:.5px}
    .section-label{font-size:11px;font-weight:500;letter-spacing:3px;text-transform:uppercase;color:${T.earth}}
    .divider{height:1px;background:${T.sand}}
    .sticky-top{position:sticky;top:0;z-index:200}
    .rating-badge{display:inline-flex;align-items:center;gap:4px;background:${T.charcoal};color:${T.cream};border-radius:100px;padding:4px 11px;font-size:12px;font-weight:500}
    .price-accent{color:${T.forest};font-weight:500}
    .amenity-chip{display:inline-flex;align-items:center;gap:8px;background:${T.beige};border-radius:10px;padding:10px 16px;font-size:13px;color:${T.warm};transition:all .2s ease}
    .amenity-chip:hover{background:${T.sand};transform:translateY(-2px)}
    .img-shimmer{background:linear-gradient(90deg,${T.sand} 0px,${T.beige} 80px,${T.sand} 160px);background-size:600px;animation:shimmer 1.4s infinite linear}
    .star{color:${T.accent}}
    .no-scrollbar::-webkit-scrollbar{display:none}
    .no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}

    /* Reveal animation */
    .reveal{opacity:0;transform:translateY(30px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
    .reveal.visible{opacity:1;transform:translateY(0)}
    .reveal-d1{transition-delay:.1s}.reveal-d2{transition-delay:.2s}.reveal-d3{transition-delay:.3s}.reveal-d4{transition-delay:.4s}

    .marquee-track{display:flex;animation:marquee 28s linear infinite}
    .marquee-track:hover{animation-play-state:paused}

    /* Responsive */
    @media(max-width:900px){.hide-tab{display:none!important}}
    @media(max-width:640px){.hide-mob{display:none!important}.hero-search{flex-direction:column!important}}
    @media(min-width:641px){.show-mob{display:none!important}}
    @media(min-width:901px){.show-tab{display:none!important}}
  `}</style>
);

/* ── Data ───────────────────────────────────────────────────────────────────── */
const HERO_SLIDES = [
  {img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=85",loc:"Santorini, Greece",tag:"Clifftop Luxury"},
  {img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1800&q=85",loc:"Lech, Austria",tag:"Alpine Serenity"},
  {img:"https://images.unsplash.com/photo-1540541338537-71637e9ea4e2?w=1800&q=85",loc:"Maldives",tag:"Overwater Dreams"},
  {img:"https://images.unsplash.com/photo-1537953773345-d172ccf13cf4?w=1800&q=85",loc:"Ubud, Bali",tag:"Forest Sanctuary"},
];

const LISTINGS = [
  {id:1,name:"Cliff Edge Villa",location:"Santorini, Greece",type:"Villa",price:420,rating:4.97,reviews:148,image:"https://images.unsplash.com/photo-1582610116397-edb72e59f7bd?w=800&q=80",amenities:["Pool","WiFi","Kitchen","Sea View"],tag:"Superhost",beds:4,baths:3,guests:8,description:"Perched dramatically on the caldera rim, this architectural masterpiece offers breathtaking views of the Aegean Sea. White-washed walls meet infinity blue in a seamless ode to Greek luxury."},
  {id:2,name:"Bamboo Forest Retreat",location:"Ubud, Bali",type:"Eco Retreat",price:185,rating:4.94,reviews:203,image:"https://images.unsplash.com/photo-1537953773345-d172ccf13cf4?w=800&q=80",amenities:["WiFi","Kitchen","Garden","Yoga Deck"],tag:"Eco Stay",beds:2,baths:2,guests:4,description:"Immerse yourself in nature at this hand-crafted bamboo sanctuary. Wake to birdsong, practice yoga at dawn, and watch the fireflies dance at dusk. Sustainable luxury redefined."},
  {id:3,name:"Alpine Glass Cabin",location:"Lech, Austria",type:"Mountain Retreat",price:310,rating:4.99,reviews:87,image:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",amenities:["Pool","WiFi","Fireplace","Ski-In/Out"],tag:"Rare Find",beds:3,baths:2,guests:6,description:"Floor-to-ceiling glass panels frame the snow-dusted Alps. Ski-in, ski-out access meets warm Tyrolean hospitality in one unforgettable package."},
  {id:4,name:"Beachfront Boho House",location:"Tulum, Mexico",type:"Beach Home",price:240,rating:4.91,reviews:312,image:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",amenities:["Beach Access","WiFi","Pool","Kitchen"],tag:"Top Rated",beds:3,baths:2,guests:6,description:"Steps from the turquoise Caribbean, this bohemian beach house blends Mexican craftsmanship with soulful design. Hammocks sway in the breeze."},
  {id:5,name:"Tuscan Farmhouse",location:"Siena, Italy",type:"Villa",price:295,rating:4.96,reviews:175,image:"https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800&q=80",amenities:["Pool","WiFi","Vineyard","Kitchen"],tag:"Award Winner",beds:5,baths:4,guests:10,description:"A centuries-old stone farmhouse surrounded by rolling vineyards. Mornings with espresso on the terrace, evenings with local Chianti under the stars."},
  {id:6,name:"Desert Modern Retreat",location:"Sedona, Arizona",type:"Workation Space",price:198,rating:4.88,reviews:129,image:"https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=800&q=80",amenities:["WiFi","Pool","Desk","Hot Tub"],tag:"Work Ready",beds:2,baths:2,guests:4,description:"Red rock formations surround this minimalist desert sanctuary. High-speed fiber, panoramic views, and a hot tub under the Milky Way."},
  {id:7,name:"Overwater Bungalow",location:"Bora Bora, French Polynesia",type:"Beach Home",price:680,rating:5.0,reviews:64,image:"https://images.unsplash.com/photo-1540541338537-71637e9ea4e2?w=800&q=80",amenities:["Beach Access","WiFi","Pool","Sea View"],tag:"Once in a Lifetime",beds:1,baths:1,guests:2,description:"Your own private sanctuary suspended over turquoise lagoon waters. Watch tropical fish through the glass floor panel."},
  {id:8,name:"Moroccan Riad",location:"Marrakech, Morocco",type:"Villa",price:225,rating:4.93,reviews:218,image:"https://images.unsplash.com/photo-1548606618-33f51c00e9d3?w=800&q=80",amenities:["Pool","WiFi","Kitchen","Garden"],tag:"Cultural Gem",beds:4,baths:3,guests:8,description:"Hidden behind a carved cedar door lies this extraordinary riad with mosaic fountain, zellige tiles, and Atlas Mountain rooftop views."},
];

const CATEGORIES = [
  {name:"Villas",icon:"🏛",count:240,image:"https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=700&q=80"},
  {name:"Beach Homes",icon:"🌊",count:185,image:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=700&q=80"},
  {name:"Workation",icon:"💻",count:94,image:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80"},
  {name:"Mountain Retreats",icon:"⛰",count:156,image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80"},
];

const AMENITY_GALLERY = [
  {label:"Infinity Pools",image:"https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=1200&q=80",icon:"🏊"},
  {label:"Private Beaches",image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",icon:"🏖"},
  {label:"Spa & Wellness",image:"https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",icon:"🧘"},
  {label:"Fine Dining",image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",icon:"🍽"},
  {label:"Fireplaces",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",icon:"🔥"},
  {label:"Rooftop Decks",image:"https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80",icon:"🌅"},
  {label:"Wine Cellars",image:"https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80",icon:"🍷"},
  {label:"Home Theatres",image:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80",icon:"🎬"},
];

const DESTINATIONS = [
  {city:"Bali",country:"Indonesia",image:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=500&q=80",stays:48,big:true},
  {city:"Santorini",country:"Greece",image:"https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=500&q=80",stays:32},
  {city:"Tuscany",country:"Italy",image:"https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=500&q=80",stays:55},
  {city:"Maldives",country:"Indian Ocean",image:"https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=500&q=80",stays:24,big:true},
  {city:"Patagonia",country:"Argentina",image:"https://images.unsplash.com/photo-1529963183134-61a90db47eaf?w=500&q=80",stays:18},
  {city:"Kyoto",country:"Japan",image:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=500&q=80",stays:37},
];

const TESTIMONIALS = [
  {name:"Isabelle Moreau",location:"Paris, France",text:"StayNest found us a villa in Santorini that exceeded every dream. The curation is incomparable — these are places you'd never find anywhere else.",rating:5,avatar:"IM",color:T.sage,stay:"Cliff Edge Villa"},
  {name:"Marcus Chen",location:"Singapore",text:"The Ubud retreat was transformative. Three weeks of deep work surrounded by bamboo forests. StayNest understands that travel should feed the soul.",rating:5,avatar:"MC",color:T.earth,stay:"Bamboo Forest Retreat"},
  {name:"Priya Nair",location:"Mumbai, India",text:"From discovery to checkout, everything felt intentional and beautiful. The Tuscan farmhouse was the trip of a lifetime for our family.",rating:5,avatar:"PN",color:T.accent,stay:"Tuscan Farmhouse"},
];

/* ── Scroll Reveal ───────────────────────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }}), { threshold:0.1 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

/* ── Stars ─────────────────────────────────────────────────────────────────── */
const Stars = ({ rating, size=13 }) => (
  <span style={{ display:"inline-flex", gap:2 }}>
    {[1,2,3,4,5].map(i => <span key={i} className="star" style={{ fontSize:size }}>{i<=Math.floor(rating)?"★":"☆"}</span>)}
  </span>
);

/* ── LazyImage ──────────────────────────────────────────────────────────────── */
const LazyImg = ({ src, alt, style, className }) => {
  const [ok, setOk] = useState(false);
  return (
    <div style={{ position:"relative", overflow:"hidden", ...style }}>
      {!ok && <div className="img-shimmer" style={{ position:"absolute", inset:0 }} />}
      <img src={src} alt={alt} className={className} onLoad={() => setOk(true)}
        style={{ width:"100%", height:"100%", objectFit:"cover", opacity:ok?1:0, transition:"opacity .5s ease" }} />
    </div>
  );
};

/* ── Property Card ──────────────────────────────────────────────────────────── */
const Card = ({ listing, onClick, style }) => {
  const [loved, setLoved] = useState(() => {
  const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
  return saved.includes(listing.id);
});
  return (
    <div className="card-hover img-hover overflow-hidden" onClick={onClick}
      style={{ background:T.white, borderRadius:20, border:`1px solid ${T.sand}`, ...style }}>
      <div style={{ position:"relative", height:220, overflow:"hidden" }}>
        <LazyImg src={listing.image} alt={listing.name} style={{ height:"100%" }} />
        <button onClick={e => {
  e.stopPropagation();
  let saved = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (saved.includes(listing.id)) {
    saved = saved.filter(id => id !== listing.id);
    setLoved(false);
  } else {
    saved.push(listing.id);
    setLoved(true);
  }

  localStorage.setItem("wishlist", JSON.stringify(saved));
}}
          style={{ position:"absolute", top:12, right:12, background:"rgba(253,250,245,.92)", border:"none", borderRadius:"50%", width:34, height:34, cursor:"pointer", fontSize:17, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)", transition:"transform .2s" }}
          onMouseEnter={e => e.currentTarget.style.transform="scale(1.15)"}
          onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}>
          {loved ? "❤️" : "🤍"}
        </button>
        <div style={{ position:"absolute", top:12, left:12 }}><span className="tag">{listing.tag}</span></div>
      </div>
      <div style={{ padding:"16px 20px 20px" }}>
        <p style={{ fontSize:11, color:T.earth, letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{listing.type}</p>
        <h3 className="serif" style={{ fontSize:20, fontWeight:500, color:T.charcoal, marginBottom:4, lineHeight:1.2 }}>{listing.name}</h3>
        <p style={{ fontSize:13, color:T.bark, marginBottom:14 }}>📍 {listing.location}</p>
        <div className="divider" style={{ marginBottom:14 }} />
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
          <div>
            <span style={{ fontSize:11, color:T.earth }}>from </span>
            <span className="serif price-accent" style={{ fontSize:24 }}>${listing.price}</span>
            <span style={{ fontSize:12, color:T.earth }}> /night</span>
          </div>
          <div style={{ display:"flex", gap:10, fontSize:12, color:T.bark }}>
            <span>🛏 {listing.beds}</span><span>🚿 {listing.baths}</span><span>👤 {listing.guests}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════════════════════════════ */
const HomePage = ({ setPage, setSelectedListing, setSearchData }) => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroFade, setHeroFade] = useState(true);
  const [searchLoc, setSearchLoc] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState(2);
  const [activeAmenity, setActiveAmenity] = useState(0);
  const [activeTab, setActiveTab] = useState("All");
  useReveal();

  // Auto-slide hero every 5s
  useEffect(() => {
    const t = setInterval(() => {
      setHeroFade(false);
      setTimeout(() => { setHeroIdx(i => (i+1)%HERO_SLIDES.length); setHeroFade(true); }, 350);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const slide = HERO_SLIDES[heroIdx];
  const tabs = ["All","Villa","Beach Home","Eco Retreat","Mountain Retreat","Workation Space"];
  const tabListings = activeTab==="All" ? LISTINGS : LISTINGS.filter(l => l.type===activeTab);

  const goHero = dir => {
    setHeroFade(false);
    setTimeout(() => {
      setHeroIdx(i => (i+dir+HERO_SLIDES.length)%HERO_SLIDES.length);
      setHeroFade(true);
    }, 300);
  };

  return (
    <div>

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section style={{ position:"relative", height:"calc(100vh - 72px)", minHeight:560, overflow:"hidden", marginTop:-72 }}>
        <div style={{ position:"absolute", inset:0, opacity:heroFade?1:0, transition:"opacity .4s ease" }}>
          <img src={slide.img} alt={slide.loc}
            style={{ width:"100%", height:"100%", objectFit:"cover",
              animation:heroFade?"heroZoom 5.5s ease-out forwards":"none" }} />
        </div>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(44,44,42,.1) 0%,rgba(44,44,42,.55) 65%,rgba(44,44,42,.78) 100%)" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(44,44,42,.25),transparent 60%)" }} />

        {/* Main content */}
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"72px clamp(16px,5vw,80px) 0", textAlign:"center" }}>
          <div key={heroIdx} className="fade-in">
            <span style={{ display:"inline-block", fontSize:11, letterSpacing:3.5, textTransform:"uppercase", color:"rgba(245,240,232,.72)", marginBottom:16 }}>
              {slide.tag} · {slide.loc}
            </span>
            <h1 className="serif" style={{ fontSize:"clamp(44px,9vw,96px)", fontWeight:300, color:T.cream, lineHeight:1.0, marginBottom:22, maxWidth:900 }}>
              Find Your<br /><em>Perfect Escape</em>
            </h1>
            <p style={{ fontSize:"clamp(14px,1.8vw,17px)", fontWeight:300, color:"rgba(245,240,232,.8)", marginBottom:44, maxWidth:480, margin:"0 auto 44px", lineHeight:1.75 }}>
              Handpicked villas, eco-retreats &amp; workation spaces in the world's most beautiful corners.
            </p>
          </div>

          {/* Search bar */}
          <div className="glass" style={{ borderRadius:22, padding:"clamp(12px,2vw,18px) clamp(14px,2.5vw,22px)", display:"flex", flexWrap:"wrap", gap:12, alignItems:"center", justifyContent:"center", maxWidth:860, width:"100%", boxShadow:"0 24px 64px rgba(44,44,42,.3)" }}>
            <div style={{ flex:"1 1 155px", minWidth:130 }}>
              <label style={{ display:"block", fontSize:10, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:5 }}>Where to?</label>
              <input type="text" placeholder="City or region" value={searchLoc} onChange={e => setSearchLoc(e.target.value)} style={{ width:"100%", background:"none", fontSize:14, color:T.charcoal, border:"none" }} />
            </div>
            <div style={{ width:1, height:38, background:T.sand }} className="hide-mob" />
            <div style={{ flex:"1 1 115px", minWidth:100 }}>
              <label style={{ display:"block", fontSize:10, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:5 }}>Arrive</label>
              <input type="date" value={checkin} onChange={e => setCheckin(e.target.value)} style={{ width:"100%", background:"none", fontSize:13, color:T.charcoal, border:"none" }} />
            </div>
            <div style={{ width:1, height:38, background:T.sand }} className="hide-mob" />
            <div style={{ flex:"1 1 115px", minWidth:100 }}>
              <label style={{ display:"block", fontSize:10, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:5 }}>Depart</label>
              <input type="date" value={checkout} onChange={e => setCheckout(e.target.value)} style={{ width:"100%", background:"none", fontSize:13, color:T.charcoal, border:"none" }} />
            </div>
            <div style={{ width:1, height:38, background:T.sand }} className="hide-mob" />
            <div style={{ flex:"0 1 80px" }}>
              <label style={{ display:"block", fontSize:10, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:5 }}>Guests</label>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <button onClick={() => setGuests(Math.max(1,guests-1))} style={{ background:T.beige, border:"none", borderRadius:"50%", width:26, height:26, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>−</button>
                <span style={{ fontSize:15, fontWeight:500, minWidth:16, textAlign:"center" }}>{guests}</span>
                <button onClick={() => setGuests(guests+1)} style={{ background:T.beige, border:"none", borderRadius:"50%", width:26, height:26, cursor:"pointer", fontSize:16, display:"flex", alignItems:"center", justifyContent:"center" }}>+</button>
              </div>
            </div>
            <button className="btn-forest" onClick={() => {
  setSearchData({
    location: searchLoc,
    guests: guests
  });
  setPage("listings");
}} style={{ borderRadius:16, padding:"14px 24px", flexShrink:0 }}>🔍 Search</button>
          </div>

          {/* Quick-filter pills */}
          <div style={{ display:"flex", gap:8, marginTop:18, flexWrap:"wrap", justifyContent:"center" }}>
            {["🏊 Pool","🌊 Beachfront","⛷ Ski-In/Out","🍃 Eco","💻 Workation","🔥 Fireplace"].map(f => (
              <button key={f} className="btn-ghost" onClick={() => setPage("listings")} style={{ fontSize:12, padding:"8px 16px" }}>{f}</button>
            ))}
          </div>
        </div>

        {/* Slide indicators */}
        <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)", display:"flex", gap:8 }}>
          {HERO_SLIDES.map((_,i) => (
            <button key={i} onClick={() => setHeroIdx(i)} style={{ width:i===heroIdx?28:8, height:8, borderRadius:100, background:i===heroIdx?T.cream:"rgba(245,240,232,.4)", border:"none", cursor:"pointer", transition:"all .3s ease" }} />
          ))}
        </div>

        {/* Prev / Next arrows */}
        {[[-1,"◀","left:18px"],[1,"▶","right:18px"]].map(([dir,icon,pos]) => (
          <button key={pos} onClick={() => goHero(dir)}
            style={{ position:"absolute", top:"50%", [pos.split(":")[0]]:pos.split(":")[1], transform:"translateY(-50%)", background:"rgba(255,255,255,.18)", border:"1px solid rgba(255,255,255,.35)", color:T.cream, borderRadius:"50%", width:44, height:44, cursor:"pointer", fontSize:15, backdropFilter:"blur(8px)", transition:"background .2s", display:"flex", alignItems:"center", justifyContent:"center" }}
            className="hide-mob"
            onMouseEnter={e => e.currentTarget.style.background="rgba(255,255,255,.32)"}
            onMouseLeave={e => e.currentTarget.style.background="rgba(255,255,255,.18)"}
          >{icon}</button>
        ))}

        {/* Floating stats card */}
        <div className="glass hide-mob" style={{ position:"absolute", bottom:40, right:40, borderRadius:18, padding:"16px 22px", minWidth:220 }}>
          <div style={{ display:"flex", gap:20 }}>
            {[["1,200+","Properties"],["4.97★","Rating"]].map(([n,l]) => (
              <div key={l}>
                <div className="serif" style={{ fontSize:22, fontWeight:500, color:T.warm }}>{n}</div>
                <div style={{ fontSize:11, color:T.bark, letterSpacing:.5 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────── */}
      <section style={{ background:T.charcoal, padding:"30px clamp(16px,4vw,48px)" }}>
        <div style={{ maxWidth:1320, margin:"0 auto", display:"flex", flexWrap:"wrap", justifyContent:"center", gap:"18px 52px" }}>
          {[["1,200+","Curated Properties"],["48","Countries"],["98%","Satisfaction"],["50k+","Stays Booked"],["4.97","Avg Rating"]].map(([num,label],i) => (
            <div key={label} className={`reveal reveal-d${Math.min(i+1,4)}`} style={{ textAlign:"center" }}>
              <div className="serif" style={{ fontSize:"clamp(24px,3.5vw,36px)", fontWeight:400, color:T.earth, lineHeight:1 }}>{num}</div>
              <div style={{ fontSize:11, color:"rgba(245,240,232,.52)", marginTop:4, letterSpacing:.5 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CATEGORIES ───────────────────────────────────────────── */}
      <section style={{ padding:"80px clamp(16px,4vw,48px)" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label reveal">Browse by type</p>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", margin:"12px 0 36px", flexWrap:"wrap", gap:16 }}>
            <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, lineHeight:1.1 }}>Find your kind<br /><em>of escape</em></h2>
            <button className="btn-outline reveal" onClick={() => setPage("listings")}>View All</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(min(250px,100%), 1fr))", gap:18 }}>
            {CATEGORIES.map((cat,i) => (
              <div key={cat.name} className={`card-hover img-hover overflow-hidden reveal reveal-d${i+1}`} onClick={() => setPage("listings")} style={{ borderRadius:22, position:"relative", height:300 }}>
                <LazyImg src={cat.image} alt={cat.name} style={{ height:"100%" }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 35%,rgba(44,44,42,.82) 100%)" }} />
                <div style={{ position:"absolute", top:14, right:14, background:"rgba(253,250,245,.15)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,.25)", borderRadius:100, padding:"4px 12px", fontSize:12, color:T.cream }}>Explore →</div>
                <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"18px 22px" }}>
                  <p style={{ fontSize:24, marginBottom:4 }}>{cat.icon}</p>
                  <h3 className="serif" style={{ fontSize:23, fontWeight:400, color:T.cream }}>{cat.name}</h3>
                  <p style={{ fontSize:12, color:"rgba(245,240,232,.62)", marginTop:2 }}>{cat.count} properties</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AMENITIES SHOWCASE ───────────────────────────────────── */}
      <section style={{ background:T.beige, padding:"80px 0", overflow:"hidden" }}>
        <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 clamp(16px,4vw,48px)", marginBottom:32 }}>
          <p className="section-label reveal">What awaits you</p>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", margin:"12px 0 28px", flexWrap:"wrap", gap:16 }}>
            <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, lineHeight:1.1 }}>Every luxury,<br /><em>thoughtfully included</em></h2>
          </div>
          {/* Amenity pill tabs */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {AMENITY_GALLERY.map((a,i) => (
              <button key={i} onClick={() => setActiveAmenity(i)} style={{ background: activeAmenity===i?T.charcoal:T.white, color: activeAmenity===i?T.cream:T.bark, border:`1px solid ${activeAmenity===i?T.charcoal:T.sand}`, borderRadius:100, padding:"8px 18px", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", transition:"all .2s ease", display:"flex", alignItems:"center", gap:6 }}>
                {a.icon} {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Big image */}
        <div key={activeAmenity} className="fade-in" style={{ width:"100%", height:"clamp(260px,42vw,500px)", overflow:"hidden", position:"relative" }}>
          <img src={AMENITY_GALLERY[activeAmenity].image} alt={AMENITY_GALLERY[activeAmenity].label}
            style={{ width:"100%", height:"100%", objectFit:"cover", animation:"heroZoom .9s ease-out forwards" }} />
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 45%,rgba(44,44,42,.65) 100%)" }} />
          <div style={{ position:"absolute", bottom:36, left:"clamp(16px,6vw,80px)" }}>
            <span style={{ fontSize:44 }}>{AMENITY_GALLERY[activeAmenity].icon}</span>
            <h3 className="serif" style={{ fontSize:"clamp(26px,4vw,48px)", color:T.cream, fontWeight:300 }}>{AMENITY_GALLERY[activeAmenity].label}</h3>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div style={{ maxWidth:1320, margin:"20px auto 0", padding:"0 clamp(16px,4vw,48px)", display:"flex", gap:10, overflowX:"auto" }} className="no-scrollbar">
          {AMENITY_GALLERY.map((a,i) => (
            <div key={i} onClick={() => setActiveAmenity(i)} className="img-hover overflow-hidden" style={{ flexShrink:0, width:100, height:70, borderRadius:12, cursor:"pointer", border: activeAmenity===i?`3px solid ${T.charcoal}`:"3px solid transparent", transition:"border .2s ease" }}>
              <LazyImg src={a.image} alt={a.label} style={{ height:"100%" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURED STAYS with filter tabs ─────────────────────── */}
      <section style={{ padding:"80px clamp(16px,4vw,48px)" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label reveal">Editor's picks</p>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", margin:"12px 0 28px", flexWrap:"wrap", gap:16 }}>
            <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, lineHeight:1.1 }}>Featured stays<br /><em>this season</em></h2>
            <button className="btn-outline reveal" onClick={() => setPage("listings")}>Explore All</button>
          </div>

          {/* Tab strip */}
          <div style={{ display:"flex", gap:8, marginBottom:32, overflowX:"auto", paddingBottom:4 }} className="no-scrollbar">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ flexShrink:0, background: activeTab===tab?T.charcoal:T.white, color: activeTab===tab?T.cream:T.bark, border:`1px solid ${activeTab===tab?T.charcoal:T.sand}`, borderRadius:100, padding:"9px 20px", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight: activeTab===tab?500:400, transition:"all .2s ease", whiteSpace:"nowrap" }}>
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(min(290px,100%), 1fr))", gap:22 }}>
            {tabListings.map(l => <Card key={l.id} listing={l} onClick={() => { setSelectedListing(l); setPage("detail"); }} />)}
          </div>
        </div>
      </section>

      {/* ─── DESTINATION GALLERY ─────────────────────────────────── */}
      <section style={{ background:T.charcoal, padding:"80px clamp(16px,4vw,48px)" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label reveal" style={{ color:T.earth }}>Top destinations</p>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", margin:"12px 0 36px", flexWrap:"wrap", gap:16 }}>
            <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, lineHeight:1.1, color:T.cream }}>Where will you<br /><em>go next?</em></h2>
            <button className="btn-ghost reveal" onClick={() => setPage("listings")}>All Destinations</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(min(170px,100%), 1fr))", gap:14 }}>
            {DESTINATIONS.map((d,i) => (
              <div key={d.city} className={`card-hover img-hover overflow-hidden reveal reveal-d${(i%4)+1}`} onClick={() => setPage("listings")} style={{ borderRadius:18, position:"relative", height: d.big?290:210 }}>
                <LazyImg src={d.image} alt={d.city} style={{ height:"100%" }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(44,44,42,.78) 0%,transparent 55%)" }} />
                <div style={{ position:"absolute", bottom:14, left:16 }}>
                  <p className="serif" style={{ fontSize:20, color:T.cream, fontWeight:400 }}>{d.city}</p>
                  <p style={{ fontSize:12, color:"rgba(245,240,232,.6)", marginTop:1 }}>{d.country} · {d.stays} stays</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─────────────────────────────────────────────── */}
      <section style={{ background:T.earth, padding:"16px 0", overflow:"hidden" }}>
        <div className="marquee-track">
          {[...Array(2)].map((_,ri) => (
            <div key={ri} style={{ display:"flex", gap:0, flexShrink:0 }}>
              {["Villas","Beach Homes","Eco Retreats","Mountain Cabins","Workation Spaces","Overwater Bungalows","Treehouses","Desert Retreats","Ryokans","Safari Lodges"].map(t => (
                <span key={t} style={{ fontSize:13, color:T.cream, whiteSpace:"nowrap", padding:"0 26px", display:"flex", alignItems:"center", gap:12 }}>
                  {t}<span style={{ color:"rgba(253,250,245,.35)", fontSize:9 }}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────────── */}
      <section style={{ padding:"80px clamp(16px,4vw,48px)", background:T.offwhite }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label reveal" style={{ textAlign:"center" }}>Simple process</p>
          <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, textAlign:"center", margin:"12px 0 52px" }}>How StayNest works</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(230px,100%), 1fr))", gap:28 }}>
            {[
              {step:"01",icon:"🔍",title:"Discover",desc:"Browse our curated collection. Smart filters help you find your ideal escape from 1,200+ properties."},
              {step:"02",icon:"📅",title:"Reserve",desc:"Select dates, review full property details, and reserve with confidence through our secure system."},
              {step:"03",icon:"✈️",title:"Arrive",desc:"Receive a personalized arrival guide. Your host is ready to welcome you from the moment you land."},
              {step:"04",icon:"🌟",title:"Experience",desc:"Immerse in your unique stay. Every StayNest property is personally vetted for exceptional quality."},
            ].map((s,i) => (
              <div key={s.step} className={`reveal reveal-d${i+1}`} style={{ textAlign:"center", padding:"28px 20px" }}>
                <div style={{ width:62, height:62, borderRadius:"50%", background:T.beige, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", fontSize:26, border:`2px solid ${T.sand}` }}>{s.icon}</div>
                <div className="serif" style={{ fontSize:40, fontWeight:300, color:T.sand, lineHeight:1, marginBottom:8 }}>{s.step}</div>
                <h3 className="serif" style={{ fontSize:22, fontWeight:500, marginBottom:10, color:T.charcoal }}>{s.title}</h3>
                <p style={{ fontSize:14, lineHeight:1.8, color:T.bark }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ────────────────────────────────────────── */}
      <section style={{ padding:"80px clamp(16px,4vw,48px)" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label reveal" style={{ textAlign:"center" }}>Guest stories</p>
          <h2 className="serif reveal" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:400, textAlign:"center", margin:"12px 0 48px" }}>Stories from the road</h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(290px,100%), 1fr))", gap:24 }}>
            {TESTIMONIALS.map((t,i) => (
              <div key={i} className={`reveal reveal-d${i+1}`} style={{ background:T.white, borderRadius:22, padding:"30px", border:`1px solid ${T.sand}` }}>
                <Stars rating={t.rating} size={15} />
                <p className="serif" style={{ fontSize:"clamp(15px,1.8vw,19px)", lineHeight:1.75, color:T.charcoal, fontStyle:"italic", margin:"16px 0 24px" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:14, paddingTop:18, borderTop:`1px solid ${T.sand}` }}>
                  <div style={{ width:42, height:42, borderRadius:"50%", background:t.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:500, color:T.white, flexShrink:0 }}>{t.avatar}</div>
                  <div>
                    <p style={{ fontSize:14, fontWeight:500, color:T.charcoal }}>{t.name}</p>
                    <p style={{ fontSize:12, color:T.bark }}>{t.location}</p>
                    <p style={{ fontSize:11, color:T.earth, marginTop:2 }}>Stayed: {t.stay}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOST CTA ────────────────────────────────────────────── */}
      <section style={{ margin:"0 clamp(16px,4vw,48px) 80px" }}>
        <div style={{ borderRadius:28, overflow:"hidden", position:"relative", height:"clamp(300px,38vw,420px)" }}>
          <img src="https://images.unsplash.com/photo-1617096200347-cb04ae810b1d?w=1600&q=80" alt="Luxury pool" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          <div style={{ position:"absolute", inset:0, background:"rgba(44,44,42,.52)" }} />
          <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", padding:"0 24px" }}>
            <span style={{ fontSize:11, letterSpacing:3, textTransform:"uppercase", color:"rgba(245,240,232,.65)", marginBottom:14 }}>For property owners</span>
            <h2 className="serif" style={{ fontSize:"clamp(26px,5vw,58px)", fontWeight:300, color:T.cream, marginBottom:18 }}>List your space with StayNest</h2>
            <p style={{ fontSize:"clamp(13px,1.5vw,16px)", color:"rgba(245,240,232,.75)", marginBottom:32, maxWidth:460, lineHeight:1.75 }}>Join 3,000+ hosts sharing remarkable spaces with discerning travellers worldwide.</p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap", justifyContent:"center" }}>
              <button className="btn-primary" style={{ background:T.cream, color:T.charcoal, padding:"15px 36px", fontSize:15 }}>Start Hosting</button>
              <button className="btn-ghost" style={{ padding:"15px 36px", fontSize:15 }}>Learn More</button>
            </div>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   LISTINGS PAGE
═══════════════════════════════════════════════════════════════════ */
const ListingsPage = ({ setPage, setSelectedListing, searchData }) => {
  const [priceMax, setPriceMax] = useState(700);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedAmen, setSelectedAmen] = useState([]);
  const [sortBy, setSortBy] = useState("popular");
  const [minRating, setMinRating] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState("grid");
  useReveal();

  const types = ["Villa","Eco Retreat","Beach Home","Mountain Retreat","Workation Space"];
  const amens = ["Pool","WiFi","Kitchen","Sea View","Fireplace","Hot Tub","Beach Access","Vineyard"];
  const tog = (arr, setArr, v) => setArr(p => p.includes(v)?p.filter(x=>x!==v):[...p,v]);

  const filtered = LISTINGS
  .filter(l => !searchData?.location || 
    l.location.toLowerCase().includes(searchData.location.toLowerCase()))
  .filter(l => !searchData?.guests || l.guests >= searchData.guests)
    .filter(l => l.price<=priceMax && l.rating>=minRating)
    .filter(l => selectedTypes.length===0||selectedTypes.includes(l.type))
    .filter(l => selectedAmen.length===0||selectedAmen.every(a=>l.amenities.includes(a)))
    .sort((a,b) => sortBy==="price-asc"?a.price-b.price:sortBy==="price-desc"?b.price-a.price:sortBy==="rating"?b.rating-a.rating:b.reviews-a.reviews);

  const Sidebar = () => (
    <div style={{ display:"flex", flexDirection:"column", gap:26 }}>
      <div>
        <h4 style={{ fontSize:11, fontWeight:500, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:14 }}>Price Per Night</h4>
        <input type="range" min={50} max={700} value={priceMax} step={10} onChange={e => setPriceMax(+e.target.value)} />
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:13, color:T.bark }}>
          <span>$50</span><span style={{ fontWeight:500, color:T.charcoal }}>Up to ${priceMax}</span>
        </div>
      </div>
      <div>
        <h4 style={{ fontSize:11, fontWeight:500, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:12 }}>Type</h4>
        {types.map(t => <label key={t} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", fontSize:14, color:T.charcoal, marginBottom:9 }}><input type="checkbox" checked={selectedTypes.includes(t)} onChange={() => tog(selectedTypes,setSelectedTypes,t)} />{t}</label>)}
      </div>
      <div>
        <h4 style={{ fontSize:11, fontWeight:500, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:12 }}>Min Rating</h4>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {[0,4.5,4.8,4.9].map(r => <button key={r} onClick={() => setMinRating(r)} style={{ padding:"7px 14px", borderRadius:100, border:`1px solid ${minRating===r?T.charcoal:T.sand}`, background: minRating===r?T.charcoal:"transparent", color: minRating===r?T.cream:T.charcoal, fontSize:12, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", transition:"all .2s" }}>{r===0?"Any":`${r}+`}</button>)}
        </div>
      </div>
      <div>
        <h4 style={{ fontSize:11, fontWeight:500, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:12 }}>Amenities</h4>
        {amens.map(a => <label key={a} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", fontSize:14, color:T.charcoal, marginBottom:9 }}><input type="checkbox" checked={selectedAmen.includes(a)} onChange={() => tog(selectedAmen,setSelectedAmen,a)} />{a}</label>)}
      </div>
      <button className="btn-outline" style={{ width:"100%" }} onClick={() => { setPriceMax(700); setSelectedTypes([]); setSelectedAmen([]); setMinRating(0); }}>Reset Filters</button>
    </div>
  );

  return (
    <div style={{ background:T.offwhite, minHeight:"100vh" }}>
      <div style={{ background:T.charcoal, padding:"40px clamp(16px,4vw,48px) 32px" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <p className="section-label" style={{ color:T.earth, marginBottom:10 }}>Discover</p>
          <h1 className="serif" style={{ fontSize:"clamp(28px,6vw,60px)", color:T.cream, fontWeight:300, marginBottom:10 }}>Explore all stays</h1>
          <p style={{ fontSize:14, color:"rgba(245,240,232,.5)" }}>{filtered.length} properties match your criteria</p>
        </div>
      </div>

      <div style={{ maxWidth:1320, margin:"0 auto", padding:"32px clamp(16px,4vw,48px)", display:"flex", gap:24, alignItems:"flex-start" }}>
        {/* Sidebar */}
        <aside className="hide-tab" style={{ width:240, flexShrink:0, background:T.white, borderRadius:20, padding:22, border:`1px solid ${T.sand}`, position:"sticky", top:86 }}>
          <h3 className="serif" style={{ fontSize:19, marginBottom:22, color:T.charcoal }}>Filters</h3>
          <Sidebar />
        </aside>

        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", marginBottom:22, gap:10 }}>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              <button className="show-tab" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background:T.white, border:`1px solid ${T.sand}`, borderRadius:100, padding:"9px 18px", fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                ⚙ Filters{selectedTypes.length+selectedAmen.length>0?` (${selectedTypes.length+selectedAmen.length})`:""}
              </button>
              {selectedTypes.map(t => <span key={t} onClick={() => tog(selectedTypes,setSelectedTypes,t)} style={{ background:T.charcoal, color:T.cream, borderRadius:100, padding:"7px 14px", fontSize:12, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:6 }}>{t} ✕</span>)}
            </div>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <div style={{ display:"flex", gap:3 }}>
                {["grid","list"].map(v => <button key={v} onClick={() => setViewMode(v)} style={{ background: viewMode===v?T.charcoal:T.white, border:`1px solid ${T.sand}`, borderRadius:8, padding:"8px 11px", cursor:"pointer", fontSize:14, color: viewMode===v?T.cream:T.bark, transition:"all .2s" }}>{v==="grid"?"⊞":"≡"}</button>)}
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ background:T.white, border:`1px solid ${T.sand}`, borderRadius:100, padding:"9px 14px", fontSize:13, color:T.charcoal, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                <option value="popular">Most Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price Low→High</option>
                <option value="price-desc">Price High→Low</option>
              </select>
            </div>
          </div>

          {sidebarOpen && <div className="show-tab" style={{ background:T.white, borderRadius:20, padding:22, marginBottom:22, border:`1px solid ${T.sand}` }}><Sidebar /></div>}

          {filtered.length===0 ? (
            <div style={{ textAlign:"center", padding:"80px 0" }}>
              <div style={{ fontSize:52, marginBottom:18 }}>🔍</div>
              <h3 className="serif" style={{ fontSize:30, color:T.charcoal, marginBottom:10 }}>No stays found</h3>
              <p style={{ color:T.bark, marginBottom:22 }}>Try adjusting your filters</p>
              <button className="btn-primary" onClick={() => { setSelectedTypes([]); setSelectedAmen([]); setPriceMax(700); }}>Clear Filters</button>
            </div>
          ) : viewMode==="grid" ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(min(270px,100%), 1fr))", gap:20 }}>
              {filtered.map(l => <Card key={l.id} listing={l} onClick={() => { setSelectedListing(l); setPage("detail"); }} />)}
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {filtered.map(l => (
                <div key={l.id} className="card-hover" onClick={() => { setSelectedListing(l); setPage("detail"); }} style={{ background:T.white, borderRadius:18, border:`1px solid ${T.sand}`, display:"flex", overflow:"hidden", flexWrap:"wrap" }}>
                  <div style={{ width:"clamp(120px,26%,200px)", minHeight:150, flexShrink:0 }}>
                    <LazyImg src={l.image} alt={l.name} style={{ height:150 }} />
                  </div>
                  <div style={{ flex:1, padding:"18px 22px", minWidth:180 }}>
                    <span className="tag" style={{ marginBottom:8, display:"inline-block" }}>{l.tag}</span>
                    <h3 className="serif" style={{ fontSize:21, marginBottom:4, color:T.charcoal }}>{l.name}</h3>
                    <p style={{ fontSize:13, color:T.bark, marginBottom:8 }}>📍 {l.location}</p>
                    <p style={{ fontSize:13, color:T.warm, lineHeight:1.6, marginBottom:14 }}>{l.description.slice(0,90)}…</p>
                    <div style={{ display:"flex", alignItems:"center", gap:18, flexWrap:"wrap" }}>
                      <span className="serif price-accent" style={{ fontSize:21 }}>${l.price}<span style={{ fontSize:12, fontFamily:"'DM Sans',sans-serif", color:T.earth }}>/night</span></span>
                      <Stars rating={l.rating} size={12} />
                      <span style={{ fontSize:12, color:T.bark }}>({l.reviews})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   DETAIL PAGE
═══════════════════════════════════════════════════════════════════ */
const DetailPage = ({ listing, setPage }) => {
  const [nights, setNights] = useState(1);
  const l = listing || LISTINGS[0];
  const [activeImg, setActiveImg] = useState(0);
  const [showAll, setShowAll] = useState(false);
  useReveal();

  const images = [l.image,"https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80","https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80","https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=800&q=80","https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80"];
  const highlightImgs = ["https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80","https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80","https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80","https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80","https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=400&q=80","https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80"];
  const amenIcons = {Pool:"🏊",WiFi:"📶",Kitchen:"🍳","Sea View":"🌊",Fireplace:"🔥","Ski-In/Out":"⛷","Hot Tub":"♨️","Beach Access":"🏖",Vineyard:"🍷","Yoga Deck":"🧘",Garden:"🌿",Desk:"💼"};
  const reviews = [
    {name:"Sophie Laurent",rating:5,date:"March 2025",text:"Absolutely breathtaking. Every detail was considered. We never wanted to leave.",avatar:"SL",color:T.sage},
    {name:"Arun Patel",rating:5,date:"Feb 2025",text:"The most memorable stay of our lives. The views alone were worth every penny.",avatar:"AP",color:T.earth},
    {name:"Hannah Müller",rating:4,date:"Jan 2025",text:"Beautiful property, incredibly well-kept. The host was attentive throughout.",avatar:"HM",color:T.accent},
  ];

  return (
    <div style={{ background:T.cream }}>
      <div style={{ padding:"18px clamp(16px,4vw,48px)", borderBottom:`1px solid ${T.sand}`, background:T.white }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <button onClick={() => setPage("listings")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:8, fontSize:14, color:T.bark, fontFamily:"'DM Sans',sans-serif" }}>← All stays</button>
        </div>
      </div>

      <div style={{ maxWidth:1320, margin:"0 auto", padding:"32px clamp(16px,4vw,48px)" }}>
        {/* Title */}
        <div style={{ marginBottom:22 }}>
          <span className="tag" style={{ marginBottom:10, display:"inline-block" }}>{l.tag}</span>
          <h1 className="serif" style={{ fontSize:"clamp(26px,5vw,54px)", fontWeight:400, color:T.charcoal, lineHeight:1.1, marginBottom:10 }}>{l.name}</h1>
          <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:12, fontSize:14, color:T.bark }}>
            <span>★ <strong style={{ color:T.charcoal }}>{l.rating}</strong> ({l.reviews})</span>
            <span>·</span><span>📍 {l.location}</span>
            <span>·</span><span>{l.type}</span>
          </div>
        </div>

        {/* Gallery grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gridTemplateRows:"clamp(160px,22vw,280px) clamp(160px,22vw,280px)", gap:8, borderRadius:22, overflow:"hidden", marginBottom:40 }}>
          <div style={{ gridRow:"1/3", position:"relative", cursor:"pointer" }} onClick={() => setActiveImg(0)}>
            <LazyImg src={images[activeImg]} alt="Main" style={{ height:"100%" }} />
            <div style={{ position:"absolute", bottom:12, right:12, background:"rgba(253,250,245,.92)", borderRadius:100, padding:"5px 14px", fontSize:12, fontWeight:500, color:T.charcoal }}>📷 All photos</div>
          </div>
          {images.slice(1,5).map((img,i) => (
            <div key={i} onClick={() => setActiveImg(i+1)} className="img-hover overflow-hidden" style={{ position:"relative", cursor:"pointer" }}>
              <LazyImg src={img} alt={`View ${i+2}`} style={{ height:"100%" }} />
              {i===3 && <div style={{ position:"absolute", inset:0, background:"rgba(44,44,42,.45)", display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ color:T.cream, fontSize:13, fontWeight:500, background:"rgba(44,44,42,.6)", padding:"7px 14px", borderRadius:100 }}>+12 photos</span></div>}
            </div>
          ))}
        </div>

        {/* Thumb strip */}
        <div style={{ display:"flex", gap:8, marginBottom:40, overflowX:"auto" }} className="no-scrollbar">
          {images.map((img,i) => (
            <div key={i} onClick={() => setActiveImg(i)} style={{ flexShrink:0, width:76, height:56, borderRadius:10, overflow:"hidden", cursor:"pointer", border: activeImg===i?`2.5px solid ${T.charcoal}`:"2.5px solid transparent", transition:"border .2s" }}>
              <LazyImg src={img} alt="" style={{ height:"100%" }} />
            </div>
          ))}
        </div>

        {/* Content + Panel */}
        <div style={{ display:"flex", gap:44, alignItems:"flex-start", flexWrap:"wrap" }}>
          <div style={{ flex:"1 1 440px", minWidth:0 }}>
            {/* Quick stats */}
            <div style={{ display:"flex", flexWrap:"wrap", gap:18, padding:"22px 0", borderBottom:`1px solid ${T.sand}`, marginBottom:28 }}>
              {[["🛏",`${l.beds} bedrooms`],["🚿",`${l.baths} bathrooms`],["👤",`Up to ${l.guests} guests`]].map(([icon,label]) => (
                <div key={label} style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <span style={{ fontSize:22 }}>{icon}</span>
                  <span style={{ fontSize:14, color:T.charcoal }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div style={{ marginBottom:36 }}>
              <h2 className="serif" style={{ fontSize:25, fontWeight:400, marginBottom:14, color:T.charcoal }}>About this stay</h2>
              <p style={{ fontSize:15, lineHeight:1.85, color:T.warm }}>{l.description}</p>
              {!showAll
                ? <button onClick={() => setShowAll(true)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, fontWeight:500, color:T.charcoal, marginTop:12, textDecoration:"underline", fontFamily:"'DM Sans',sans-serif" }}>Read more</button>
                : <p style={{ fontSize:15, lineHeight:1.85, color:T.warm, marginTop:14 }}>This property is personally vetted by StayNest's editorial team. Every stay meets strict criteria — from linens and kitchen equipment to host responsiveness and surrounding environment.</p>}
            </div>

            {/* Amenities */}
            <div style={{ marginBottom:36 }}>
              <h2 className="serif" style={{ fontSize:25, fontWeight:400, marginBottom:18, color:T.charcoal }}>What's included</h2>
              <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                {l.amenities.map(a => <div key={a} className="amenity-chip"><span>{amenIcons[a]||"✓"}</span><span>{a}</span></div>)}
              </div>
            </div>

            {/* Highlights grid */}
            <div style={{ marginBottom:36 }}>
              <h2 className="serif" style={{ fontSize:25, fontWeight:400, marginBottom:18, color:T.charcoal }}>Property highlights</h2>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:8 }}>
                {highlightImgs.map((img,i) => (
                  <div key={i} className="img-hover overflow-hidden" style={{ borderRadius:12, height:100 }}>
                    <LazyImg src={img} alt={`Highlight ${i+1}`} style={{ height:"100%" }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div style={{ marginBottom:36 }}>
              <h2 className="serif" style={{ fontSize:25, fontWeight:400, marginBottom:18, color:T.charcoal }}>Location</h2>
              <div style={{ height:240, borderRadius:18, overflow:"hidden", background:`linear-gradient(135deg,${T.mist},${T.sage},${T.forest})`, display:"flex", alignItems:"center", justifyContent:"center", border:`1px solid ${T.sand}`, position:"relative" }}>
                <svg width="100%" height="100%" style={{ position:"absolute", inset:0, opacity:.2 }}>
                  {[...Array(9)].map((_,i) => <line key={i} x1={i*80} y1="0" x2={i*80} y2="300" stroke={T.forest} strokeWidth={0.5} />)}
                  {[...Array(7)].map((_,i) => <line key={i} x1="0" y1={i*40} x2="100%" y2={i*40} stroke={T.forest} strokeWidth={0.5} />)}
                </svg>
                <div style={{ background:T.accent, width:42, height:42, borderRadius:"50% 50% 50% 0", transform:"rotate(-45deg)", boxShadow:"0 6px 18px rgba(0,0,0,.35)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ transform:"rotate(45deg)", color:T.white, fontSize:18 }}>📍</div>
                </div>
                <div style={{ position:"absolute", bottom:14, left:14, background:"rgba(253,250,245,.92)", borderRadius:10, padding:"7px 14px", fontSize:13, color:T.charcoal, fontWeight:500 }}>📍 {l.location}</div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:24, flexWrap:"wrap" }}>
                <h2 className="serif" style={{ fontSize:25, fontWeight:400, color:T.charcoal }}>Guest reviews</h2>
                <div className="rating-badge" style={{ fontSize:13, padding:"6px 14px" }}>★ {l.rating} · {l.reviews}</div>
              </div>
              {reviews.map((r,i) => (
                <div key={i} style={{ paddingBottom:22, borderBottom: i<reviews.length-1?`1px solid ${T.sand}`:"none", marginBottom: i<reviews.length-1?22:0 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:11, marginBottom:10 }}>
                    <div style={{ width:40, height:40, borderRadius:"50%", background:r.color, color:T.white, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:500 }}>{r.avatar}</div>
                    <div><p style={{ fontSize:14, fontWeight:500, color:T.charcoal }}>{r.name}</p><p style={{ fontSize:12, color:T.bark }}>{r.date}</p></div>
                    <div style={{ marginLeft:"auto" }}><Stars rating={r.rating} size={12} /></div>
                  </div>
                  <p style={{ fontSize:14, lineHeight:1.8, color:T.warm }}>{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Booking panel */}
          <div style={{ flex:"0 0 350px", minWidth:270 }}>
            <div style={{ background:T.white, borderRadius:22, border:`1px solid ${T.sand}`, padding:28, position:"sticky", top:86, boxShadow:"0 12px 40px rgba(44,44,42,.1)" }}>
              <div style={{ marginBottom:20 }}>
                <span className="serif price-accent" style={{ fontSize:36 }}>${l.price}</span>
                <span style={{ fontSize:14, color:T.bark }}> / night</span>
                <div style={{ marginTop:5 }}><Stars rating={l.rating} size={12} /><span style={{ fontSize:12, color:T.bark, marginLeft:6 }}>({l.reviews})</span></div>
              </div>
              <div style={{ border:`1px solid ${T.sand}`, borderRadius:14, overflow:"hidden", marginBottom:14 }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", borderBottom:`1px solid ${T.sand}` }}>
                  <div style={{ padding:"11px 13px", borderRight:`1px solid ${T.sand}` }}>
                    <label style={{ display:"block", fontSize:10, letterSpacing:1.5, textTransform:"uppercase", color:T.earth, marginBottom:4 }}>Check In</label>
                    <input type="date" style={{ background:"none", fontSize:12, color:T.charcoal, fontFamily:"'DM Sans',sans-serif", width:"100%", border:"none" }} />
                  </div>
                  <div style={{ padding:"11px 13px" }}>
                    <label style={{ display:"block", fontSize:10, letterSpacing:1.5, textTransform:"uppercase", color:T.earth, marginBottom:4 }}>Check Out</label>
                    <input type="date" style={{ background:"none", fontSize:12, color:T.charcoal, fontFamily:"'DM Sans',sans-serif", width:"100%", border:"none" }} />
                  </div>
                </div>
                <div style={{ padding:"11px 13px" }}>
                  <label style={{ display:"block", fontSize:10, letterSpacing:1.5, textTransform:"uppercase", color:T.earth, marginBottom:4 }}>Guests</label>
                  <select style={{ background:"none", fontSize:13, color:T.charcoal, fontFamily:"'DM Sans',sans-serif", width:"100%", cursor:"pointer", border:"none" }}>
                    {[1,2,3,4,5,6].map(n => <option key={n}>{n} guest{n>1?"s":""}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ background:T.beige, borderRadius:12, padding:"14px 18px", marginBottom:18, display:"flex", flexDirection:"column", gap:9 }}>
                {[[`$${l.price} × 5 nights`,`$${l.price*5}`],["Cleaning fee","$85"],["Service fee","$62"]].map(([lbl,val]) => (
                  <div key={lbl} style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:T.warm }}><span>{lbl}</span><span>{val}</span></div>
                ))}
                <div className="divider" />
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:500, color:T.charcoal }}><span>Total</span><span>${l.price*5+85+62}</span></div>
              </div>
              <button className="btn-primary" style={{ width:"100%", padding:15, fontSize:15 }} onClick={() => setPage("booking")}>Reserve Now</button>
              <p style={{ fontSize:12, color:T.earth, textAlign:"center", marginTop:10 }}>You won't be charged yet</p>
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   BOOKING PAGE
═══════════════════════════════════════════════════════════════════ */
const BookingPage = ({ listing, setPage }) => {
  const l = listing || LISTINGS[0];
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ firstName:"",lastName:"",email:"",phone:"",cardName:"",cardNumber:"",expiry:"",cvv:"",checkin:"",checkout:"",guests:"2" });
  const upd = (k,v) => setForm(f => ({...f,[k]:v}));

  const Field = ({ label, field, placeholder, type="text", half }) => (
    <div style={{ flex: half?"1 1 calc(50% - 8px)":"1 1 100%" }}>
      <label style={{ display:"block", fontSize:11, letterSpacing:1.2, textTransform:"uppercase", color:T.earth, marginBottom:6 }}>{label}</label>
      <input type={type} value={form[field]} onChange={e => upd(field,e.target.value)} placeholder={placeholder}
        style={{ width:"100%", background:T.white, border:`1.5px solid ${T.sand}`, borderRadius:12, padding:"12px 15px", fontSize:14, color:T.charcoal, fontFamily:"'DM Sans',sans-serif", transition:"border-color .2s" }}
        onFocus={e => e.target.style.borderColor=T.forest}
        onBlur={e => e.target.style.borderColor=T.sand} />
    </div>
  );

  return (
    <div style={{ background:T.offwhite, minHeight:"100vh" }}>
      <div style={{ background:T.charcoal, padding:"40px clamp(16px,4vw,48px) 32px" }}>
        <div style={{ maxWidth:1320, margin:"0 auto" }}>
          <button onClick={() => setPage("detail")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:"rgba(245,240,232,.5)", fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>← Back to property</button>
          <h1 className="serif" style={{ fontSize:"clamp(26px,5vw,50px)", color:T.cream, fontWeight:300 }}>Confirm your booking</h1>
        </div>
      </div>

      <div style={{ maxWidth:1320, margin:"0 auto", padding:"40px clamp(16px,4vw,48px)", display:"flex", gap:32, flexWrap:"wrap", alignItems:"flex-start" }}>
        <div style={{ flex:"1 1 420px", minWidth:0 }}>
          {/* Steps */}
          <div style={{ display:"flex", gap:3, marginBottom:32, background:T.white, border:`1px solid ${T.sand}`, borderRadius:100, padding:4 }}>
            {[["1","Guest Details"],["2","Payment"],["3","Confirm"]].map(([n,label],i) => (
              <button key={n} onClick={() => setStep(i+1)} style={{ flex:1, padding:"10px 6px", background: step===i+1?T.charcoal:"transparent", color: step===i+1?T.cream:T.bark, border:"none", borderRadius:100, cursor:"pointer", fontSize:"clamp(10px,1.4vw,13px)", fontFamily:"'DM Sans',sans-serif", fontWeight: step===i+1?500:400, transition:"all .2s", whiteSpace:"nowrap" }}>
                {n}. {label}
              </button>
            ))}
          </div>

          {step===1 && (
            <div style={{ background:T.white, borderRadius:20, padding:"clamp(20px,4vw,34px)", border:`1px solid ${T.sand}` }}>
              <h2 className="serif" style={{ fontSize:25, marginBottom:26, color:T.charcoal }}>Who's staying?</h2>
              <div style={{ display:"flex", flexWrap:"wrap", gap:14 }}>
                <Field label="First Name" field="firstName" placeholder="Emma" half />
                <Field label="Last Name" field="lastName" placeholder="Wilson" half />
                <Field label="Email" field="email" placeholder="emma@example.com" type="email" />
                <Field label="Phone" field="phone" placeholder="+1 (555) 000-0000" type="tel" />
                <div style={{ flex:"1 1 calc(50% - 7px)" }}>
                  <label style={{ display:"block", fontSize:11, letterSpacing:1.2, textTransform:"uppercase", color:T.earth, marginBottom:6 }}>Check In</label>
                  <input type="date" value={form.checkin} onChange={e => upd("checkin",e.target.value)} style={{ width:"100%", background:T.white, border:`1.5px solid ${T.sand}`, borderRadius:12, padding:"12px 15px", fontSize:14, color:T.charcoal, fontFamily:"'DM Sans',sans-serif" }} />
                </div>
                <div style={{ flex:"1 1 calc(50% - 7px)" }}>
                  <label style={{ display:"block", fontSize:11, letterSpacing:1.2, textTransform:"uppercase", color:T.earth, marginBottom:6 }}>Check Out</label>
                  <input type="date" value={form.checkout} onChange={e => upd("checkout",e.target.value)} style={{ width:"100%", background:T.white, border:`1.5px solid ${T.sand}`, borderRadius:12, padding:"12px 15px", fontSize:14, color:T.charcoal, fontFamily:"'DM Sans',sans-serif" }} />
                </div>
                <div style={{ flex:"1 1 100%" }}>
                  <label style={{ display:"block", fontSize:11, letterSpacing:1.2, textTransform:"uppercase", color:T.earth, marginBottom:6 }}>Guests</label>
                  <select value={form.guests} onChange={e => upd("guests",e.target.value)} style={{ width:"100%", background:T.white, border:`1.5px solid ${T.sand}`, borderRadius:12, padding:"12px 15px", fontSize:14, color:T.charcoal, fontFamily:"'DM Sans',sans-serif" }}>
                    {[1,2,3,4,5,6].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <button className="btn-primary" style={{ marginTop:26, width:"100%", padding:15, fontSize:15 }} onClick={() => setStep(2)}>Continue to Payment →</button>
            </div>
          )}

          {step===2 && (
            <div style={{ background:T.white, borderRadius:20, padding:"clamp(20px,4vw,34px)", border:`1px solid ${T.sand}` }}>
              <h2 className="serif" style={{ fontSize:25, marginBottom:8, color:T.charcoal }}>Secure payment</h2>
              <p style={{ fontSize:13, color:T.bark, marginBottom:22 }}>🔒 Encrypted & secure checkout</p>
              <div style={{ display:"flex", gap:8, marginBottom:22, flexWrap:"wrap" }}>
                {["💳 Visa","💳 MC","💳 Amex","🍎 Pay","🅿 PayPal"].map(c => <div key={c} style={{ background:T.beige, borderRadius:10, padding:"7px 13px", fontSize:12, color:T.warm }}>{c}</div>)}
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:14 }}>
                <Field label="Cardholder Name" field="cardName" placeholder="Emma Wilson" />
                <Field label="Card Number" field="cardNumber" placeholder="1234 5678 9012 3456" />
                <Field label="Expiry" field="expiry" placeholder="MM / YY" half />
                <Field label="CVV" field="cvv" placeholder="123" half />
              </div>
              <div style={{ background:T.beige, borderRadius:12, padding:"14px 18px", marginTop:22, display:"flex", flexDirection:"column", gap:9 }}>
                {[[`$${l.price} × 5 nights`,`$${l.price*5}`],["Cleaning fee","$85"],["Service fee","$62"]].map(([lbl,val]) => (
                  <div key={lbl} style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:T.warm }}><span>{lbl}</span><span>{val}</span></div>
                ))}
                <div className="divider" />
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:500, color:T.charcoal }}><span>Total</span><span>${l.price*5+85+62}</span></div>
              </div>
              <div style={{ display:"flex", gap:10, marginTop:22 }}>
                <button className="btn-outline" style={{ flex:1 }} onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" style={{ flex:2, padding:15 }} onClick={() => setStep(3)}>Review →</button>
              </div>
            </div>
          )}

          {step===3 && (
            <div style={{ background:T.white, borderRadius:20, padding:"clamp(24px,4vw,40px)", border:`1px solid ${T.sand}`, textAlign:"center" }}>
              <div style={{ width:72, height:72, borderRadius:"50%", background:T.forest, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 22px", fontSize:32, animation:"pulse 1.5s ease-in-out 3" }}>✓</div>
              <h2 className="serif" style={{ fontSize:34, fontWeight:400, color:T.charcoal, marginBottom:10 }}>You're all set!</h2>
              <p style={{ fontSize:15, color:T.warm, lineHeight:1.7, maxWidth:360, margin:"0 auto 28px" }}>Your booking at <strong>{l.name}</strong> is confirmed. Check your inbox for the full itinerary.</p>
              <div style={{ background:T.beige, borderRadius:16, padding:"20px 26px", marginBottom:26, textAlign:"left" }}>
                <p style={{ fontSize:11, letterSpacing:1.8, textTransform:"uppercase", color:T.earth, marginBottom:14 }}>Booking Summary</p>
                {[["Property",l.name],["Location",l.location],["Dates","5 nights"],["Total",`$${l.price*5+85+62}`],["Ref #","SN-2025-04872"]].map(([k,v]) => (
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:14, marginBottom:9 }}>
                    <span style={{ color:T.bark }}>{k}</span><span style={{ fontWeight:500, color:T.charcoal }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <button className="btn-outline" style={{ flex:1 }} onClick={() => setPage("home")}>Home</button>
                <button className="btn-primary" style={{ flex:1, padding:14 }}>Itinerary</button>
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div style={{ flex:"0 0 290px", minWidth:250 }}>
          <div style={{ background:T.white, borderRadius:20, border:`1px solid ${T.sand}`, overflow:"hidden", position:"sticky", top:86 }}>
            <div style={{ height:170, position:"relative" }}><LazyImg src={l.image} alt={l.name} style={{ height:"100%" }} /></div>
            <div style={{ padding:"20px 22px" }}>
              <span className="tag" style={{ marginBottom:8, display:"inline-block" }}>{l.type}</span>
              <h3 className="serif" style={{ fontSize:20, color:T.charcoal, marginBottom:4 }}>{l.name}</h3>
              <p style={{ fontSize:13, color:T.bark, marginBottom:12 }}>📍 {l.location}</p>
              <Stars rating={l.rating} size={12} /><span style={{ fontSize:12, color:T.bark, marginLeft:6 }}>({l.reviews})</span>
              <div className="divider" style={{ margin:"14px 0" }} />
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:13, color:T.bark }}>from</span>
                <span className="serif price-accent" style={{ fontSize:24 }}>${l.price}<span style={{ fontSize:12, fontFamily:"'DM Sans',sans-serif", color:T.earth }}>/night</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer setPage={setPage} />
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════════════════════════════ */
const Footer = ({ setPage }) => (
  <footer style={{ background:T.charcoal, color:T.cream, padding:"56px clamp(16px,4vw,48px) 26px" }}>
    <div style={{ maxWidth:1320, margin:"0 auto" }}>
      {/* Newsletter */}
      <div style={{ background:"rgba(245,240,232,.07)", borderRadius:18, padding:"28px clamp(18px,3vw,36px)", marginBottom:48, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:22, border:"1px solid rgba(245,240,232,.1)" }}>
        <div>
          <h3 className="serif" style={{ fontSize:24, fontWeight:400, color:T.cream, marginBottom:5 }}>Stay in the loop</h3>
          <p style={{ fontSize:13, color:"rgba(245,240,232,.5)" }}>New destinations, exclusive offers, and insider guides.</p>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          <input type="email" placeholder="your@email.com" style={{ background:"rgba(245,240,232,.1)", border:"1px solid rgba(245,240,232,.2)", borderRadius:100, padding:"11px 18px", fontSize:14, color:T.cream, fontFamily:"'DM Sans',sans-serif", minWidth:200 }} />
          <button className="btn-primary" style={{ background:T.earth }}>Subscribe</button>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(160px, 1fr))", gap:32, marginBottom:46 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:16 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:T.forest, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ color:T.cream, fontSize:16, fontFamily:"'Cormorant Garamond',serif", fontWeight:600 }}>S</span>
            </div>
            <span className="serif" style={{ fontSize:20, fontWeight:600, color:T.cream }}>StayNest</span>
          </div>
          <p style={{ fontSize:13, color:"rgba(245,240,232,.45)", lineHeight:1.7, maxWidth:190 }}>Curating extraordinary stays in the world's most beautiful corners.</p>
          <div style={{ display:"flex", gap:8, marginTop:16 }}>
            {["𝕏","in","📷","📘"].map(s => (
              <div key={s} style={{ width:32, height:32, borderRadius:8, background:"rgba(245,240,232,.08)", border:"1px solid rgba(245,240,232,.1)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:12, transition:"background .2s" }}
                onMouseEnter={e => e.currentTarget.style.background="rgba(245,240,232,.18)"}
                onMouseLeave={e => e.currentTarget.style.background="rgba(245,240,232,.08)"}>{s}</div>
            ))}
          </div>
        </div>
        {[
          ["Explore",["All Stays","Villas","Beach Homes","Eco Retreats","Workation Spaces"]],
          ["Company",["About Us","How it Works","Careers","Press","Sustainability"]],
          ["Support",["Help Centre","Cancellation","Safety","Contact Us","Trust & Safety"]],
        ].map(([heading,links]) => (
          <div key={heading}>
            <h4 style={{ fontSize:10, letterSpacing:2, textTransform:"uppercase", color:T.earth, marginBottom:16 }}>{heading}</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {links.map(link => (
                <button key={link} onClick={() => setPage("listings")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:"rgba(245,240,232,.45)", textAlign:"left", fontFamily:"'DM Sans',sans-serif", transition:"color .2s", padding:0 }}
                  onMouseEnter={e => e.currentTarget.style.color=T.cream}
                  onMouseLeave={e => e.currentTarget.style.color="rgba(245,240,232,.45)"}>
                  {link}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ borderTop:"1px solid rgba(245,240,232,.08)", paddingTop:22, display:"flex", flexWrap:"wrap", justifyContent:"space-between", gap:12, fontSize:12, color:"rgba(245,240,232,.3)" }}>
        <p>© 2025 StayNest, Inc. All rights reserved.</p>
        <div style={{ display:"flex", gap:18, flexWrap:"wrap" }}>
          {["Privacy Policy","Terms of Service","Cookie Settings"].map(l => (
            <span key={l} style={{ cursor:"pointer" }}
              onMouseEnter={e => e.currentTarget.style.color="rgba(245,240,232,.65)"}
              onMouseLeave={e => e.currentTarget.style.color="rgba(245,240,232,.3)"}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

/* ═══════════════════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [listing, setListing] = useState(null);
  const [dark, setDark] = useState(false);

  useEffect(() => { window.scrollTo({ top:0, behavior:"smooth" }); }, [page]);

  return (
    <>
      <GlobalStyle />
      <div style={{ minHeight:"100vh", background: dark?"#1A1915":T.cream, color: dark?T.beige:T.charcoal, filter: dark?"brightness(0.85) saturate(0.85)":"none", transition:"filter .35s ease" }}>
        <Navbar page={page} setPage={setPage} darkMode={dark} setDarkMode={setDark} />
        <main>
          {page==="home" && <HomePage setPage={setPage} setSelectedListing={setListing} />}
          {page==="listings" && <ListingsPage setPage={setPage} setSelectedListing={setListing} />}
          {page==="detail" && <DetailPage listing={listing||LISTINGS[0]} setPage={setPage} />}
          {page==="booking" && <BookingPage listing={listing||LISTINGS[0]} setPage={setPage} />}
        </main>
      </div>
    </>
  );
}

/* ── Navbar (reused from above, defined here so it can reference T) ── */
function Navbar({ page, setPage, darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const onHome = page==="home";
  const transparent = onHome && !scrolled;
  const navBg = transparent ? "transparent" : "rgba(253,250,245,.96)";
  const navBorder = transparent ? "1px solid transparent" : `1px solid ${T.sand}`;
  const txt = transparent ? T.cream : T.charcoal;
  const mutedTxt = transparent ? "rgba(245,240,232,.72)" : T.bark;

  return (
    <nav className="sticky-top" style={{ background:navBg, backdropFilter: transparent?"none":"blur(20px)", WebkitBackdropFilter: transparent?"none":"blur(20px)", borderBottom:navBorder, transition:"all .35s ease" }}>
      <div style={{ maxWidth:1320, margin:"0 auto", padding:"0 clamp(16px,4vw,48px)", display:"flex", alignItems:"center", justifyContent:"space-between", height:72 }}>
        <button onClick={() => setPage("home")} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:9 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:T.forest, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <span style={{ color:T.cream, fontSize:17, fontFamily:"'Cormorant Garamond',serif", fontWeight:600 }}>S</span>
          </div>
          <span className="serif" style={{ fontSize:21, fontWeight:600, letterSpacing:.5, color:txt, transition:"color .35s" }}>StayNest</span>
        </button>

        <div className="hide-tab" style={{ display:"flex", alignItems:"center", gap:28 }}>
          {[["home","Home"],["listings","Explore"],["detail","A Stay"],["booking","Book Now"]].map(([p,label]) => (
            <button key={p} onClick={() => setPage(p)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, color: page===p?txt:mutedTxt, fontWeight: page===p?500:400, borderBottom: page===p?`1.5px solid ${txt}`:"1.5px solid transparent", paddingBottom:2, transition:"all .2s ease" }}>{label}</button>
          ))}
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          <button onClick={() => setDarkMode(!darkMode)} style={{ background: transparent?"rgba(255,255,255,.15)":T.beige, border:"none", borderRadius:100, padding:"7px 12px", cursor:"pointer", fontSize:15, transition:"background .2s" }}>{darkMode?"☀️":"🌙"}</button>
          <button className="btn-primary hide-tab" style={{ padding:"9px 20px", fontSize:13, background: transparent?"rgba(255,255,255,.2)":T.charcoal, border: transparent?"1.5px solid rgba(255,255,255,.4)":"none" }}>List Your Space</button>
          <button className="show-tab" onClick={() => setMenu(!menu)} style={{ background:"none", border:`1px solid ${transparent?"rgba(255,255,255,.4)":T.sand}`, borderRadius:8, padding:"5px 10px", cursor:"pointer", fontSize:18, color:txt, transition:"all .2s" }}>{menu?"✕":"☰"}</button>
        </div>
      </div>

      {menu && (
        <div style={{ background:T.cream, borderTop:`1px solid ${T.sand}`, padding:"18px clamp(16px,4vw,48px) 24px" }}>
          {[["home","🏠 Home"],["listings","🔍 Explore"],["detail","🏡 A Stay"],["booking","📅 Book"]].map(([p,label]) => (
            <button key={p} onClick={() => { setPage(p); setMenu(false); }} style={{ display:"block", width:"100%", background: page===p?T.beige:"none", border:"none", cursor:"pointer", fontSize:15, color:T.charcoal, textAlign:"left", padding:"12px 14px", borderRadius:10, marginBottom:3, fontFamily:"'DM Sans',sans-serif", fontWeight: page===p?500:400 }}>{label}</button>
          ))}
          <button className="btn-primary" style={{ width:"100%", marginTop:10, padding:13 }}>List Your Space</button>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <>
      <GlobalStyle />
      <HomePage />
    </>
  );
}
