"use client";

import {
    CheckCircle2,
    Clock3,
    TimerReset,
    AlarmClock,
} from "lucide-react";

export default function AttendanceSummary({
    attendance = [],
}) {
    const presentDays = attendance.filter(
        item => item.status === "Present"
    ).length;

    const lateDays = attendance.filter(
        item => (item.lateMinutes || 0) > 0
    ).length;

    const totalHours = attendance.reduce(
        (sum, item) => sum + (item.totalHours || 0),
        0
    );

    const overtimeHours = attendance.reduce(
        (sum, item) => sum + (item.overtimeHours || 0),
        0
    );

    const cards = [
        {
            title: "Present Days",
            value: presentDays,
            icon: CheckCircle2,
            iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
        },
        {
            title: "Late Days",
            value: lateDays,
            icon: AlarmClock,
            iconBg: "bg-amber-50 text-amber-600 border border-amber-100",
        },
        {
            title: "Working Hours",
            value: `${totalHours.toFixed(1)} h`,
            icon: Clock3,
            iconBg: "bg-blue-50 text-[#0D3B8E] border border-blue-100",
        },
        {
            title: "Overtime",
            value: `${overtimeHours.toFixed(1)} h`,
            icon: TimerReset,
            iconBg: "bg-purple-50 text-purple-600 border border-purple-100",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.title}
                        className="rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    {card.title}
                                </p>

                                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2 text-[#0B2A66] tracking-tight">
                                    {card.value}
                                </h2>
                            </div>

                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg} shadow-2xs`}>
                                <Icon size={22} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}