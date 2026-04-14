import {react, useState } from "react";
import { motion } from "framer-motion";



function Footer({ addToast }) {
  const [suggestion, setSuggestion] = useState({ name: "", email: "", area: "Booking Process", msg: "" });
  const [sent, setSent] = useState(false);
  const u = (k, v) => setSuggestion(p => ({ ...p, [k]: v }));
  const submit = () => { if (!suggestion.msg) return; addToast({ type: "success", message: "Thanks for your feedback! We'll improve it." }); setSent(true); };
  const inp = "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500";
 
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-16">
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-lg">🚛</div>
            <div>
              <div className="text-amber-400 font-black text-base">TruckPro</div>
              <div className="text-zinc-600 text-[10px] tracking-widest">SERVICE CENTER</div>
            </div>
          </div>
          <p className="text-zinc-500 text-sm leading-relaxed mb-4">Delhi's most trusted truck & automobile service center. Professional, transparent, and on time.</p>
          <div className="space-y-1 text-sm text-zinc-400">
            <div>📍 Plot 42, Industrial Area, Phase 2, Delhi — 110044</div>
            <div>📞 +91 98765 43210</div>
            <div>✉ service@truckpro.in</div>
            <div>🕐 Mon–Sat: 8am – 7pm</div>
          </div>
        </div>
 
        {/* Quick links */}
        <div>
          <h4 className="text-zinc-200 font-bold text-sm mb-4 uppercase tracking-widest">Quick Links</h4>
          <div className="grid grid-cols-2 gap-2">
            {["Home", "Services", "Book Now", "Fleet Booking", "Admin Panel", "Contact Us"].map(l => (
              <span key={l} className="text-zinc-500 hover:text-amber-400 text-sm cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
          <h4 className="text-zinc-200 font-bold text-sm mt-6 mb-3 uppercase tracking-widest">Our Services</h4>
          {["Oil Change", "Engine Tune-Up", "Brake Service", "AC Service", "Tyre Rotation"].map(s => (
            <div key={s} className="text-zinc-500 text-sm py-0.5">• {s}</div>
          ))}
        </div>
 
        {/* Suggestion form */}
        <div>
          <h4 className="text-zinc-200 font-bold text-sm mb-1 uppercase tracking-widest">Tell Us What to Improve</h4>
          <p className="text-zinc-600 text-xs mb-4">Which part didn't feel right? We want to make it perfect.</p>
          {sent ? (
            <div className="bg-emerald-900/30 border border-emerald-700 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">🙏</div>
              <p className="text-emerald-400 font-semibold text-sm">Thank you for your feedback!</p>
              <button onClick={() => setSent(false)} className="text-zinc-500 text-xs mt-2 underline">Submit another</button>
            </div>
          ) : (
            <div className="space-y-3">
              <input className={inp} placeholder="Your name (optional)" value={suggestion.name} onChange={e => u("name", e.target.value)} />
              <select className={inp} value={suggestion.area} onChange={e => u("area", e.target.value)}>
                {["Booking Process", "Website Design", "Service Quality", "Admin Panel", "Pricing", "Communication", "Other"].map(o => <option key={o}>{o}</option>)}
              </select>
              <textarea className={`${inp} resize-none`} rows={3} placeholder="What could we improve? Be honest..." value={suggestion.msg} onChange={e => u("msg", e.target.value)} />
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={submit}
                className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2 rounded-lg text-sm transition-colors cursor-pointer">
                Send Feedback →
              </motion.button>
            </div>
          )}
        </div>
      </div>
      <div className="border-t border-zinc-800 py-4 text-center text-zinc-600 text-xs">
        © 2025 TruckPro Service Center. All rights reserved. Built with care in Delhi, India.
      </div>
    </footer>
  );
}


export default Footer;