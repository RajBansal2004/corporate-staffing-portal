"use client";

import { useEffect, useRef, useState } from "react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";
import { PieChart as PieIcon, ChevronDown } from "lucide-react";

const RANGE_OPTIONS = ["This Week", "This Month", "This Quarter", "This Year"];

const ZERO_STATE = [
    { status: "Selected", count: 0 },
    { status: "Pending", count: 0 },
    { status: "Interview", count: 0 },
    { status: "Rejected", count: 0 },
];

const STATUS_COLORS = {
    Selected: "#22c55e",
    Pending: "#f59e0b",
    Rejected: "#ef4444",
    Interview: "#8b5cf6",
    "Interview Scheduled": "#8b5cf6",
    "Interview Completed": "#7c3aed",
    Shortlisted: "#3b82f6",
    Applied: "#94a3b8",
};

const FALLBACK_COLORS = ["#0D3B8E", "#2563EB", "#60A5FA", "#93C5FD", "#1E40AF", "#94A3B8"];

function colorFor(status, index) {
    return STATUS_COLORS[status] || FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}

export default function EmployeeOverview({ statusBreakdown = [] }) {

    const [range, setRange] = useState("This Month");
    const [rangeOpen, setRangeOpen] = useState(false);
    const rangeRef = useRef(null);

    const items = statusBreakdown.length > 0 ? statusBreakdown : ZERO_STATE;

    const total = items.reduce((sum, s) => sum + (s.count || 0), 0);

    const pieData = total > 0 ? items : [{ status: "empty", count: 1 }];

    useEffect(() => {
        function handleClickOutside(e) {
            if (rangeRef.current && !rangeRef.current.contains(e.target)) {
                setRangeOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div
            className="
                h-full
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
            <div className="mb-5 flex items-center justify-between gap-3">

                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                        <PieIcon size={16} className="text-[#0D3B8E]" />
                    </div>
                    <h3 className="truncate text-[15px] font-bold tracking-tight text-slate-900">
                        Employee Overview
                    </h3>
                </div>

                <div className="relative shrink-0" ref={rangeRef}>

                    <button
                        type="button"
                        onClick={() => setRangeOpen((v) => !v)}
                        className={`
                            flex
                            h-8
                            shrink-0
                            items-center
                            gap-1.5
                            whitespace-nowrap
                            rounded-full
                            border
                            px-3
                            text-xs
                            font-medium
                            transition
                            ${
                                rangeOpen
                                    ? "border-[#2563EB] text-[#2563EB]"
                                    : "border-slate-200 text-slate-500 hover:border-[#2563EB]/40 hover:bg-[#EEF4FF] hover:text-[#0D3B8E]"
                            }
                        `}
                    >
                        {range}
                        <ChevronDown size={14} className={`transition-transform ${rangeOpen ? "rotate-180" : ""}`} />
                    </button>

                    {rangeOpen && (
                        <div
                            className="
                                absolute
                                right-0
                                top-full
                                z-10
                                mt-2
                                w-44
                                max-w-[calc(100vw-2rem)]
                                overflow-hidden
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                py-1.5
                                shadow-xl
                            "
                        >
                            {RANGE_OPTIONS.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => {
                                        setRange(option);
                                        setRangeOpen(false);
                                    }}
                                    className={`
                                        block
                                        w-full
                                        px-3.5
                                        py-2
                                        text-left
                                        text-xs
                                        font-medium
                                        transition
                                        ${
                                            option === range
                                                ? "bg-[#EEF4FF] text-[#0D3B8E]"
                                                : "text-slate-600 hover:bg-slate-50"
                                        }
                                    `}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}

                </div>

            </div>

            <div className="flex flex-col items-center gap-6">

                <div className="relative h-[160px] w-[160px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                dataKey="count"
                                nameKey="status"
                                cx="50%"
                                cy="50%"
                                innerRadius={52}
                                outerRadius={76}
                                paddingAngle={total > 0 ? 2 : 0}
                                startAngle={90}
                                endAngle={-270}
                                stroke="none"
                                isAnimationActive={false}
                            >
                                {total > 0
                                    ? items.map((s, index) => (
                                        <Cell key={s.status} fill={colorFor(s.status, index)} />
                                    ))
                                    : <Cell key="empty" fill="#E2E8F0" />
                                }
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>

                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                            {total}
                        </span>
                        <span className="text-[11px] font-medium text-slate-400">Total</span>
                    </div>
                </div>

                <div className="w-full min-w-0 space-y-2.5">
                    {items.map((s, index) => {
                        const pct = total ? ((s.count / total) * 100).toFixed(1) : "0.0";
                        return (
                            <div key={s.status} className="flex items-center justify-between gap-2 text-sm">
                                <div className="flex min-w-0 items-center gap-2">
                                    <span
                                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                                        style={{ background: total > 0 ? colorFor(s.status, index) : "#CBD5E1" }}
                                    />
                                    <span className="truncate font-medium text-slate-600">{s.status}</span>
                                </div>
                                <span className="shrink-0 text-xs font-bold text-slate-800">
                                    {pct}% <span className="font-medium text-slate-400">({s.count})</span>
                                </span>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
