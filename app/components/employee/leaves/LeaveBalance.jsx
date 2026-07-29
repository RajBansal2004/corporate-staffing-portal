"use client";

import {
    Coffee,
    HeartPulse,
    BriefcaseBusiness,
    Baby,
    UserRound,
    Wallet,
} from "lucide-react";

const leaveTypes = [
    {
        key: "casual",
        title: "Casual Leave",
        total: 12,
        color: "#2563eb",
        icon: Coffee,
    },
    {
        key: "sick",
        title: "Sick Leave",
        total: 12,
        color: "#ef4444",
        icon: HeartPulse,
    },
    {
        key: "earned",
        title: "Earned Leave",
        total: 18,
        color: "#10b981",
        icon: BriefcaseBusiness,
    },
    {
        key: "maternity",
        title: "Maternity",
        total: 180,
        color: "#ec4899",
        icon: Baby,
    },
    {
        key: "paternity",
        title: "Paternity",
        total: 15,
        color: "#8b5cf6",
        icon: UserRound,
    },
    {
        key: "lwp",
        title: "Leave Without Pay",
        total: 0,
        color: "#64748b",
        icon: Wallet,
    },
];

function ProgressCircle({
    value,
    total,
    color,
}) {

    const percentage =
        total === 0
            ? 0
            : Math.min((value / total) * 100, 100);

    const radius = 44;

    const circumference = 2 * Math.PI * radius;

    const offset =
        circumference -
        (percentage / 100) * circumference;

    return (

        <svg
            width="110"
            height="110"
            viewBox="0 0 110 110"
        >

            <circle
                cx="55"
                cy="55"
                r={radius}
                stroke="#E2E8F0"
                strokeWidth="10"
                fill="none"
            />

            <circle
                cx="55"
                cy="55"
                r={radius}
                stroke={color}
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 55 55)"
            />

            <text
                x="50%"
                y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
                className="fill-slate-800 text-xl font-bold"
            >
                {value}
            </text>

        </svg>

    );

}

export default function LeaveBalance({
    balance,
}) {

    return (

        <section>

            <div className="mb-6">

                <h2 className="text-2xl font-bold text-slate-900">

                    Leave Balance

                </h2>

                <p className="mt-1 text-slate-500">

                    Remaining leave quota available for this year.

                </p>

            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                {leaveTypes.map((item) => {

                    const Icon = item.icon;

                    const remaining =
                        balance?.[item.key] ?? 0;

                    return (

                        <div
                            key={item.key}
                            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <h3 className="font-semibold text-slate-900">

                                        {item.title}

                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">

                                        Annual Allocation

                                    </p>

                                </div>

                                <div
                                    className="rounded-2xl p-3"
                                    style={{
                                        backgroundColor:
                                            item.color + "15",
                                    }}
                                >

                                    <Icon
                                        size={24}
                                        color={item.color}
                                    />

                                </div>

                            </div>

                            <div className="mt-6 flex justify-center">

                                <ProgressCircle
                                    value={remaining}
                                    total={item.total}
                                    color={item.color}
                                />

                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">

                                <div className="rounded-2xl bg-slate-50 p-4 text-center">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Remaining

                                    </p>

                                    <p className="mt-1 text-xl font-bold text-slate-800">

                                        {remaining}

                                    </p>

                                </div>

                                <div className="rounded-2xl bg-slate-50 p-4 text-center">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Total

                                    </p>

                                    <p className="mt-1 text-xl font-bold text-slate-800">

                                        {item.total}

                                    </p>

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </section>

    );

}