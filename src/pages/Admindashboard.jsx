import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { statusColor, Stars } from "../components/Helper";
import AdminNotificationBell from "../components/Notification";



const APPOINTMENTS = [
  { id: "SVC001", name: "Rajesh Motors Ltd", type: "fleet", vehicles: 5, service: "Full Inspection", date: "2025-01-15", time: "09:00", status: "confirmed", phone: "9876543210", rating: 5 },
  { id: "SVC002", name: "Priya Sharma", type: "individual", vehicles: 1, service: "Oil Change", date: "2025-01-15", time: "10:30", status: "in-progress", phone: "9812345678", rating: null },
  { id: "SVC003", name: "Fast Freight Co.", type: "fleet", vehicles: 12, service: "Brake Service", date: "2025-01-15", time: "11:00", status: "pending", phone: "9898989898", rating: null },
  { id: "SVC004", name: "Amit Singh", type: "individual", vehicles: 1, service: "Engine Tune-Up", date: "2025-01-15", time: "14:00", status: "completed", phone: "9765432109", rating: 4 },
  { id: "SVC005", name: "City Transport", type: "fleet", vehicles: 8, service: "Tyre Rotation", date: "2025-01-16", time: "09:30", status: "pending", phone: "9654321098", rating: null },
  { id: "SVC006", name: "Neha Verma", type: "individual", vehicles: 1, service: "AC Service", date: "2025-01-14", time: "14:00", status: "completed", phone: "9543210987", rating: 3 },
  { id: "SVC007", name: "Star Logistics", type: "fleet", vehicles: 20, service: "Oil Change", date: "2025-01-14", time: "08:00", status: "completed", phone: "9432109876", rating: 5 },
];

const WORKERS = [
  { id: 1, name: "Ramesh Kumar", role: "Sr. Mechanic", specialty: "Engine & Transmission", exp: "12 yrs", good: 180, best: 120, bad: 8, avatar: "RK", status: "active", trucks: 4, today: 3 },
  { id: 2, name: "Suresh Patel", role: "Tyre Specialist", specialty: "Tyre & Alignment", exp: "8 yrs", good: 140, best: 65, bad: 12, avatar: "SP", status: "active", trucks: 3, today: 2 },
  { id: 3, name: "Mahesh Singh", role: "Electrician", specialty: "Electrical & Battery", exp: "6 yrs", good: 90, best: 70, bad: 6, avatar: "MS", status: "busy", trucks: 2, today: 1 },
  { id: 4, name: "Dinesh Yadav", role: "AC Technician", specialty: "AC & Cooling", exp: "5 yrs", good: 80, best: 45, bad: 9, avatar: "DY", status: "active", trucks: 2, today: 2 },
  { id: 5, name: "Ganesh Sharma", role: "Jr. Mechanic", specialty: "General Service", exp: "2 yrs", good: 40, best: 18, bad: 9, avatar: "GS", status: "off", trucks: 0, today: 0 },
];

