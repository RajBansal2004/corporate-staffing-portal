"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import VisitorsTooltip
    from "./VisitorsTooltip";


function formatCompact(
    value
) {

    return new Intl.NumberFormat(
        "en",
        {
            notation: "compact",
        }
    ).format(value);

}


function useIsMobile() {

    const [
        isMobile,
        setIsMobile
    ] = useState(false);


    useEffect(() => {

        function check() {

            setIsMobile(
                window.innerWidth < 640
            );

        }


        check();


        window.addEventListener(
            "resize",
            check
        );


        return () => {

            window.removeEventListener(
                "resize",
                check
            );

        };

    }, []);


    return isMobile;

}


export default function VisitorsChart({
    data = [],
}) {

    const chartData =
        Array.isArray(data)
            ? data
            : [];


    const isMobile =
        useIsMobile();


    const xAxisInterval =
        isMobile
            ? Math.max(
                0,
                Math.ceil(
                    chartData.length / 4
                ) - 1
            )
            : 0;


    // =====================================================
    // EMPTY STATE
    // =====================================================

    if (
        chartData.length === 0
    ) {

        return (

            <div
                className="
                    mt-6
                    flex
                    h-[200px]
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-dashed
                    border-slate-200
                    bg-slate-50/40
                "
            >

                <p
                    className="
                        text-sm
                        font-medium
                        text-slate-400
                    "
                >
                    No visitor data available
                </p>

            </div>

        );

    }


    return (

        <div
            className="
                mt-6
                h-[200px]
            "
        >

            <ResponsiveContainer
                width="100%"
                height="100%"
            >

                <AreaChart
                    data={chartData}
                    margin={{
                        top: 10,
                        left: 8,
                        right: 16,
                        bottom: 0,
                    }}
                >

                    <defs>

                        <linearGradient
                            id="visitorsFill"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >

                            <stop
                                offset="0%"
                                stopColor="#2563EB"
                                stopOpacity={0.32}
                            />

                            <stop
                                offset="60%"
                                stopColor="#2563EB"
                                stopOpacity={0.06}
                            />

                            <stop
                                offset="100%"
                                stopColor="#2563EB"
                                stopOpacity={0}
                            />

                        </linearGradient>

                    </defs>


                    <CartesianGrid
                        vertical={false}
                        stroke="#EEF2F7"
                        strokeDasharray="4 8"
                    />


                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={12}
                        interval={
                            xAxisInterval
                        }
                        tick={{
                            fill: "#97A3B7",
                            fontSize: 12,
                            fontWeight: 500,
                        }}
                    />


                    <YAxis
                        tickLine={false}
                        axisLine={false}
                        width={40}
                        allowDecimals={false}
                        tickFormatter={
                            formatCompact
                        }
                        tick={{
                            fill: "#97A3B7",
                            fontSize: 11,
                            fontWeight: 500,
                        }}
                    />


                    <Tooltip
                        content={
                            <VisitorsTooltip />
                        }
                        cursor={{
                            stroke:
                                "#0D3B8E",
                            strokeWidth: 1,
                            strokeDasharray:
                                "4 4",
                        }}
                    />


                    <Area
                        dataKey="visitors"
                        stroke="#2563EB"
                        strokeWidth={3.5}
                        strokeLinecap="round"
                        fill="url(#visitorsFill)"
                        dot={false}
                        activeDot={{
                            r: 7,
                            fill: "#fff",
                            stroke:
                                "#2563EB",
                            strokeWidth: 3.5,
                        }}
                        type="monotone"
                        animationDuration={900}
                    />

                </AreaChart>

            </ResponsiveContainer>

        </div>

    );

}