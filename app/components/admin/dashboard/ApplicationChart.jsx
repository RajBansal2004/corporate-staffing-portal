"use client";

import { FileStack, Briefcase } from "lucide-react";

const COLORS = [
    "#2563EB",
    "#14B8A6",
    "#F59E0B",
    "#7C3AED",
    "#EF4444",
    "#06B6D4",
];

export default function ApplicationChart({

    applications = [],

}) {

    // Status Wise Count

    const statusMap = {};

    applications.forEach((item) => {

        const status =
            item.status || "Pending";

        statusMap[status] =
            (statusMap[status] || 0) + 1;

    });

    const chartData = Object.keys(statusMap).map(

        (status) => ({

            name: status,

            value: statusMap[status],

        })

    );

    const max = Math.max(1, ...chartData.map((item) => item.value));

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
                p-5
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(15,61,46,0.14)]
            "
        >

            <div className="mb-4 flex items-center gap-2.5">

                <div
                    className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-gradient-to-br
                        from-[#EEF4FF]
                        to-[#DCE8FF]
                    "
                >
                    <FileStack size={15} className="text-[#0D3B8E]" />
                </div>

                <div className="min-w-0">

                    <h3 className="text-[15px] font-bold leading-snug tracking-tight text-slate-900">

                        Job Applications

                    </h3>

                    <p className="text-xs leading-snug text-slate-500">

                        Status wise applications

                    </p>

                </div>

            </div>

            {
                chartData.length ? (

                    <div className="space-y-3">

                        {

                            chartData.map((item, index) => {

                                const color = COLORS[index % COLORS.length];
                                const pct = Math.round((item.value / max) * 100);

                                return (

                                    <div key={item.name}>

                                        <div className="mb-1 flex items-center justify-between gap-2 text-sm">

                                            <div className="flex min-w-0 items-center gap-2">
                                                <span
                                                    className="h-2 w-2 shrink-0 rounded-full"
                                                    style={{ background: color }}
                                                />
                                                <span className="truncate font-medium text-slate-600">
                                                    {item.name}
                                                </span>
                                            </div>

                                            <span className="shrink-0 font-bold text-slate-800">
                                                {item.value}
                                            </span>
                                        </div>

                                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                            <div
                                                className="h-full rounded-full transition-all duration-500"
                                                style={{ width: `${pct}%`, background: color }}
                                            />
                                        </div>

                                    </div>

                                );

                            })

                        }

                    </div>

                ) : (

                    <div className="flex flex-1 flex-col items-center justify-center text-center">

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
                            <Briefcase size={22} className="text-slate-400" />
                        </div>

                        <h4 className="mt-3 text-sm font-semibold text-slate-700">
                            No Applications Yet
                        </h4>

                        <p className="mt-1 text-xs text-slate-400">
                            New applications will show up here.
                        </p>

                    </div>

                )
            }

        </div>

    );

}
