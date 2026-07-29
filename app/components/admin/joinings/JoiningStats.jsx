"use client";

import {
    Users,
    Clock3,
    BadgeCheck,
    UserCheck,
    XCircle,
    TrendingUp,
} from "lucide-react";

const cards = [
    {
        key: "total",
        title: "Total Joinings",
        icon: Users,
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600",
        valueColor: "text-slate-900",
    },
    {
        key: "pending",
        title: "Pending",
        icon: Clock3,
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600",
        valueColor: "text-amber-600",
    },
    {
        key: "approved",
        title: "Approved",
        icon: BadgeCheck,
        iconBg: "bg-indigo-100",
        iconColor: "text-indigo-600",
        valueColor: "text-indigo-600",
    },
    {
        key: "joined",
        title: "Joined",
        icon: UserCheck,
        iconBg: "bg-green-100",
        iconColor: "text-green-600",
        valueColor: "text-green-600",
    },
    {
        key: "cancelled",
        title: "Cancelled",
        icon: XCircle,
        iconBg: "bg-red-100",
        iconColor: "text-red-600",
        valueColor: "text-red-600",
    },
];

export default function JoiningStats({
    stats = {},
    loading = false,
}) {
    return (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.key}
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-500">
                                    {card.title}
                                </p>

                                {loading ? (
                                    <div className="mt-3 h-8 w-16 animate-pulse rounded bg-slate-200" />
                                ) : (
                                    <h2
                                        className={`mt-2 text-3xl font-bold ${card.valueColor}`}
                                    >
                                        {stats?.[card.key] ?? 0}
                                    </h2>
                                )}
                            </div>

                            <div
                                className={`rounded-xl p-3 ${card.iconBg}`}
                            >
                                <Icon
                                    className={`h-6 w-6 ${card.iconColor}`}
                                />
                            </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                            <TrendingUp className="h-4 w-4 text-green-500" />
                            Live Dashboard
                        </div>
                    </div>
                );
            })}
        </div>
    );
}