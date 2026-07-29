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
            bg: "bg-green-100",
            text: "text-green-700",
            icon: CheckCircle2,
        },

        Absent: {
            bg: "bg-red-100",
            text: "text-red-700",
            icon: XCircle,
        },

        "Half Day": {
            bg: "bg-amber-100",
            text: "text-amber-700",
            icon: Clock3,
        },

        Leave: {
            bg: "bg-purple-100",
            text: "text-purple-700",
            icon: Plane,
        },

        Holiday: {
            bg: "bg-blue-100",
            text: "text-blue-700",
            icon: CalendarDays,
        },

        "Week Off": {
            bg: "bg-slate-200",
            text: "text-slate-700",
            icon: Coffee,
        },

    };

    const current = styles[status] || {

        bg: "bg-gray-100",

        text: "text-gray-700",

        icon: Clock3,

    };

    const Icon = current.icon;

    return (

        <span
            className={`
                inline-flex
                items-center
                gap-2
                px-3
                py-1.5
                rounded-full
                text-xs
                font-semibold
                ${current.bg}
                ${current.text}
            `}
        >

            <Icon size={14} />

            {status}

        </span>

    );

}