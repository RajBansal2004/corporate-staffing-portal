"use client";

import {
    CheckCircle2,
    Clock3,
    CircleDashed,
} from "lucide-react";

export default function PayrollStatusBadge({

    status,

}) {

    const styles = {

        Paid: {

            icon: CheckCircle2,

            className:
                "bg-green-100 text-green-700 border-green-200",

        },

        Approved: {

            icon: Clock3,

            className:
                "bg-blue-100 text-blue-700 border-blue-200",

        },

        Draft: {

            icon: CircleDashed,

            className:
                "bg-yellow-100 text-yellow-700 border-yellow-200",

        },

    };

    const current =

        styles[status] ||

        {

            icon: CircleDashed,

            className:
                "bg-gray-100 text-gray-700 border-gray-200",

        };

    const Icon = current.icon;

    return (

        <span

            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${current.className}`}

        >

            <Icon size={14} />

            {status || "-"}

        </span>

    );

}