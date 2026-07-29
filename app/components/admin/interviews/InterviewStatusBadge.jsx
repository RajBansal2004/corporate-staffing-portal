"use client";

import {
    CalendarClock,
    CheckCircle2,
    XCircle,
    Clock3,
    RotateCcw,
    Ban,
} from "lucide-react";

export default function InterviewStatusBadge({

    status,

}) {

    const styles = {

        Scheduled: {

            icon: CalendarClock,

            className:
                "bg-blue-100 text-blue-700 border-blue-200",

        },

        Completed: {

            icon: CheckCircle2,

            className:
                "bg-green-100 text-green-700 border-green-200",

        },

        Selected: {

            icon: CheckCircle2,

            className:
                "bg-emerald-100 text-emerald-700 border-emerald-200",

        },

        Rejected: {

            icon: XCircle,

            className:
                "bg-red-100 text-red-700 border-red-200",

        },

        Cancelled: {

            icon: Ban,

            className:
                "bg-slate-200 text-slate-700 border-slate-300",

        },

        Rescheduled: {

            icon: RotateCcw,

            className:
                "bg-amber-100 text-amber-700 border-amber-200",

        },

    };

    const config =

        styles[status] || {

            icon: Clock3,

            className:
                "bg-slate-100 text-slate-700 border-slate-200",

        };

    const Icon = config.icon;

    return (

        <span

            className={`
            inline-flex
            items-center
            gap-2

            rounded-full

            border

            px-3
            py-1.5

            text-xs
            font-semibold

            ${config.className}
            `}

        >

            <Icon size={14} />

            {status || "Pending"}

        </span>

    );

}   