"use client";

import {
    CalendarClock,
    CheckCircle2,
    XCircle,
    Clock3,
    Trophy,
    RotateCcw,
    Ban,
    Hourglass
} from "lucide-react";

const STATUS_CONFIG = {
    Scheduled: {
        icon: CalendarClock,
        className: "bg-blue-100 text-blue-700",
    },
    Rescheduled: {
        icon: RotateCcw,
        className: "bg-yellow-100 text-yellow-700",
    },
    Completed: {
        icon: CheckCircle2,
        className: "bg-green-100 text-green-700",
    },
    Selected: {
        icon: Trophy,
        className: "bg-emerald-100 text-emerald-700",
    },
    Rejected: {
        icon: XCircle,
        className: "bg-red-100 text-red-700",
    },
    Cancelled: {
        icon: Ban,
        className: "bg-gray-100 text-gray-700",
    },
    Pending: {
        icon: Hourglass,
        className: "bg-orange-100 text-orange-700",
    },
};

export default function InterviewStatusBadge({ status }) {
    const config = STATUS_CONFIG[status] || {
        icon: Clock3,
        className: "bg-slate-100 text-slate-700",
    };

    const Icon = config.icon;

    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${config.className}`}
        >
            <Icon size={16} />
            {status || "Unknown"}
        </span>
    );
}