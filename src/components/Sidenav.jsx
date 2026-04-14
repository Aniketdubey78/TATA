import { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
    { id: "Home", icon: "🏠", label: "Home" },
    { id: "Services", icon: "🔧", label: "Services" },
    { id: "book-now", icon: "📅", label: "Book Now" },
    { id: "fleet-booking", icon: "🚛", label: "Fleet" },
    { id: "admin", icon: "🔐", label: "Admin" },
];

function SideNav() {
    const [hovered, setHovered] = useState(false);
    return (
        <>
            {/* Desktop side nav — left, hover to expand */}
            <motion.div
                onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
                animate={{ width: hovered ? 180 : 56 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="hidden md:flex fixed left-0 top-0 h-full bg-zinc-950 border-r border-zinc-800 flex-col py-6 z-50 overflow-hidden"
                style={{ minWidth: 56 }}>
                <div className="px-3 mb-8 flex items-center gap-3">
                    <div className="w-8 h-8 min-w-[32px] bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-base">🚛</div>
                    {hovered && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-amber-400 font-black text-sm whitespace-nowrap">TruckPro</motion.span>}
                </div>
                <div className="flex flex-col gap-1 px-2 flex-1">
                    {NAV_ITEMS.map((n) => (
                        <NavLink
                            key={n.id}
                            to={n.id === "Home" ? "/" : `/${n.id.toLowerCase().replace(/\s+/g, "-")}`}
                            className="no-underline"
                        >
                            {({ isActive }) => (
                                <motion.div
                                    whileTap={{ scale: 0.96 }}
                                    className={`flex items-center gap-3 px-2 py-3 rounded-xl cursor-pointer border transition-all duration-150 text-left
                                 ${isActive
                                            ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                                            : "bg-transparent border-transparent text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                                        }`}
                                >
                                    <span className="text-xl min-w-[28px] text-center">{n.icon}</span>

                                    {hovered && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="text-sm font-medium whitespace-nowrap"
                                        >
                                            {n.label}
                                        </motion.span>
                                    )}
                                </motion.div>
                            )}
                        </NavLink>
                    ))}
                </div>

                {hovered && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-2">
                        <p className="text-zinc-600 text-[10px]">© 2025 TruckPro</p>
                    </motion.div>
                )}
            </motion.div>

            {/* Mobile / tablet sticky bottom nav */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-zinc-950 border-t border-zinc-800 flex">
                {NAV_ITEMS.map((n) => (
                    <NavLink
                        key={n.id}
                        to={n.id === "Home" ? "/" : `/${n.id.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex-1 no-underline"
                    >
                        {({ isActive }) => (
                            <div
                                className={`flex flex-col items-center gap-1 py-2 text-[10px] font-semibold transition-colors
                       ${isActive ? "text-amber-400" : "text-zinc-500"}`}
                            >
                                <span className="text-xl">{n.icon}</span>
                                <span className="truncate">{n.label}</span>

                                {/* छोटा सा इंडिकेटर (Optional) - एक्टिव होने पर नीचे एक डॉट दिखाएगा */}
                                {isActive && (
                                    <motion.div
                                        layoutId="mobile-tab"
                                        className="absolute bottom-0 h-0.5 w-8 bg-amber-400 rounded-t-full"
                                    />
                                )}
                            </div>
                        )}
                    </NavLink>
                ))}
            </div>

        </>
    );
}

export default SideNav;