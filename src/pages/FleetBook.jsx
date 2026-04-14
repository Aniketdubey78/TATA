import { useState } from "react";
import { motion } from "framer-motion";


const SERVICES = [
  { id: 1, name: "Oil Change", duration: "1 hr", price: "₹800", icon: "🛢", desc: "Full synthetic & semi-synthetic oil" },
  { id: 2, name: "Tyre Rotation", duration: "45 min", price: "₹600", icon: "🔄", desc: "Extend tyre life with proper rotation" },
  { id: 3, name: "Engine Tune-Up", duration: "3 hrs", price: "₹3,500", icon: "⚙", desc: "Complete engine diagnostic & tuning" },
  { id: 4, name: "Brake Service", duration: "2 hrs", price: "₹2,200", icon: "🛑", desc: "Pads, rotors & fluid inspection" },
  { id: 5, name: "Full Inspection", duration: "2 hrs", price: "₹1,500", icon: "🔍", desc: "100-point vehicle health check" },
  { id: 6, name: "Battery Replacement", duration: "30 min", price: "₹4,000", icon: "🔋", desc: "Test, replace & dispose safely" },
  { id: 7, name: "AC Service", duration: "2 hrs", price: "₹2,800", icon: "❄", desc: "Gas recharge & full AC check" },
  { id: 8, name: "Transmission", duration: "4 hrs", price: "₹6,000", icon: "🔧", desc: "Fluid flush & gear health check" },
];


function FleetPage({ addToast }) {
  const [form, setForm] = useState({ company: "", contact: "", phone: "", email: "", fleet: "3-10", trucks: "", cars: "", services: [], date: "", notes: "", method: "email" });
  const [done, setDone] = useState(false);
  const u = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const tog = s => setForm(p => ({ ...p, services: p.services.includes(s) ? p.services.filter(x => x !== s) : [...p.services, s] }));
  const inp = "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500";
 
  const submit = () => {
    const msg = `Fleet Booking:\nCompany: ${form.company}\nContact: ${form.contact}\nPhone: ${form.phone}\nFleet: ${form.fleet}\nTrucks: ${form.trucks}, Cars: ${form.cars}\nServices: ${form.services.join(", ")}\nDate: ${form.date}`;
    if (form.method === "whatsapp") window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, "_blank");
    else window.open(`mailto:fleet@truckpro.in?subject=Fleet+Booking&body=${encodeURIComponent(msg)}`, "_blank");
    addToast({ type: "success", message: "Fleet request sent! Manager will call you soon." });
    setDone(true);
  };
 
  if (done) return (
    <div className="bg-zinc-950 min-h-screen flex items-center justify-center p-6 pb-24 md:pb-6">
      <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center max-w-sm">
        <div className="text-5xl mb-4">🚛</div>
        <h2 className="text-amber-400 text-xl font-black mb-2">Fleet Booking Received!</h2>
        <p className="text-zinc-400 text-sm mb-6">Our fleet manager will call {form.contact} at {form.phone} within 2 hours.</p>
        <button onClick={() => { setDone(false); setForm({ company: "", contact: "", phone: "", email: "", fleet: "3-10", trucks: "", cars: "", services: [], date: "", notes: "", method: "email" }); }}
          className="bg-amber-500 text-zinc-950 font-bold px-6 py-2 rounded-xl cursor-pointer text-sm">New Request</button>
      </motion.div>
    </div>
  );
 
  return (
    <div className="bg-zinc-950 min-h-screen px-6 py-10 pb-24 md:pb-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 rounded-lg px-3 py-1.5 mb-4">
            <span>🏢</span><span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Fleet & Corporate</span>
          </div>
          <h1 className="text-white text-2xl font-black mb-1">Fleet Service Booking</h1>
          <p className="text-zinc-500 text-sm mb-8">For exporters, transport companies & businesses with 3+ vehicles</p>
 
          <div className="flex gap-3 mb-8">
            {["🎯 Dedicated Manager", "💰 Bulk Discounts", "📅 Priority Slots"].map((b, i) => (
              <div key={i} className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-zinc-400 text-xs font-semibold text-center">{b}</div>
            ))}
          </div>
 
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-zinc-400 text-xs block mb-1.5">Company Name *</label><input className={inp} placeholder="Rapid Freight Pvt Ltd" value={form.company} onChange={e => u("company", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">Contact Person *</label><input className={inp} placeholder="Mr. Anand Gupta" value={form.contact} onChange={e => u("contact", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">Phone *</label><input className={inp} placeholder="+91 9876543210" value={form.phone} onChange={e => u("phone", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">Email *</label><input className={inp} placeholder="fleet@company.com" value={form.email} onChange={e => u("email", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">Fleet Size</label>
                <select className={inp} value={form.fleet} onChange={e => u("fleet", e.target.value)}>
                  {["3-10", "11-25", "26-50", "50+"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">Service Date</label><input type="date" className={inp} value={form.date} onChange={e => u("date", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">No. of Trucks</label><input type="number" className={inp} placeholder="8" value={form.trucks} onChange={e => u("trucks", e.target.value)} /></div>
              <div><label className="text-zinc-400 text-xs block mb-1.5">No. of Cars / Vans</label><input type="number" className={inp} placeholder="4" value={form.cars} onChange={e => u("cars", e.target.value)} /></div>
            </div>
 
            <div>
              <label className="text-zinc-400 text-xs block mb-2">Services Required (select all)</label>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map(s => (
                  <button key={s.id} onClick={() => tog(s.name)}
                    className={`px-3 py-1.5 rounded-lg text-xs border cursor-pointer transition-all
                      ${form.services.includes(s.name) ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500"}`}>
                    {s.icon} {s.name}
                  </button>
                ))}
              </div>
            </div>
 
            <div><label className="text-zinc-400 text-xs block mb-1.5">Additional Notes</label>
              <textarea className={`${inp} resize-none`} rows={3} placeholder="Special requirements, urgency, vehicle makes…" value={form.notes} onChange={e => u("notes", e.target.value)} />
            </div>
 
            <div>
              <p className="text-zinc-400 text-xs mb-2">Send via:</p>
              <div className="flex gap-3">
                {[{ k: "whatsapp", l: "WhatsApp", i: "💬" }, { k: "email", l: "Email", i: "📧" }, { k: "sms", l: "SMS", i: "📱" }].map(m => (
                  <div key={m.k} onClick={() => u("method", m.k)}
                    className={`flex-1 text-center py-3 rounded-xl border cursor-pointer transition-all
                      ${form.method === m.k ? "bg-amber-500/15 border-amber-500" : "bg-zinc-800 border-zinc-700 hover:border-zinc-600"}`}>
                    <div className="text-lg">{m.i}</div>
                    <div className={`text-[11px] font-semibold mt-1 ${form.method === m.k ? "text-amber-400" : "text-zinc-400"}`}>{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
 
            <button onClick={submit}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold py-3.5 rounded-xl cursor-pointer hover:from-amber-400 text-sm transition-all">
              Submit Fleet Booking 🚛
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default FleetPage;