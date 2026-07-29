"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    Tooltip
} from "recharts";

import visitorsData from "./visitorsData";
import VisitorsTooltip from "./VisitorsTooltip";

export default function VisitorsChart() {

    return (

        <div className="h-[250px]">

            <ResponsiveContainer width="100%" height="100%">

                <LineChart data={visitorsData}>

                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                        tick={{
                            fill:"#97A3B7",
                            fontSize:13
                        }}
                    />

                    <Tooltip
                        content={<VisitorsTooltip />}
                        cursor={false}
                    />

                    <Line
                        dataKey="visitors"
                        stroke="#2563EB"
                        strokeWidth={4}
                        dot={{
                            r:4,
                            fill:"#2563EB",
                            stroke:"#fff",
                            strokeWidth:3
                        }}
                        activeDot={{
                            r:6
                        }}
                        type="monotone"
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>

    );

}