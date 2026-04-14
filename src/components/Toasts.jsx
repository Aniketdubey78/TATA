import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {react} from "react";

function Toast({ toasts, remove }) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div key={t.id} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 80, opacity: 0 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border text-sm min-w-[280px] shadow-2xl
              ${t.type === "success" ? "bg-emerald-950 border-emerald-500 text-emerald-100" : t.type === "error" ? "bg-red-950 border-red-500 text-red-100" : "bg-zinc-900 border-amber-500 text-zinc-100"}`}>
            <span className="text-lg">{t.type === "success" ? "✅" : t.type === "error" ? "❌" : "ℹ"}</span>
            <span className="flex-1">{t.message}</span>
            <button onClick={() => remove(t.id)} className="text-zinc-400 hover:text-zinc-200 text-lg leading-none">×</button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}


export default Toast;