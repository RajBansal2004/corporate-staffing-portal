"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe } from "lucide-react";
import VisitorsChart from "./VisitorsChart";
import { DEMO_VISITORS_TOTAL } from "./visitorsData";

const RANGE_OPTIONS = ["This Week", "This Month", "This Quarter", "This Year"];
const RANGE_POINT_COUNT = {
    "This Week": 7,
    "This Month": 30,
    "This Quarter": 90,
    "This Year": Infinity,
};

export default function WebsiteVisitors({

    visitors = 0,
    chartData = [],

}) {

    const [range, setRange] = useState("This Month");
    const [rangeOpen, setRangeOpen] = useState(false);
    const rangeRef = useRef(null);

    const visibleChartData = Number.isFinite(RANGE_POINT_COUNT[range])
        ? chartData.slice(-RANGE_POINT_COUNT[range])
        : chartData;

    const visitorsTotal = visitors > 0 ? visitors : DEMO_VISITORS_TOTAL;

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
                hover:shadow-[0_16px_32px_-12px_rgba(15,61,46,0.14)]
            "
        >

            {/* Header */}

            <div className="mb-6 flex items-start justify-between gap-3">

                <div className="flex min-w-0 items-start gap-3">

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-2xl
                            bg-gradient-to-br
                            from-[#EEF4FF]
                            to-[#DCE8FF]
                        "
                    >
                        <Globe size={20} className="text-[#0D3B8E]" />
                    </div>

                    <div className="min-w-0">

                        <h3 className="truncate text-[15px] font-bold leading-snug tracking-tight text-slate-900">

                            Website Visitors

                        </h3>

                        <p className="mt-0.5 truncate text-xs leading-snug text-slate-500">

                            Visitor analytics overview

                        </p>

                    </div>

                </div>

                <div className="relative shrink-0" ref={rangeRef}>

                    <button
                        type="button"
                        onClick={() => setRangeOpen((v) => !v)}
                        className="
                            flex
                            h-8
                            shrink-0
                            items-center
                            gap-1.5
                            whitespace-nowrap
                            rounded-full
                            border
                            border-slate-200
                            bg-slate-50/60
                            px-3
                            text-xs
                            font-medium
                            text-slate-600
                            transition
                            hover:border-[#2563EB]/40
                            hover:bg-[#EEF4FF]
                            hover:text-[#0D3B8E]
                        "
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

            {/* Total */}

            <div className="flex items-end gap-3">

                <h2 className="text-[2rem] font-extrabold leading-none tracking-tight text-slate-900">

                    {Number(visitorsTotal).toLocaleString()}

                </h2>

                <span
                    className="
                        mb-1.5
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-full
                        bg-blue-50
                        px-3
                        py-1
                        text-xs
                        font-bold
                        text-[#0D3B8E]
                    "
                >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    Total Visitors
                </span>

            </div>

            {/* Chart */}

            <VisitorsChart data={visibleChartData} />

        </div>

    );

}
