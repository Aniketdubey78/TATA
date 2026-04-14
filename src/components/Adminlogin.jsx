import { useState } from "react";
import { motion } from "framer-motion";



function AdminLogin({ onLogin }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const inp = "w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500";
  return (
    <div className="bg-zinc-950 min-h-screen flex items-center justify-center p-6 pb-24 md:pb-6">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-10 max-w-sm w-full">
        <div className="text-center mb-7">
          <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3">🔐</div>
          <h2 className="text-white text-2xl font-black">Admin Panel</h2>
          <p className="text-zinc-500 text-xs mt-1">TruckPro Service Center</p>
        </div>
        {err && <div className="bg-red-950 border border-red-700 rounded-lg p-3 text-red-300 text-xs mb-4">{err}</div>}
        <div className="mb-4"><label className="text-zinc-400 text-xs block mb-1.5">Username</label><input className={inp} placeholder="admin" value={u} onChange={e => setU(e.target.value)} /></div>
        <div className="mb-6"><label className="text-zinc-400 text-xs block mb-1.5">Password</label><input type="password" className={inp} placeholder="••••••••" value={p} onChange={e => setP(e.target.value)} onKeyDown={e => e.key === "Enter" && (u === "admin" && p === "admin123" ? onLogin() : setErr("Invalid. Try admin / admin123"))} /></div>
        <button onClick={() => u === "admin" && p === "admin123" ? onLogin() : setErr("Invalid. Try admin / admin123")}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold py-3 rounded-xl cursor-pointer hover:from-amber-400 text-sm">
          Login to Admin →
        </button>
        <p className="text-zinc-600 text-xs text-center mt-4">Demo: admin / admin123</p>
      </motion.div>
    </div>
  );
}

export default AdminLogin;