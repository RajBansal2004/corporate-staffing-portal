const colors = {
    New: "bg-blue-100 text-blue-700",
    Assigned: "bg-indigo-100 text-indigo-700",
    Qualified: "bg-purple-100 text-purple-700",
    Proposal: "bg-amber-100 text-amber-700",
    Won: "bg-emerald-100 text-emerald-700",
    Lost: "bg-red-100 text-red-700",
    Closed: "bg-slate-200 text-slate-700",
};

export default function LeadStatusBadge({ status }) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                colors[status] || "bg-slate-100 text-slate-700"
            }`}
        >
            {status}
        </span>
    );
}