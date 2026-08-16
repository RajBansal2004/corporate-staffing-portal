"use client";

import { UserCheck2, CalendarClock, Video, UserPlus2, ListChecks } from "lucide-react";

export default function TodaysOverview({ overview }) {

    const rows = [
        {
            label: "Employees Present",
            value: overview?.employeesPresent,
            icon: UserCheck2,
            tint: "bg-[#EEF4FF] text-[#0D3B8E]",
        },
        {
            label: "On Leave",
            value: overview?.onLeave,
            icon: CalendarClock,
            tint: "bg-amber-50 text-amber-600",
        },
        {
            label: "Interviews Today",
            value: overview?.interviewsToday,
            icon: Video,
            tint: "bg-rose-50 text-rose-600",
        },
        {
            label: "New Hires",
            value: overview?.newHires,
            icon: UserPlus2,
            tint: "bg-emerald-50 text-emerald-600",
        },
    ];

    return (
        <div
            className="
                flex
                h-full
                flex-col
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-5
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(13,59,142,0.14)]
            "
        >
            <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                    <ListChecks size={15} className="text-[#0D3B8E]" />
                </div>
                <h3 className="text-[15px] font-bold leading-snug tracking-tight text-slate-900">
                    Today's Overview
                </h3>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-2.5">
                {rows.map((row) => {
                    const Icon = row.icon;
                    return (
                        <div
                            key={row.label}
                            className={`flex items-center gap-3 rounded-xl p-3 transition ${row.tint}`}
                        >
                            <Icon size={16} />

                            <div className="min-w-0">
                                <div className="text-base font-extrabold leading-tight text-slate-900">
                                    {row.value ?? "--"}
                                </div>
                                <div className="text-xs font-medium leading-snug text-slate-500">
                                    {row.label}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
