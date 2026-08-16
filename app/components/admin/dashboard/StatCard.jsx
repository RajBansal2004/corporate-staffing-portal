"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Sparkline from "./Sparkline";

const COLORS = {
    blue: { bg: "bg-[#e8f1fe]", text: "text-[#3b82f6]", solid: "#3b82f6" },
    green: { bg: "bg-[#e6f7f0]", text: "text-[#22b07d]", solid: "#22b07d" },
    orange: { bg: "bg-[#fdefe3]", text: "text-[#f5924a]", solid: "#f5924a" },
    purple: { bg: "bg-[#efedfe]", text: "text-[#6a5cf5]", solid: "#6a5cf5" },
};

function splitTrend(trend) {
    const match = /^([+-]?[\d,.]+%?)\s*(.*)$/.exec(trend || "");
    if (!match) return { lead: trend, rest: "" };
    return { lead: match[1], rest: match[2] };
}

export default function StatCard({
    title,
    value,
    icon: Icon,
    trend,
    color = "blue",
    sparkline,
    loading,
    href,
}) {
    const colors = COLORS[color] || COLORS.blue;
    const { lead, rest } = splitTrend(trend);

    return (
        <Link
            href={href || "#"}
            className="
                group
                block
                rounded-2xl
                border
                border-slate-200/70
                bg-white
                p-4
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#2563EB]/40
                hover:shadow-md
                sm:p-5
            "
        >
            <div className="flex items-center gap-3">
                <div
                    className={`
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        ${colors.bg}
                        transition-transform
                        duration-300
                        group-hover:scale-110
                    `}
                >
                    <Icon className={`h-5 w-5 ${colors.text}`} strokeWidth={2} />
                </div>

                <div className="min-w-0">
                    <p className="truncate text-[13px] text-slate-500">Total {title}</p>
                    <p className="mt-0.5 text-2xl font-bold text-slate-900">
                        {loading ? "--" : value}
                    </p>
                </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-1 text-xs">
                    <span className="flex shrink-0 items-center gap-0.5 font-semibold text-emerald-600">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        {lead}
                    </span>
                    {rest && <span className="truncate text-slate-400">{rest}</span>}
                </div>

                <Sparkline data={sparkline} color={colors.solid} />
            </div>
        </Link>
    );
}
