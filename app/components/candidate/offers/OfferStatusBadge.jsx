"use client";

import {

    Clock3,
    Send,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    FileEdit

} from "lucide-react";

export default function OfferStatusBadge({ status }) {

    const config = {

        Draft: {

            icon: FileEdit,

            label: "Draft",

            className:
                "bg-slate-100 text-slate-700 border-slate-200"

        },

        Sent: {

            icon: Send,

            label: "Sent",

            className:
                "bg-blue-100 text-blue-700 border-blue-200"

        },

        Accepted: {

            icon: CheckCircle2,

            label: "Accepted",

            className:
                "bg-green-100 text-green-700 border-green-200"

        },

        Rejected: {

            icon: XCircle,

            label: "Rejected",

            className:
                "bg-red-100 text-red-700 border-red-200"

        },

        Expired: {

            icon: AlertTriangle,

            label: "Expired",

            className:
                "bg-amber-100 text-amber-700 border-amber-200"

        }

    };

    const badge = config[status] || {

        icon: Clock3,

        label: status || "Pending",

        className:
            "bg-slate-100 text-slate-700 border-slate-200"

    };

    const Icon = badge.icon;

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
                ${badge.className}
            `}
        >

            <Icon size={14} />

            {badge.label}

        </span>

    );

}