

const statusColor = s => ({ confirmed: "text-emerald-400 bg-emerald-400/10", "in-progress": "text-amber-400 bg-amber-400/10", pending: "text-zinc-400 bg-zinc-700/40", completed: "text-blue-400 bg-blue-400/10" }[s] || "text-zinc-400");
const Stars = ({ n }) => <span className="text-amber-400 text-sm">{Array.from({ length: 5 }, (_, i) => i < n ? "★" : "☆").join("")}</span>;


export { statusColor, Stars };