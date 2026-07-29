"use client";

import {
    CheckCircle2,
    Clock3,
    XCircle,
    Ban,
} from "lucide-react";

const STATUS = {
    Pending: {
        icon: Clock3,
        classes:
            "bg-amber-50 text-amber-700 border border-amber-200",
    },

    Approved: {
        icon: CheckCircle2,
        classes:
            "bg-green-50 text-green-700 border border-green-200",
    },

    Rejected: {
        icon: XCircle,
        classes:
            "bg-red-50 text-red-700 border border-red-200",
    },

    Cancelled: {
        icon: Ban,
        classes:
            "bg-slate-100 text-slate-700 border border-slate-200",
    },
};

export default function LeaveStatusBadge({

    status = "Pending",

}) {

    const config =
        STATUS[status] || STATUS.Pending;

    const Icon = config.icon;

    return (

        <span
            className={`
                inline-flex
                items-center
                gap-2
                rounded-full
                px-3
                py-1.5
                text-xs
                font-semibold
                ${config.classes}
            `}
        >

            <Icon size={14} />

            {status}

        </span>

    );

}