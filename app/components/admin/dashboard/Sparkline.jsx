"use client";

import { Line, LineChart, ResponsiveContainer } from "recharts";
import { useMounted } from "../../../hooks/useMounted";

export default function Sparkline({ data, color }) {
    const points = (data || []).map((value, index) => ({ index, value }));
    const mounted = useMounted();

    return (
        <div className="h-10 w-20">
            {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={points} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={color}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
