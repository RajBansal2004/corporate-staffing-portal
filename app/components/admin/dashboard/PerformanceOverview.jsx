"use client";

import { Gauge, TrendingUp } from "lucide-react";

export default function PerformanceOverview({ score, trend }) {

    const hasScore = typeof score === "number";
    const clamped = hasScore ? Math.min(100, Math.max(0, score)) : 0;

    const radius = 60;
    const circumference = Math.PI * radius;
    const dash = (clamped / 100) * circumference;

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
                p-6
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(13,59,142,0.14)]
            "
        >
            <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                    <Gauge size={16} className="text-[#0D3B8E]" />
                </div>
                <h3 className="text-base font-bold tracking-tight text-slate-900">
                    Performance Overview
                </h3>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center">

                <svg viewBox="0 0 140 80" className="w-full max-w-[200px]">
                    <path
                        d="M 10 70 A 60 60 0 0 1 130 70"
                        fill="none"
                        stroke="#EEF2F7"
                        strokeWidth="12"
                        strokeLinecap="round"
                    />
                    {hasScore && (
                        <path
                            d="M 10 70 A 60 60 0 0 1 130 70"
                            fill="none"
                            stroke="#2563EB"
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={`${dash} ${circumference}`}
                        />
                    )}
                </svg>

                <div className="-mt-6 text-center">
                    <div className="text-4xl font-extrabold tracking-tight text-slate-900">
                        {hasScore ? `${clamped}%` : "--"}
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-400">
                        Overall Performance
                    </p>
                </div>

                {typeof trend === "number" && (
                    <span className="mt-3 flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                        <TrendingUp size={13} />
                        {trend}% vs last month
                    </span>
                )}

            </div>
        </div>
    );
}
