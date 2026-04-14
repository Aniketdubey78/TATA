import { motion } from "framer-motion";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import { Stars } from "../components/Helper";  





function HomePage() {
    const navigate = useNavigate();
  const stats = [
    { v: "12,450+", l: "Vehicles Serviced", i: "🚗" },
    { v: "24", l: "Expert Technicians", i: "👷" },
    { v: "180+", l: "Fleet Clients", i: "🏢" },
    { v: "15+", l: "Years of Trust", i: "⭐" },
  ];
  const trust = [
    { icon: "🏆", title: "Award-Winning Service", desc: "Recognised by Delhi Automobile Association 3 years running for excellence in commercial vehicle care." },
    { icon: "🔍", title: "100-Point Inspection", desc: "Every vehicle goes through our rigorous checklist. No shortcuts, no hidden charges — ever." },
    { icon: "⚡", title: "Same-Day Turnaround", desc: "Most services completed within the day. We know your truck is your livelihood — downtime costs you money." },
    { icon: "🛡", title: "Certified Technicians", desc: "All our mechanics are OEM-certified and trained on the latest diesel and electric commercial vehicle tech." },
    { icon: "💰", title: "Transparent Pricing", desc: "You see the full quote before we touch your vehicle. Zero surprise charges at pickup." },
    { icon: "📱", title: "Live Updates via WhatsApp", desc: "Get real-time status updates on your service directly on WhatsApp — no need to call us." },
  ];
  const reviews = [
    { name: "Rajesh Gupta", company: "Gupta Logistics", rating: 5, text: "We service our entire 18-truck fleet here. Best in Delhi — fast, honest, and they actually know trucks.", vehicle: "Fleet of 18 trucks" },
    { name: "Priya Sharma", company: "", rating: 5, text: "Brought my Innova for AC service. Done in 2 hours, price was exactly as quoted. Will come again!", vehicle: "Toyota Innova" },
    { name: "Anand Exports", company: "Anand Export House", rating: 4, text: "Very professional fleet service. Our 30-vehicle operation runs smoother now. Good work team.", vehicle: "Mixed fleet, 30 vehicles" },
    { name: "Sunil Mehta", company: "", rating: 5, text: "Engine tune-up done perfectly. Truck is running like new. Ramesh sir is a genius mechanic.", vehicle: "Tata LPT 1618" },
  ];
  const GALLERY = [
  { id: 1, title: "Heavy Truck Engine Overhaul", type: "Engine", rating: 5, reviews: 42, emoji: "🔩" },
  { id: 2, title: "Fleet Brake Service — 12 Trucks", type: "Brake", rating: 5, reviews: 28, emoji: "🛑" },
  { id: 3, title: "Commercial AC Repair", type: "AC", rating: 4, reviews: 35, emoji: "❄" },
  { id: 4, title: "Tyre Rotation & Alignment", type: "Tyre", rating: 5, reviews: 61, emoji: "🔄" },
  { id: 5, title: "Full Diagnostic Scan", type: "Inspection", rating: 4, reviews: 19, emoji: "🔍" },
  { id: 6, title: "Battery Replacement Drive", type: "Electrical", rating: 5, reviews: 33, emoji: "🔋" },
];
 
  return (
    <div className="bg-zinc-950 min-h-screen">
      {/* ── PROMO BANNER ─────────────────────────────────── */}
      <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-zinc-950 text-center py-3 px-4">
        <p className="font-bold text-sm tracking-wide">
          🎉 MONSOON SPECIAL — 20% OFF on Full Inspection + Free Battery Check &nbsp;·&nbsp;
          <span className="underline cursor-pointer" onClick={() => {}}>Book before Jan 31 →</span>
          &nbsp;·&nbsp; Call: +91 98765 43210
        </p>
      </motion.div>
 
      {/* ── HERO ─────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 px-6 py-20 text-center">
        <div className="absolute inset-0 opacity-5 text-[300px] select-none pointer-events-none flex items-center justify-center">🚛</div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="inline-block bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-widest px-4 py-1.5 rounded-full mb-6 uppercase">
            🔧 Professional Auto & Truck Service — Delhi
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4">
            Your Truck & Car<br /><span className="text-amber-400">Deserve the Best</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
            From a single car service to managing a fleet of 50+ trucks — we've got you. Fast, reliable, and transparent.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/book-now')}
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-8 py-4 rounded-xl text-base transition-colors cursor-pointer">
              Book a Service →
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={() => navigate('/fleet-booking')}
              className="border-2 border-amber-500 text-amber-400 hover:bg-amber-500/10 font-bold px-8 py-4 rounded-xl text-base transition-colors cursor-pointer">
              Fleet Booking 🚛
            </motion.button>
          </div>
        </motion.div>
      </div>
 
      {/* ── STATS ─────────────────────────────────────────── */}
      <div className="bg-zinc-900 border-y border-zinc-800 py-8 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="text-3xl mb-2">{s.i}</div>
              <div className="text-amber-400 text-2xl font-black">{s.v}</div>
              <div className="text-zinc-500 text-xs mt-1">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
 
      {/* ── WHY TRUST US ──────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Why Choose Us</span>
          <h2 className="text-white text-3xl font-black mt-2">Why 12,000+ Customers Trust TruckPro</h2>
          <p className="text-zinc-500 mt-2 text-sm">We're not just a service center — we're your vehicle's long-term partner</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {trust.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/30 transition-colors">
              <div className="text-3xl mb-3">{t.icon}</div>
              <h3 className="text-white font-bold text-base mb-2">{t.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
 
      {/* ── OUR WORK GALLERY ──────────────────────────────── */}
      <div className="bg-zinc-900 border-y border-zinc-800 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Our Work</span>
            <h2 className="text-white text-3xl font-black mt-2">Real Services. Real Results.</h2>
            <p className="text-zinc-500 mt-2 text-sm">Photos and ratings from our recent jobs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map((g, i) => (
              <motion.div key={g.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.03 }} className="bg-zinc-800 rounded-2xl overflow-hidden cursor-pointer group">
                <div className="h-36 bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center relative">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{g.emoji}</span>
                  <div className="absolute top-2 right-2 bg-zinc-950/80 text-amber-400 text-xs font-bold px-2 py-1 rounded-lg">{g.type}</div>
                </div>
                <div className="p-3">
                  <p className="text-white text-sm font-semibold leading-tight mb-1">{g.title}</p>
                  <div className="flex items-center justify-between">
                    <Stars n={g.rating} />
                    <span className="text-zinc-500 text-xs">{g.reviews} reviews</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
 
      {/* ── CUSTOMER REVIEWS ──────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Reviews</span>
          <h2 className="text-white text-3xl font-black mt-2">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <Stars n={r.rating} />
              <p className="text-zinc-300 text-sm leading-relaxed mt-2 mb-4">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 font-black text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{r.name}{r.company && <span className="text-zinc-500 font-normal"> · {r.company}</span>}</p>
                  <p className="text-zinc-600 text-xs">{r.vehicle}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
 
      {/* ── FLEET CTA ─────────────────────────────────────── */}
      <div className="mx-6 mb-4 max-w-5xl md:mx-auto bg-gradient-to-r from-amber-800 to-amber-600 rounded-2xl p-10 text-center">
        <h2 className="text-amber-100 text-3xl font-black mb-3">Running a Fleet?</h2>
        <p className="text-amber-200 mb-6 text-sm">Special bulk pricing · Dedicated account manager · Priority scheduling</p>
        <motion.button whileHover={{ scale: 1.04 }} onClick={() => navigate('/fleet-booking')}
          className="bg-amber-100 text-amber-800 font-black px-8 py-3 rounded-xl cursor-pointer hover:bg-white transition-colors">
          Get Fleet Quote →
        </motion.button>
      </div>
 
      <Footer addToast={() => {}} />
    </div>
  );
}


export default HomePage;