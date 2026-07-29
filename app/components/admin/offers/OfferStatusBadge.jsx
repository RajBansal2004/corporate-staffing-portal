"use client";

const statusStyles = {
    Draft:
        "bg-slate-50 text-slate-700 border-slate-200",

    Sent:
        "bg-blue-50 text-blue-700 border-blue-200",

    Accepted:
        "bg-green-50 text-green-700 border-green-200",

    Rejected:
        "bg-red-50 text-red-700 border-red-200",

    Expired:
        "bg-orange-50 text-orange-700 border-orange-200",

    Joined:
        "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function OfferStatusBadge({ status = "Draft" }) {
    const badgeStyle = statusStyles[status] || statusStyles.Draft;

    return (
        <span
            className={`
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                px-3.5
                py-1.5
                text-xs
                font-semibold
                tracking-wide
                transition-all
                duration-200
                hover:shadow-sm
                ${badgeStyle}
            `}
        >
            <span className="h-2 w-2 rounded-full bg-current opacity-80"></span>

            {status}
        </span>
    );
}