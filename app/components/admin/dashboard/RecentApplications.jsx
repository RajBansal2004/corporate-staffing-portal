"use client";

import { FileText } from "lucide-react";

const AVATAR_PALETTE = [
    ["#2563EB", "#1E40AF"],
    ["#7C3AED", "#5B21B6"],
    ["#0EA5E9", "#0369A1"],
    ["#F59E0B", "#B45309"],
    ["#EC4899", "#BE185D"],
    ["#0D3B8E", "#082F74"],
];

const STATUS_STYLES = {
    "selected": "bg-emerald-50 text-emerald-700",
    "interview": "bg-amber-50 text-amber-700",
    "shortlisted": "bg-blue-50 text-[#0D3B8E]",
    "under review": "bg-violet-50 text-violet-700",
    "rejected": "bg-rose-50 text-rose-700",
    "pending": "bg-slate-100 text-slate-600",
};

function statusClasses(status) {
    return STATUS_STYLES[(status || "pending").toLowerCase()] || STATUS_STYLES.pending;
}

function formatDate(value) {
    if (!value) return "-";
    return new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export default function RecentApplications({

    applications = [],

}) {

    return (

        <div
            className="
            bg-white
            rounded-3xl
            border
            border-slate-200/70
            shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            overflow-hidden
            transition-shadow
            duration-300
            hover:shadow-[0_16px_32px_-12px_rgba(15,61,46,0.14)]
            "
        >

            {/* Header */}

            <div
                className="
                flex
                items-center
                gap-3
                px-6
                py-5
                border-b
                border-slate-100
                "
            >

                <div
                    className="
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-gradient-to-br
                        from-[#EEF4FF]
                        to-[#DCE8FF]
                    "
                >
                    <FileText size={16} className="text-[#0D3B8E]" />
                </div>

                <h2 className="text-[16px] font-bold tracking-tight text-slate-900">

                    Recent Applications

                </h2>

            </div>

            {/* Body */}

            <div className="divide-y divide-slate-100">

                {

                    applications.length > 0 ?

                        applications.map((item, index) => {

                            const name =
                                item.candidate?.user?.name ||
                                item.candidate?.name ||
                                "Unknown";

                            const [from, to] = AVATAR_PALETTE[index % AVATAR_PALETTE.length];

                            return (

                                <div
                                    key={item._id}
                                    className="
                                    flex
                                    items-center
                                    justify-between
                                    gap-4
                                    px-6
                                    py-4
                                    transition-colors
                                    hover:bg-[#F7FBFF]
                                    "
                                >

                                    {/* Left */}

                                    <div className="flex min-w-0 items-center gap-4">

                                        <div
                                            className="
                                            w-11
                                            h-11
                                            shrink-0
                                            rounded-full
                                            text-white
                                            flex
                                            items-center
                                            justify-center
                                            font-bold
                                            text-sm
                                            ring-2
                                            ring-white
                                            shadow-md
                                            "
                                            style={{
                                                background: `linear-gradient(135deg, ${from}, ${to})`,
                                            }}
                                        >

                                            {

                                                name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")
                                                    .substring(0, 2)
                                                    .toUpperCase()

                                            }

                                        </div>

                                        <div className="min-w-0">

                                            <h3
                                                className="
                                                truncate
                                                text-[14px]
                                                font-semibold
                                                text-slate-800
                                                "
                                            >

                                                {name}

                                            </h3>

                                            <p
                                                className="
                                                truncate
                                                text-[13px]
                                                text-slate-500
                                                "
                                            >

                                                {item.job?.title || "-"}

                                            </p>

                                        </div>

                                    </div>

                                    {/* Right */}

                                    <div className="flex shrink-0 flex-col items-end gap-1.5">

                                        <span
                                            className={`
                                                rounded-full
                                                px-2.5
                                                py-1
                                                text-[11px]
                                                font-bold
                                                whitespace-nowrap
                                                ${statusClasses(item.status)}
                                            `}
                                        >

                                            {item.status || "Pending"}

                                        </span>

                                        <p
                                            className="
                                            text-[11px]
                                            font-medium
                                            text-slate-400
                                            whitespace-nowrap
                                            "
                                        >

                                            {formatDate(item.createdAt)}

                                        </p>

                                    </div>

                                </div>

                            );

                        })

                        :

                        (

                            <div className="flex flex-col items-center py-12 text-center">

                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                                    <FileText size={22} className="text-slate-400" />
                                </div>

                                <p className="mt-3 text-sm font-medium text-slate-500">
                                    No Recent Applications
                                </p>

                            </div>

                        )

                }

            </div>

        </div>

    );

}
