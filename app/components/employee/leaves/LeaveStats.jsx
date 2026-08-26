"use client";

import {
    Clock3,
    CheckCircle2,
    XCircle,
    Ban,
    TrendingUp,
} from "lucide-react";

const statsConfig = [
    {
        key: "pending",
        title: "Pending",
        icon: Clock3,
        iconBg: "bg-amber-50 text-amber-600 border border-amber-100",
        valueColor: "text-[#0B2A66]",
        accentColor: "from-amber-500 to-amber-600",
        description: "Waiting for approval",
    },
    {
        key: "approved",
        title: "Approved",
        icon: CheckCircle2,
        iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100",
        valueColor: "text-[#0B2A66]",
        accentColor: "from-emerald-500 to-emerald-600",
        description: "Successfully approved",
    },
    {
        key: "rejected",
        title: "Rejected",
        icon: XCircle,
        iconBg: "bg-rose-50 text-rose-600 border border-rose-100",
        valueColor: "text-[#0B2A66]",
        accentColor: "from-rose-500 to-rose-600",
        description: "Rejected requests",
    },
    {
        key: "cancelled",
        title: "Cancelled",
        icon: Ban,
        iconBg: "bg-slate-100 text-slate-600 border border-slate-200",
        valueColor: "text-[#0B2A66]",
        accentColor: "from-slate-400 to-slate-600",
        description: "Cancelled leaves",
    },
];

export default function LeaveStats({ stats }) {
    return (
        <section className="space-y-4">
            <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#072352] tracking-tight">
                    Leave Overview
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500 font-medium">
                    Quick summary of your leave requests.
                </p>
            </div>

            <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statsConfig.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.key}
                            className="relative overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                        >
                            {/* Subtle Colored Top Accent Line */}
                            <div
                                className={`absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r ${item.accentColor}`}
                            />

                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                        {item.title}
                                    </p>

                                    <h3
                                        className={`mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight ${item.valueColor}`}
                                    >
                                        {stats?.[item.key] ?? 0}
                                    </h3>
                                </div>

                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl shrink-0 ${item.iconBg} shadow-2xs`}>
                                    <Icon size={20} />
                                </div>
                            </div>

                            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-slate-500 border-t border-slate-100 pt-3">
                                <TrendingUp
                                    size={14}
                                    className="text-emerald-500 shrink-0"
                                />
                                <span className="truncate">{item.description}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}