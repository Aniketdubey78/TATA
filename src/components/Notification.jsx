import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INIT_ADMIN_NOTIFS = [
  { id: 1, icon: "🆕", title: "New Booking", message: "Priya Sharma booked Oil Change for Jan 15 at 10:30", time: "2 min ago", read: false, type: "booking" },
  { id: 2, icon: "🚛", title: "Fleet Request", message: "Fast Freight Co. requested Brake Service for 12 vehicles", time: "8 min ago", read: false, type: "fleet" },
  { id: 3, icon: "⭐", title: "New Rating", message: "Amit Singh left a 4-star review for Engine Tune-Up", time: "25 min ago", read: false, type: "rating" },
  { id: 4, icon: "🆕", title: "New Booking", message: "City Transport booked Tyre Rotation for 8 vehicles", time: "1 hr ago", read: true, type: "fleet" },
  { id: 5, icon: "⭐", title: "5-Star Rating", message: "Star Logistics gave 5 stars — Oil Change fleet service", time: "2 hrs ago", read: true, type: "rating" },
  { id: 6, icon: "⚙", title: "System", message: "Daily backup completed successfully", time: "3 hrs ago", read: true, type: "system" },
];
 

function AdminNotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState(INIT_ADMIN_NOTIFS);
  const unread = notifs.filter(n => !n.read).length;
 
  const markAllRead = () => setNotifs(p => p.map(n => ({ ...n, read: true })));
  const markOne = id => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n));
  const dismiss = id => setNotifs(p => p.filter(n => n.id !== id));
 
  // 🔧 BACKEND HOOK: Call this function to push a new notification from your backend.
  // Example usage from your socket/webhook handler:
  // adminBellRef.current.pushNotification({ icon:"🆕", title:"New Booking", message:"...", time:"just now", type:"booking" })
  const pushNotification = (n) => setNotifs(p => [{ ...n, id: Date.now(), read: false }, ...p]);
 
  const typeColor = t => ({
    booking: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    fleet: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    rating: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    cancellation: "bg-red-500/15 text-red-400 border-red-500/30",
    system: "bg-zinc-700/50 text-zinc-400 border-zinc-700",
  }[t] || "bg-zinc-700/50 text-zinc-400 border-zinc-700");
 
  return (
    <div className="relative">
      {/* Bell button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(o => !o)}
        className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-800 border border-zinc-700 hover:border-amber-500/50 hover:bg-zinc-700 transition-all cursor-pointer">
        <span className="text-base leading-none">🔔</span>
        <AnimatePresence>
          {unread > 0 && (
            <motion.span
              key="badge"
              initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center px-0.5 leading-none">
              {unread > 9 ? "9+" : unread}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
 
      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop to close on outside click */}
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
 
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-10 w-80 bg-zinc-900 border border-zinc-700 rounded-2xl shadow-2xl z-50 overflow-hidden">
 
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-bold">Notifications</span>
                  {unread > 0 && (
                    <span className="bg-red-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">{unread} new</span>
                  )}
                </div>
                {unread > 0 && (
                  <button onClick={markAllRead} className="text-amber-400 text-xs font-semibold cursor-pointer hover:text-amber-300 transition-colors">
                    Mark all read
                  </button>
                )}
              </div>
 
              {/* List */}
              <div className="max-h-80 overflow-y-auto">
                {notifs.length === 0 ? (
                  <div className="py-10 text-center">
                    <div className="text-3xl mb-2">🎉</div>
                    <p className="text-zinc-500 text-xs">All caught up!</p>
                  </div>
                ) : notifs.map(n => (
                  <motion.div
                    key={n.id}
                    layout
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={() => markOne(n.id)}
                    className={`flex items-start gap-3 px-4 py-3 border-b border-zinc-800 last:border-0 cursor-pointer transition-colors
                      ${n.read ? "hover:bg-zinc-800/40" : "bg-amber-500/5 hover:bg-amber-500/10"}`}>
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-8 h-8 rounded-lg border flex items-center justify-center text-sm ${typeColor(n.type)}`}>
                      {n.icon}
                    </div>
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <span className={`text-xs font-bold truncate ${n.read ? "text-zinc-300" : "text-white"}`}>{n.title}</span>
                        <span className="text-zinc-600 text-[10px] whitespace-nowrap flex-shrink-0">{n.time}</span>
                      </div>
                      <p className={`text-xs leading-relaxed ${n.read ? "text-zinc-500" : "text-zinc-400"}`}>{n.message}</p>
                    </div>
                    {/* Unread dot + dismiss */}
                    <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                      {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
                      <button
                        onClick={e => { e.stopPropagation(); dismiss(n.id); }}
                        className="text-zinc-700 hover:text-zinc-400 text-xs leading-none transition-colors">
                        ×
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
 
              {/* Footer */}
              <div className="px-4 py-2.5 border-t border-zinc-800 bg-zinc-950/50">
                <p className="text-zinc-600 text-[10px] text-center">
                  {/* 🔧 BACKEND HOOK: Replace with "Connected to live feed" when socket is active */}
                  🔧 Ready for backend — connect WebSocket or polling here
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}


export default AdminNotificationBell;