function AdminDashboard({ onLogout, addToast }) {
  const [tab, setTab] = useState("dashboard");
 
  const today = APPOINTMENTS.filter(a => a.date === "2025-01-15");
  const completed = APPOINTMENTS.filter(a => a.status === "completed");
  const rated = completed.filter(a => a.rating);
  const good = rated.filter(a => a.rating === 4).length;
  const best = rated.filter(a => a.rating === 5).length;
  const bad = rated.filter(a => a.rating <= 2).length;
  const avgRating = rated.length ? (rated.reduce((s, a) => s + a.rating, 0) / rated.length).toFixed(1) : "—";
 
  const weekData = [{ d: "Mon", j: 8 }, { d: "Tue", j: 12 }, { d: "Wed", j: 6 }, { d: "Thu", j: 15 }, { d: "Fri", j: 11 }, { d: "Sat", j: 18 }, { d: "Sun", j: 4 }];
  const maxW = Math.max(...weekData.map(x => x.j));
 
  const monthlyData = [120, 98, 145, 160, 135, 178, 190, 205, 178, 220, 195, 240];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const maxM = Math.max(...monthlyData);
 
  const TABS = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "appointments", icon: "📅", label: "Appointments" },
    { id: "workers", icon: "👷", label: "Workers" },
    { id: "analytics", icon: "📈", label: "Analytics" },
    { id: "activity", icon: "⚡", label: "Activity" },
  ];
 
  return (
    <div className="bg-zinc-950 min-h-screen pb-24 md:pb-0">
      {/* Admin sub-nav */}
      <div className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-40 px-4 flex items-center justify-between h-12">
        <div className="flex gap-1 overflow-x-auto hide-scrollbar">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border
                ${tab === t.id ? "bg-amber-500/15 border-amber-500/40 text-amber-400" : "bg-transparent border-transparent text-zinc-500 hover:text-zinc-300"}`}>
              <span>{t.icon}</span><span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-4 flex-shrink-0">
          <AdminNotificationBell />
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse hidden sm:block" />
          <span className="text-zinc-500 text-xs hidden sm:inline">Admin</span>
          <button onClick={onLogout} className="border border-zinc-700 text-zinc-400 text-xs px-3 py-1 rounded-lg cursor-pointer hover:bg-zinc-800">Logout</button>
        </div>
      </div>
 
      <div className="max-w-5xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
 
          {/* ── DASHBOARD ─────────────────────────── */}
          {tab === "dashboard" && (
            <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-white text-xl font-black mb-5">Dashboard — Jan 15, 2025</h2>
              {/* KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                {[
                  { l: "Today's Jobs", v: today.length, c: "text-amber-400", i: "📅" },
                  { l: "In Progress", v: APPOINTMENTS.filter(a => a.status === "in-progress").length, c: "text-blue-400", i: "⚙" },
                  { l: "Pending", v: APPOINTMENTS.filter(a => a.status === "pending").length, c: "text-zinc-300", i: "⏳" },
                  { l: "Completed", v: completed.length, c: "text-emerald-400", i: "✅" },
                  { l: "Avg Rating", v: avgRating + " ⭐", c: "text-amber-400", i: "🌟" },
                  { l: "Revenue Today", v: "₹48K", c: "text-amber-400", i: "💰" },
                ].map((k, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
                    <div className="text-lg mb-1">{k.i}</div>
                    <div className={`text-xl font-black ${k.c}`}>{k.v}</div>
                    <div className="text-zinc-500 text-[10px] mt-0.5">{k.l}</div>
                  </motion.div>
                ))}
              </div>
 
              {/* Service quality scale */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-5">
                <h3 className="text-white font-bold text-sm mb-4">Service Quality Scale (based on user ratings)</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { l: "Best (5★)", v: best, color: "bg-emerald-500", text: "text-emerald-400", pct: rated.length ? Math.round(best / rated.length * 100) : 0 },
                    { l: "Good (4★)", v: good, color: "bg-amber-500", text: "text-amber-400", pct: rated.length ? Math.round(good / rated.length * 100) : 0 },
                    { l: "Bad (1-2★)", v: bad, color: "bg-red-500", text: "text-red-400", pct: rated.length ? Math.round(bad / rated.length * 100) : 0 },
                  ].map((s, i) => (
                    <div key={i} className="text-center">
                      <div className={`text-2xl font-black mb-1 ${s.text}`}>{s.v}</div>
                      <div className="text-zinc-500 text-xs mb-2">{s.l}</div>
                      <div className="bg-zinc-800 rounded-full h-2 overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ delay: 0.3 + i * 0.1 }}
                          className={`h-full ${s.color} rounded-full`} />
                      </div>
                      <div className="text-zinc-600 text-[10px] mt-1">{s.pct}%</div>
                    </div>
                  ))}
                </div>
                <div className="bg-zinc-800 rounded-full h-4 overflow-hidden flex">
                  {rated.length > 0 && (
                    <>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.round(best / rated.length * 100)}%` }} transition={{ duration: 0.8 }} className="h-full bg-emerald-500" />
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.round(good / rated.length * 100)}%` }} transition={{ duration: 0.8, delay: 0.1 }} className="h-full bg-amber-500" />
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.round(bad / rated.length * 100)}%` }} transition={{ duration: 0.8, delay: 0.2 }} className="h-full bg-red-500" />
                    </>
                  )}
                </div>
                <div className="flex justify-between text-[10px] text-zinc-600 mt-1">
                  <span>Best</span><span>Good</span><span>Needs Work</span>
                </div>
              </div>
 
              {/* Weekly chart */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-5">
                <h3 className="text-white font-bold text-sm mb-4">This Week's Jobs</h3>
                <div className="flex items-end gap-2" style={{ height: 100 }}>
                  {weekData.map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-zinc-600 text-[10px]">{d.j}</span>
                      <motion.div initial={{ height: 0 }} animate={{ height: `${(d.j / maxW) * 78}px` }} transition={{ delay: i * 0.06, duration: 0.5 }}
                        className={`w-full rounded-t-sm ${d.d === "Sat" ? "bg-amber-500" : "bg-zinc-700"}`} />
                      <span className="text-zinc-600 text-[10px]">{d.d}</span>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* Today's list */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-white font-bold text-sm mb-4">Today's Appointments</h3>
                {today.map(a => (
                  <div key={a.id} className="flex items-center gap-3 py-3 border-b border-zinc-800 last:border-0">
                    <div className="bg-zinc-800 rounded-lg px-3 py-2 text-center min-w-[56px]">
                      <div className="text-amber-400 text-sm font-bold">{a.time}</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-white text-sm font-semibold">{a.name}</div>
                      <div className="text-zinc-500 text-xs">{a.service} · {a.type === "fleet" ? `Fleet (${a.vehicles} vehicles)` : "Individual"}</div>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg capitalize ${statusColor(a.status)}`}>{a.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
 
          {/* ── APPOINTMENTS ──────────────────────── */}
          {tab === "appointments" && (
            <motion.div key="appts" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-white text-xl font-black mb-5">All Appointments</h2>
              <div className="overflow-x-auto rounded-2xl border border-zinc-800">
                <table className="w-full text-sm">
                  <thead><tr className="bg-zinc-900 border-b border-zinc-800">
                    {["ID", "Client", "Type", "Service", "Vehicles", "Date", "Time", "Status", "Rating", "Action"].map(h => (
                      <th key={h} className="text-zinc-500 text-xs font-semibold px-4 py-3 text-left whitespace-nowrap">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {APPOINTMENTS.map((a, i) => (
                      <motion.tr key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        className={`border-b border-zinc-800 hover:bg-zinc-900/50 ${i % 2 === 0 ? "bg-zinc-900/30" : ""}`}>
                        <td className="px-4 py-3 text-amber-400 font-bold text-xs">{a.id}</td>
                        <td className="px-4 py-3 text-zinc-100 font-medium whitespace-nowrap">{a.name}</td>
                        <td className="px-4 py-3"><span className={`text-xs font-bold px-2 py-0.5 rounded-md ${a.type === "fleet" ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"}`}>{a.type}</span></td>
                        <td className="px-4 py-3 text-zinc-400 text-xs whitespace-nowrap">{a.service}</td>
                        <td className="px-4 py-3 text-zinc-400 text-xs text-center">{a.vehicles}</td>
                        <td className="px-4 py-3 text-zinc-400 text-xs whitespace-nowrap">{a.date}</td>
                        <td className="px-4 py-3 text-zinc-400 text-xs">{a.time}</td>
                        <td className="px-4 py-3"><span className={`text-xs font-bold px-2 py-0.5 rounded-lg capitalize ${statusColor(a.status)}`}>{a.status}</span></td>
                        <td className="px-4 py-3">{a.rating ? <Stars n={a.rating} /> : <span className="text-zinc-600 text-xs">—</span>}</td>
                        <td className="px-4 py-3">
                          <button onClick={() => addToast({ type: "success", message: `Updated: ${a.id}` })} className="text-xs bg-zinc-800 border border-zinc-700 text-zinc-400 px-2.5 py-1 rounded-lg cursor-pointer hover:bg-zinc-700">Update</button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
 
          {/* ── WORKERS ───────────────────────────── */}
          {tab === "workers" && (
            <motion.div key="work" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-white text-xl font-black mb-5">Worker Panel</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {WORKERS.map((w, i) => {
                  const total = w.good + w.best + w.bad;
                  const perf = total > 0 ? Math.round(((w.good + w.best) / total) * 100) : 0;
                  return (
                    <motion.div key={w.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-black text-sm">{w.avatar}</div>
                        <div className="flex-1">
                          <div className="text-white font-bold text-sm">{w.name}</div>
                          <div className="text-zinc-500 text-xs">{w.role} · {w.exp} exp</div>
                        </div>
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full capitalize
                          ${w.status === "active" ? "bg-emerald-500/15 text-emerald-400" : w.status === "busy" ? "bg-amber-500/15 text-amber-400" : "bg-zinc-700/50 text-zinc-400"}`}>
                          {w.status}
                        </span>
                      </div>
 
                      {/* Today's work */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="bg-zinc-800 rounded-xl p-3 text-center">
                          <div className="text-amber-400 text-lg font-black">{w.trucks}</div>
                          <div className="text-zinc-600 text-[10px] mt-0.5">Trucks Today</div>
                        </div>
                        <div className="bg-zinc-800 rounded-xl p-3 text-center">
                          <div className="text-blue-400 text-lg font-black">{w.today}</div>
                          <div className="text-zinc-600 text-[10px] mt-0.5">Jobs Today</div>
                        </div>
                        <div className="bg-zinc-800 rounded-xl p-3 text-center">
                          <div className="text-white text-lg font-black">{w.good + w.best + w.bad}</div>
                          <div className="text-zinc-600 text-[10px] mt-0.5">Total Jobs</div>
                        </div>
                      </div>
 
                      {/* Specialty */}
                      <div className="bg-zinc-800/50 rounded-lg px-3 py-2 mb-4 text-xs text-zinc-400">
                        <span className="text-zinc-600">Specialty: </span>{w.specialty}
                      </div>
 
                      {/* Rating breakdown */}
                      <div className="space-y-2">
                        {[
                          { l: "Best (5★)", v: w.best, total, c: "bg-emerald-500", t: "text-emerald-400" },
                          { l: "Good (4★)", v: w.good, total, c: "bg-amber-500", t: "text-amber-400" },
                          { l: "Bad (1-2★)", v: w.bad, total, c: "bg-red-500", t: "text-red-400" },
                        ].map(r => (
                          <div key={r.l} className="flex items-center gap-2">
                            <span className={`text-[10px] font-semibold w-16 ${r.t}`}>{r.l}</span>
                            <div className="flex-1 bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${total > 0 ? (r.v / total) * 100 : 0}%` }} transition={{ delay: 0.3 + i * 0.05 }}
                                className={`h-full ${r.c}`} />
                            </div>
                            <span className="text-zinc-600 text-[10px] w-5 text-right">{r.v}</span>
                          </div>
                        ))}
                      </div>
 
                      {/* Performance bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-zinc-600">Performance</span>
                          <span className="text-amber-400 font-bold">{perf}%</span>
                        </div>
                        <div className="bg-zinc-800 rounded-full h-2 overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${perf}%` }} transition={{ delay: 0.5, duration: 0.7 }}
                            className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
 
          {/* ── ANALYTICS ─────────────────────────── */}
          {tab === "analytics" && (
            <motion.div key="anal" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-white text-xl font-black mb-5">Analytics</h2>
 
              {/* Monthly chart */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 mb-5">
                <h3 className="text-white font-bold text-sm mb-4">Monthly Jobs — 2024</h3>
                <div className="flex items-end gap-1.5" style={{ height: 120 }}>
                  {monthlyData.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div initial={{ height: 0 }} animate={{ height: `${(v / maxM) * 95}px` }} transition={{ delay: i * 0.04, duration: 0.5 }}
                        className={`w-full rounded-t-sm ${i === 11 ? "bg-amber-500" : "bg-zinc-700"}`} />
                      <span className="text-zinc-600 text-[9px]">{monthNames[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
 
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Top services */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                  <h3 className="text-white font-bold text-sm mb-4">Top Services</h3>
                  {[{ n: "Oil Change", p: 32, c: 580 }, { n: "Engine Tune-Up", p: 22, c: 398 }, { n: "Tyre Rotation", p: 18, c: 326 }, { n: "Brake Service", p: 15, c: 272 }, { n: "AC Service", p: 13, c: 236 }].map((s, i) => (
                    <div key={i} className="mb-3">
                      <div className="flex justify-between mb-1">
                        <span className="text-zinc-400 text-xs">{s.n}</span>
                        <span className="text-amber-400 text-xs font-bold">{s.c}</span>
                      </div>
                      <div className="bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${s.p}%` }} transition={{ delay: 0.3 + i * 0.08 }} className="h-full bg-amber-500 rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
 
                {/* Yearly summary */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                  <h3 className="text-white font-bold text-sm mb-4">Yearly Summary</h3>
                  {[["Total Jobs", "2,134"], ["Fleet Jobs", "486"], ["Individual Jobs", "1,648"], ["Total Revenue", "₹82.4L"], ["Avg Daily Jobs", "5.8"], ["Avg Rating", "4.7 ⭐"], ["New Clients", "312"], ["Repeat Clients", "74%"]].map(([l, v]) => (
                    <div key={l} className="flex justify-between py-2 border-b border-zinc-800 last:border-0 text-sm">
                      <span className="text-zinc-500">{l}</span>
                      <span className="text-zinc-100 font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
 
          {/* ── ACTIVITY ──────────────────────────── */}
          {tab === "activity" && (
            <motion.div key="act" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-white text-xl font-black mb-5">Live Activity Feed</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {[
                  { l: "Trucks Pending Today", v: APPOINTMENTS.filter(a => a.status !== "completed" && a.vehicles && a.type === "fleet").reduce((s, a) => s + a.vehicles, 0), i: "🚛", c: "text-amber-400" },
                  { l: "Past 7 Days Services", v: 74, i: "📅", c: "text-blue-400" },
                  { l: "Past 30 Days Services", v: 312, i: "📊", c: "text-emerald-400" },
                ].map((k, i) => (
                  <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-center">
                    <div className="text-3xl mb-2">{k.i}</div>
                    <div className={`text-3xl font-black ${k.c}`}>{k.v}</div>
                    <div className="text-zinc-500 text-xs mt-1">{k.l}</div>
                  </div>
                ))}
              </div>
 
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
                <h3 className="text-white font-bold text-sm mb-4">Recent Activity Log</h3>
                {[
                  { t: "09:04", icon: "🆕", msg: "New booking received — Priya Sharma, Oil Change", type: "new" },
                  { t: "09:15", icon: "✅", msg: "SVC001 marked In Progress — Ramesh Kumar assigned", type: "update" },
                  { t: "10:30", icon: "🚛", msg: "Fleet booking confirmed — Rajesh Motors (5 vehicles)", type: "fleet" },
                  { t: "11:00", icon: "⭐", msg: "5-star rating received — Amit Singh, Engine Tune-Up", type: "rating" },
                  { t: "12:45", icon: "✅", msg: "SVC004 completed — Engine Tune-Up done", type: "done" },
                  { t: "14:00", icon: "🆕", msg: "New fleet inquiry — City Transport, 8 vehicles", type: "new" },
                  { t: "15:20", icon: "⭐", msg: "5-star rating received — Star Logistics", type: "rating" },
                  { t: "16:00", icon: "💬", msg: "WhatsApp booking request — Neha Verma, AC Service", type: "new" },
                ].map((a, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 py-3 border-b border-zinc-800 last:border-0">
                    <span className="text-lg">{a.icon}</span>
                    <div className="flex-1">
                      <p className="text-zinc-200 text-sm">{a.msg}</p>
                    </div>
                    <span className="text-zinc-600 text-xs whitespace-nowrap">{a.t}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
 
        </AnimatePresence>
      </div>
    </div>
  );
}

export default AdminDashboard;