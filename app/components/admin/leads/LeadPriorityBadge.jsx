const colors = {
    Low: "bg-slate-100 text-slate-700",
    Medium: "bg-blue-100 text-blue-700",
    High: "bg-orange-100 text-orange-700",
    Urgent: "bg-red-100 text-red-700",
};

export default function LeadPriorityBadge({ priority }) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                colors[priority] || "bg-slate-100 text-slate-700"
            }`}
        >
            {priority}
        </span>
    );
}