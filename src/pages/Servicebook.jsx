import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";


const TRUCK_TYPES = {
  Truck: ["Light Commercial (LCV)", "Medium Duty Truck", "Heavy Duty Truck (HDV)", "Tipper / Dump Truck", "Refrigerated Truck", "Tanker Truck", "Container Truck", "Flatbed Truck", "Tow Truck"],
  Car: ["Hatchback", "Sedan", "SUV / MUV", "Crossover", "Luxury Car", "Electric Vehicle"],
  Van: ["Mini Van", "Cargo Van", "Passenger Van", "Ambulance"],
  Bus: ["Mini Bus (15-25 seats)", "City Bus", "Intercity Coach", "School Bus"],
  SUV: ["Compact SUV", "Mid-size SUV", "Full-size SUV", "Off-road 4x4"],
  Other: ["Tractor / Farm Vehicle", "Construction Equipment", "Three-Wheeler", "Other"],
};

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



function BookingPage({ addToast }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", email: "", vehicleType: "Car", vehicleSubType: "", regNumber: "", make: "", model: "", year: "", service: "", date: "", time: "", notes: "", method: "whatsapp" });
  const [done, setDone] = useState(false);
  const u = (k, v) => setForm(p => ({ ...p, [k]: v }));
 
  const handleSubmit = () => {
    const msg = `Hi TruckPro! Appointment Request:\nName: ${form.name}\nPhone: ${form.phone}\nVehicle: ${form.vehicleType} (${form.vehicleSubType}) — ${form.make} ${form.model} ${form.year}\nReg: ${form.regNumber}\nService: ${form.service}\nDate: ${form.date} at ${form.time}\nNotes: ${form.notes || "None"}`;
    if (form.method === "whatsapp") window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, "_blank");
    else if (form.method === "email") window.open(`mailto:service@truckpro.in?subject=Appointment+Request&body=${encodeURIComponent(msg)}`, "_blank");
    else window.open(`sms:+919876543210?body=${encodeURIComponent(msg)}`, "_blank");
    addToast({ type: "success", message: "Booking sent! We'll confirm within 30 minutes." });
    setDone(true);
  };
 
  const inp = "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors";
  const lbl = "text-zinc-400 text-xs block mb-1.5 font-medium";
 
  if (done) return (
    <div className="bg-zinc-950 min-h-screen flex items-center justify-center p-6 pb-24 md:pb-6">
      <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center max-w-md w-full">
        <motion.div animate={{ rotate: [0, 12, -12, 0] }} transition={{ repeat: Infinity, repeatDelay: 2 }} className="text-6xl mb-5">🎉</motion.div>
        <h2 className="text-amber-400 text-2xl font-black mb-2">Booking Sent!</h2>
        <p className="text-zinc-400 text-sm mb-6">We'll confirm your appointment within 30 minutes via {form.method}.</p>
        <div className="bg-zinc-800 rounded-xl p-4 text-left mb-6 space-y-2">
          {[["Service", form.service], ["Vehicle", `${form.vehicleType} — ${form.make} ${form.model}`], ["Sub-type", form.vehicleSubType], ["Date & Time", `${form.date} at ${form.time}`]].map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm">
              <span className="text-zinc-500">{k}</span><span className="text-zinc-100 font-medium">{v}</span>
            </div>
          ))}
        </div>
        <button onClick={() => { setDone(false); setStep(1); setForm({ name: "", phone: "", email: "", vehicleType: "Car", vehicleSubType: "", regNumber: "", make: "", model: "", year: "", service: "", date: "", time: "", notes: "", method: "whatsapp" }); }}
          className="bg-amber-500 text-zinc-950 font-bold px-6 py-2.5 rounded-xl cursor-pointer hover:bg-amber-400 transition-colors text-sm">
          Book Another →
        </button>
      </motion.div>
    </div>
  );
 
  return (
    <div className="bg-zinc-950 min-h-screen px-6 py-10 pb-24 md:pb-10">
      <div className="max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-white text-2xl font-black mb-1">Book a Service</h1>
          <p className="text-zinc-500 text-sm mb-8">Individual vehicle booking</p>
 
          {/* Step indicator */}
          <div className="flex gap-0 mb-8">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex-1 flex flex-col items-center relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm z-10 relative transition-all
                  ${step >= s ? "bg-amber-500 text-zinc-950" : "bg-zinc-800 border border-zinc-700 text-zinc-500"}`}>
                  {step > s ? "✓" : s}
                </div>
                <div className={`text-xs mt-1.5 ${step >= s ? "text-amber-400" : "text-zinc-600"}`}>
                  {s === 1 ? "Your Info" : s === 2 ? "Vehicle" : "Confirm"}
                </div>
                {s < 3 && <div className={`absolute top-4 left-1/2 right-0 h-0.5 ${step > s ? "bg-amber-500" : "bg-zinc-800"}`} />}
              </div>
            ))}
          </div>
 
          <AnimatePresence mode="wait">
            {/* STEP 1 */}
            {step === 1 && (
              <motion.div key="1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-white font-bold mb-5">Your Details</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div><label className={lbl}>Full Name *</label><input className={inp} placeholder="Rahul Sharma" value={form.name} onChange={e => u("name", e.target.value)} /></div>
                  <div><label className={lbl}>Phone *</label><input className={inp} placeholder="+91 9876543210" value={form.phone} onChange={e => u("phone", e.target.value)} /></div>
                </div>
                <div className="mb-4"><label className={lbl}>Email</label><input className={inp} placeholder="rahul@email.com" value={form.email} onChange={e => u("email", e.target.value)} /></div>
                <div className="mb-4">
                  <label className={lbl}>Service Required</label>
                  <select className={inp} value={form.service} onChange={e => u("service", e.target.value)}>
                    <option value="">Select service…</option>
                    {SERVICES.map(s => <option key={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className={lbl}>Preferred Date *</label><input type="date" className={inp} value={form.date} onChange={e => u("date", e.target.value)} /></div>
                  <div>
                    <label className={lbl}>Preferred Time *</label>
                    <select className={inp} value={form.time} onChange={e => u("time", e.target.value)}>
                      <option value="">Select…</option>
                      {["09:00","09:30","10:00","10:30","11:00","11:30","14:00","14:30","15:00","16:00","16:30"].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={() => form.name && form.phone && form.service && form.date && form.time && setStep(2)}
                  className="mt-5 w-full bg-amber-500 text-zinc-950 font-bold py-3 rounded-xl cursor-pointer hover:bg-amber-400 transition-colors text-sm">
                  Next — Vehicle Details →
                </button>
              </motion.div>
            )}
 
            {/* STEP 2 — VEHICLE TYPE SECTION */}
            {step === 2 && (
              <motion.div key="2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-white font-bold mb-1">Vehicle Details</h3>
                <p className="text-zinc-500 text-xs mb-5">Tell us exactly what type of vehicle you're bringing in</p>
 
                {/* Vehicle category selector */}
                <label className={lbl}>Vehicle Category *</label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {Object.keys(TRUCK_TYPES).map(t => (
                    <button key={t} onClick={() => { u("vehicleType", t); u("vehicleSubType", ""); }}
                      className={`px-3 py-1.5 rounded-lg text-sm font-semibold border cursor-pointer transition-all
                        ${form.vehicleType === t ? "bg-amber-500/20 border-amber-500 text-amber-400" : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500"}`}>
                      {t}
                    </button>
                  ))}
                </div>
 
                {/* Sub-type selector */}
                {form.vehicleType && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-4">
                    <label className={lbl}>Vehicle Sub-Type *</label>
                    <div className="grid grid-cols-2 gap-2">
                      {TRUCK_TYPES[form.vehicleType].map(sub => (
                        <button key={sub} onClick={() => u("vehicleSubType", sub)}
                          className={`text-left px-3 py-2 rounded-lg text-xs border cursor-pointer transition-all
                            ${form.vehicleSubType === sub ? "bg-amber-500/15 border-amber-500 text-amber-300" : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600"}`}>
                          {sub}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
 
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="col-span-1"><label className={lbl}>Make</label><input className={inp} placeholder="Tata" value={form.make} onChange={e => u("make", e.target.value)} /></div>
                  <div className="col-span-1"><label className={lbl}>Model</label><input className={inp} placeholder="LPT 1618" value={form.model} onChange={e => u("model", e.target.value)} /></div>
                  <div className="col-span-1"><label className={lbl}>Year</label><input className={inp} placeholder="2021" value={form.year} onChange={e => u("year", e.target.value)} /></div>
                </div>
                <div className="mb-4"><label className={lbl}>Registration Number *</label><input className={inp} placeholder="DL 01 AB 1234" value={form.regNumber} onChange={e => u("regNumber", e.target.value)} /></div>
                <div className="mb-2"><label className={lbl}>Special Notes</label><textarea className={`${inp} resize-none`} rows={2} placeholder="Any specific issues or requests…" value={form.notes} onChange={e => u("notes", e.target.value)} /></div>
 
                <div className="flex gap-3 mt-5">
                  <button onClick={() => setStep(1)} className="bg-zinc-800 border border-zinc-700 text-zinc-400 font-bold py-3 px-5 rounded-xl cursor-pointer hover:bg-zinc-700 text-sm">← Back</button>
                  <button onClick={() => form.vehicleSubType && form.regNumber && setStep(3)}
                    className="flex-1 bg-amber-500 text-zinc-950 font-bold py-3 rounded-xl cursor-pointer hover:bg-amber-400 transition-colors text-sm">
                    Review & Confirm →
                  </button>
                </div>
              </motion.div>
            )}
 
            {/* STEP 3 */}
            {step === 3 && (
              <motion.div key="3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <h3 className="text-white font-bold mb-5">Review & Send</h3>
                <div className="bg-zinc-800 rounded-xl p-4 mb-5 space-y-2.5">
                  {[["Name", form.name], ["Phone", form.phone], ["Service", form.service], ["Vehicle", `${form.vehicleType} — ${form.vehicleSubType}`], ["Make / Model", `${form.make} ${form.model} (${form.year})`], ["Reg Number", form.regNumber], ["Date & Time", `${form.date} at ${form.time}`]].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm border-b border-zinc-700 pb-2 last:border-0 last:pb-0">
                      <span className="text-zinc-500">{k}</span><span className="text-zinc-100 font-medium">{v || "—"}</span>
                    </div>
                  ))}
                </div>
 
                <p className="text-zinc-400 text-xs mb-3 font-medium">Send booking via:</p>
                <div className="flex gap-3 mb-5">
                  {[{ k: "whatsapp", l: "WhatsApp", i: "💬" }, { k: "email", l: "Email", i: "📧" }, { k: "sms", l: "SMS", i: "📱" }].map(m => (
                    <div key={m.k} onClick={() => u("method", m.k)}
                      className={`flex-1 text-center py-3 rounded-xl border cursor-pointer transition-all
                        ${form.method === m.k ? "bg-amber-500/15 border-amber-500" : "bg-zinc-800 border-zinc-700 hover:border-zinc-500"}`}>
                      <div className="text-xl mb-1">{m.i}</div>
                      <div className={`text-xs font-semibold ${form.method === m.k ? "text-amber-400" : "text-zinc-400"}`}>{m.l}</div>
                    </div>
                  ))}
                </div>
 
                <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3 mb-5 flex items-center gap-3">
                  <span className="text-xl">📍</span>
                  <div className="flex-1">
                    <p className="text-amber-400 text-xs font-bold">TruckPro Service Center</p>
                    <p className="text-zinc-500 text-xs">Plot 42, Industrial Area, Phase 2, Delhi — 110044</p>
                  </div>
                  <button onClick={() => window.open("https://maps.google.com/?q=Industrial+Area+Phase+2+Delhi", "_blank")}
                    className="bg-amber-500 text-zinc-950 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer hover:bg-amber-400">
                    Map 🗺
                  </button>
                </div>
 
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="bg-zinc-800 border border-zinc-700 text-zinc-400 font-bold py-3 px-5 rounded-xl cursor-pointer hover:bg-zinc-700 text-sm">← Back</button>
                  <button onClick={handleSubmit}
                    className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold py-3 rounded-xl cursor-pointer hover:from-amber-400 hover:to-amber-500 transition-all text-sm">
                    Send via {form.method === "whatsapp" ? "WhatsApp 💬" : form.method === "email" ? "Email 📧" : "SMS 📱"}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

export default BookingPage;