"use client";

import Link from "next/link";

export default function LeaveBalance({
    leave,
    loading,
}) {
    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs animate-pulse h-full">
                <div className="flex items-center justify-between mb-4">
                    <div className="h-5 w-36 bg-slate-200 rounded" />
                    <div className="h-4 w-20 bg-slate-200 rounded" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-center"
                        >
                            <div className="h-3 w-20 bg-slate-200 rounded mx-auto" />
                            <div className="h-7 w-12 bg-slate-300 rounded mx-auto mt-3" />
                            <div className="h-3 w-10 bg-slate-100 rounded mx-auto mt-2" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const leaveCards = [
        {
            title: "Casual Leave",
            value: leave?.casual ?? 0,
        },
        {
            title: "Sick Leave",
            value: leave?.sick ?? 0,
        },
        {
            title: "Earned Leave",
            value: leave?.earned ?? 0,
        },
        {
            title: "Emergency Leave",
            value: leave?.emergency ?? 0,
        },
    ];

    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs h-full flex flex-col justify-between">
            <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                        Leave Balance
                    </h2>

                    <Link
                        href="/employee/leaves"
                        className="text-xs sm:text-sm font-semibold text-[#0D3B8E] hover:text-[#092B6B] hover:underline transition-colors"
                    >
                        View Details
                    </Link>
                </div>

                {/* 4 Metric Sub-Boxes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                    {leaveCards.map((item) => (
                        <div
                            key={item.title}
                            className="
                                rounded-xl
                                border
                                border-slate-100
                                bg-slate-50/70
                                p-3.5
                                sm:p-4
                                text-center
                                hover:bg-[#EEF4FF]/40
                                hover:border-blue-100
                                transition-all
                                duration-200
                                group
                            "
                        >
                            <p className="text-xs font-semibold text-slate-500 truncate">
                                {item.title}
                            </p>

                            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5 group-hover:text-[#0D3B8E] transition-colors">
                                {item.value}
                            </h3>

                            <p className="text-[11px] font-medium text-slate-400 mt-1">
                                Days
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}