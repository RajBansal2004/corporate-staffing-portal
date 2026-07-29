"use client";

import {

    CheckCircle2,

    Clock3,

    Wallet,

    XCircle,

    Loader2

} from "lucide-react";

const STATUS = {

    Draft: {

        label: "Draft",

        icon: Clock3,

        className: `
            bg-amber-50
            text-amber-700
            border
            border-amber-200
        `

    },

    Approved: {

        label: "Approved",

        icon: CheckCircle2,

        className: `
            bg-blue-50
            text-blue-700
            border
            border-blue-200
        `

    },

    Paid: {

        label: "Paid",

        icon: Wallet,

        className: `
            bg-emerald-50
            text-emerald-700
            border
            border-emerald-200
        `

    },

    Rejected: {

        label: "Rejected",

        icon: XCircle,

        className: `
            bg-red-50
            text-red-700
            border
            border-red-200
        `

    },

    Processing: {

        label: "Processing",

        icon: Loader2,

        className: `
            bg-violet-50
            text-violet-700
            border
            border-violet-200
        `

    }

};

export default function PayrollStatusBadge({

    status = "Draft"

}) {

    const config =

        STATUS[status] ||

        STATUS.Draft;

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
                ${config.className}
            `}
        >

            <Icon

                size={14}

                className={
                    status === "Processing"

                        ? "animate-spin"

                        : ""
                }

            />

            {config.label}

        </span>

    );

}