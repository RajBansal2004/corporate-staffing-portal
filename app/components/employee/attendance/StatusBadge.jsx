"use client";

import {
    CheckCircle2,
    XCircle,
    Clock3,
    Plane,
    CalendarDays,
    Coffee,
} from "lucide-react";

export default function StatusBadge({
    status = "-",
}) {
    const styles = {
        Present: {
            bg: "bg-emerald-50 border-emerald-200 text-emerald-700",
            icon: CheckCircle2,
        },
        Absent: {
            bg: "bg-rose-50 border-rose-200 text-rose-700",
            icon: XCircle,
        },
        "Half Day": {
            bg: "bg-amber-50 border-amber-200 text-amber-700",
            icon: Clock3,
        },
        Leave: {
            bg: "bg-purple-50 border-purple-200 text-purple-700",
            icon: Plane,
        },
        Holiday: {
            bg: "bg-blue-50 border-blue-200 text-blue-700",
            icon: CalendarDays,
        },
        "Week Off": {
            bg: "bg-slate-100 border-slate-200 text-slate-700",
            icon: Coffee,
        },
    };

    const current = styles[status] || {
        bg: "bg-slate-50 border-slate-200 text-slate-700",
        icon: Clock3,
    };

    const Icon = current.icon;

    return (
        <span
            className={`
                inline-flex
                items-center
                gap-1.5
                px-2.5
                py-1
                rounded-full
                border
                text-xs
                font-bold
                ${current.bg}
            `}
        >
            <Icon size={13} />
            {status}
        </span>
    );
}