import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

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



function ServicesPage() {
  const navigate = useNavigate();
  return (
    <div className="bg-zinc-950 min-h-screen pb-24 md:pb-0">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-white text-3xl font-black mb-2">All Services</h1>
          <p className="text-zinc-500 mb-10">Professional care for trucks, cars, SUVs, and commercial vehicles</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                whileHover={{ y: -5 }} className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-2xl p-6 transition-colors">
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-white font-bold text-lg mb-1">{s.name}</h3>
                <p className="text-zinc-500 text-sm mb-4 leading-relaxed">{s.desc}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-amber-400 font-black text-lg">{s.price}</div>
                    <div className="text-zinc-600 text-xs">{s.duration}</div>
                  </div>
                  <motion.button whileHover={{ scale: 1.07 }} onClick={() => navigate("/book-now")}
                    className="bg-amber-500 text-zinc-950 font-bold px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-amber-400 transition-colors">
                    Book
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ServicesPage;