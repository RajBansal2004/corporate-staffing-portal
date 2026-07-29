"use client";

import { ChevronDown } from "lucide-react";
import VisitorsChart from "./VisitorsChart";

export default function WebsiteVisitors({

    visitors = 0,
    chartData = [],

}) {

    return (

        <div
            className="
                h-full
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
            "
        >

            {/* Header */}

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h3 className="text-lg font-semibold text-[#1E2A52]">

                        Website Visitors

                    </h3>

                    <p className="mt-1 text-sm text-slate-500">

                        Visitor analytics overview

                    </p>

                </div>

                <button
                    className="
                        flex
                        h-10
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        px-4
                        text-sm
                        text-slate-600
                        hover:bg-slate-50
                    "
                >
                    This Month
                    <ChevronDown size={16} />
                </button>

            </div>

            {/* Total */}

            <div className="">

                <h2 className="text-5xl font-bold text-[#0D3B8E]">

                    {Number(visitors).toLocaleString()}

                </h2>

                <p className="mt-2 text-sm text-green-600">

                    Total Visitors

                </p>

            </div>

            {/* Chart */}

            <VisitorsChart data={chartData} />

        </div>

    );

}