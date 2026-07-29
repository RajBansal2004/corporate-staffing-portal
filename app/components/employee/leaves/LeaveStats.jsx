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
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600",
        valueColor: "text-amber-700",
        border: "border-amber-200",
        gradient: "from-amber-500 to-orange-500",
        description: "Waiting for approval",
    },
    {
        key: "approved",
        title: "Approved",
        icon: CheckCircle2,
        iconBg: "bg-emerald-100",
        iconColor: "text-emerald-600",
        valueColor: "text-emerald-700",
        border: "border-emerald-200",
        gradient: "from-emerald-500 to-green-500",
        description: "Successfully approved",
    },
    {
        key: "rejected",
        title: "Rejected",
        icon: XCircle,
        iconBg: "bg-rose-100",
        iconColor: "text-rose-600",
        valueColor: "text-rose-700",
        border: "border-rose-200",
        gradient: "from-rose-500 to-red-500",
        description: "Rejected requests",
    },
    {
        key: "cancelled",
        title: "Cancelled",
        icon: Ban,
        iconBg: "bg-slate-100",
        iconColor: "text-slate-600",
        valueColor: "text-slate-700",
        border: "border-slate-200",
        gradient: "from-slate-500 to-slate-700",
        description: "Cancelled leaves",
    },
];

export default function LeaveStats({ stats }) {

    return (

        <section>

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">

                        Leave Overview

                    </h2>

                    <p className="mt-1 text-slate-500">

                        Quick summary of your leave requests.

                    </p>

                </div>

            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

                {statsConfig.map((item) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={item.key}
                            className={`group relative overflow-hidden rounded-3xl border ${item.border} bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                        >

                            {/* Gradient Top Border */}

                            <div
                                className={`absolute left-0 top-0 h-1 w-full bg-gradient-to-r ${item.gradient}`}
                            />

                            {/* Decorative Circle */}

                            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-slate-100/50 transition-all duration-500 group-hover:scale-150" />

                            <div className="relative flex items-start justify-between">

                                <div>

                                    <p className="text-sm font-medium text-slate-500">

                                        {item.title}

                                    </p>

                                    <h3
                                        className={`mt-3 text-4xl font-bold ${item.valueColor}`}
                                    >
                                        {stats?.[item.key] ?? 0}
                                    </h3>

                                </div>

                                <div
                                    className={`rounded-2xl p-4 ${item.iconBg}`}
                                >
                                    <Icon
                                        className={item.iconColor}
                                        size={24}
                                    />
                                </div>

                            </div>

                            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">

                                <TrendingUp
                                    size={16}
                                    className="text-emerald-500"
                                />

                                {item.description}

                            </div>

                        </div>

                    );

                })}

            </div>

        </section>

    );

}