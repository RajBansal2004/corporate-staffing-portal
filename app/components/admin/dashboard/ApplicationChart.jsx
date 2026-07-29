"use client";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
} from "recharts";

const COLORS = [
    "#2563EB",
    "#7C3AED",
    "#10B981",
    "#EF4444",
    "#F59E0B",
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

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6">

                <h3 className="text-xl font-semibold text-[#0D3B8E]">

                    Job Applications

                </h3>

                <p className="mt-1 text-sm text-slate-500">

                    Status Wise Applications

                </p>

            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

                {/* Left Chart */}

                <div className="h-[300px] w-full lg:w-[45%]">

                    <ResponsiveContainer
                        width="100%"
                        height="100%"
                    >

                        <PieChart>

                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={70}
                                outerRadius={100}
                                paddingAngle={2}
                            >

                                {

                                    chartData.map((item, index) => (

                                        <Cell
                                            key={index}
                                            fill={
                                                COLORS[
                                                index %
                                                COLORS.length
                                                ]
                                            }
                                        />

                                    ))

                                }

                            </Pie>

                        </PieChart>

                    </ResponsiveContainer>

                </div>

                {/* Right */}

                <div className="w-full space-y-4 lg:w-[55%]">

                    {

                        chartData.length ?

                            chartData.map((item, index) => (

                                <div
                                    key={item.name}
                                    className="flex items-center justify-between px-5 py-4"
                                >

                                    <div className="flex items-center gap-3">

                                        <span
                                            className="h-3.5 w-3.5 rounded-full"
                                            style={{
                                                background:
                                                    COLORS[
                                                    index %
                                                    COLORS.length
                                                    ],
                                            }}
                                        />

                                        <span className="font-medium text-slate-700">

                                            {item.name}

                                        </span>

                                    </div>

                                    <span className="text-lg font-bold text-[#0D3B8E]">

                                        {item.value}

                                    </span>

                                </div>

                            ))

                            :

                            <div className="py-20 text-center text-slate-400">

                                No Applications Found

                            </div>

                    }

                </div>

            </div>

        </div>

    );

}