"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis,
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
} from "recharts";

const monthlyData = [
    { month: "Jan", leave: 42 },
    { month: "Feb", leave: 35 },
    { month: "Mar", leave: 58 },
    { month: "Apr", leave: 61 },
    { month: "May", leave: 47 },
    { month: "Jun", leave: 66 },
];

const leaveTypeData = [
    { name: "Casual", value: 35 },
    { name: "Sick", value: 24 },
    { name: "Earned", value: 18 },
    { name: "LWP", value: 9 },
    { name: "Others", value: 14 },
];

const departmentData = [
    { department: "HR", total: 12 },
    { department: "Sales", total: 28 },
    { department: "IT", total: 16 },
    { department: "Support", total: 21 },
    { department: "Finance", total: 8 },
];

const COLORS = [
    "#2563eb",
    "#16a34a",
    "#f59e0b",
    "#dc2626",
    "#8b5cf6",
];

export default function LeaveAnalytics() {

    return (

        <div className="grid gap-6 xl:grid-cols-3">

            {/* Monthly Trend */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">

                <div className="mb-6">

                    <h2 className="text-xl font-bold">

                        Monthly Leave Trend

                    </h2>

                    <p className="text-sm text-slate-500">

                        Leave requests during the last six months.

                    </p>

                </div>

                <div className="h-80">

                    <ResponsiveContainer>

                        <LineChart data={monthlyData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="month" />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="leave"
                                stroke="#2563eb"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* Leave Type Distribution */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6">

                    <h2 className="text-xl font-bold">

                        Leave Distribution

                    </h2>

                    <p className="text-sm text-slate-500">

                        Leave type breakdown.

                    </p>

                </div>

                <div className="h-80">

                    <ResponsiveContainer>

                        <PieChart>

                            <Pie
                                data={leaveTypeData}
                                dataKey="value"
                                outerRadius={100}
                                label
                            >

                                {leaveTypeData.map((_, index) => (

                                    <Cell
                                        key={index}
                                        fill={COLORS[index]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                        </PieChart>

                    </ResponsiveContainer>

                </div>

            </div>

            {/* Department Wise */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">

                <div className="mb-6">

                    <h2 className="text-xl font-bold">

                        Department Wise Leaves

                    </h2>

                    <p className="text-sm text-slate-500">

                        Total leave requests by department.

                    </p>

                </div>

                <div className="h-96">

                    <ResponsiveContainer>

                        <BarChart data={departmentData}>

                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis dataKey="department" />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="total"
                                radius={[8,8,0,0]}
                                fill="#2563eb"
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

            </div>

        </div>

    );

}