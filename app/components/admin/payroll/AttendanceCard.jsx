"use client";

import {
    CalendarDays,
    CheckCircle2,
    XCircle,
    Clock3,
    Plane,
    PlaneTakeoff,
    CalendarHeart,
    CalendarCheck2,
    CalendarRange,
    CircleOff,
    Timer,
} from "lucide-react";

export default function AttendanceCard({ payroll }) {

    const cards = [
        {
            title: "Working Days",
            value: payroll.workingDays,
            icon: CalendarDays,
            color: "blue",
        },
        {
            title: "Present",
            value: payroll.presentDays,
            icon: CheckCircle2,
            color: "green",
        },
        {
            title: "Absent",
            value: payroll.absentDays,
            icon: XCircle,
            color: "red",
        },
        {
            title: "Half Days",
            value: payroll.halfDays,
            icon: Clock3,
            color: "amber",
        },
        {
            title: "Paid Leave",
            value: payroll.paidLeaveDays,
            icon: Plane,
            color: "emerald",
        },
        {
            title: "Unpaid Leave",
            value: payroll.unpaidLeaveDays,
            icon: PlaneTakeoff,
            color: "orange",
        },
        {
            title: "Holiday",
            value: payroll.holidayDays,
            icon: CalendarHeart,
            color: "pink",
        },
        {
            title: "Week Off",
            value: payroll.weekOffDays,
            icon: CalendarCheck2,
            color: "indigo",
        },
        {
            title: "Payable Days",
            value: payroll.payableDays,
            icon: CalendarRange,
            color: "cyan",
        },
        {
            title: "LOP Days",
            value: payroll.lopDays,
            icon: CircleOff,
            color: "rose",
        },
        {
            title: "OT Hours",
            value: payroll.overtimeHours,
            icon: Timer,
            color: "violet",
        },
    ];

    const colorMap = {
        blue: {
            bg: "bg-blue-50",
            icon: "text-blue-600",
            value: "text-blue-700",
        },
        green: {
            bg: "bg-green-50",
            icon: "text-green-600",
            value: "text-green-700",
        },
        red: {
            bg: "bg-red-50",
            icon: "text-red-600",
            value: "text-red-700",
        },
        amber: {
            bg: "bg-amber-50",
            icon: "text-amber-600",
            value: "text-amber-700",
        },
        emerald: {
            bg: "bg-emerald-50",
            icon: "text-emerald-600",
            value: "text-emerald-700",
        },
        orange: {
            bg: "bg-orange-50",
            icon: "text-orange-600",
            value: "text-orange-700",
        },
        pink: {
            bg: "bg-pink-50",
            icon: "text-pink-600",
            value: "text-pink-700",
        },
        indigo: {
            bg: "bg-indigo-50",
            icon: "text-indigo-600",
            value: "text-indigo-700",
        },
        cyan: {
            bg: "bg-cyan-50",
            icon: "text-cyan-600",
            value: "text-cyan-700",
        },
        rose: {
            bg: "bg-rose-50",
            icon: "text-rose-600",
            value: "text-rose-700",
        },
        violet: {
            bg: "bg-violet-50",
            icon: "text-violet-600",
            value: "text-violet-700",
        },
    };

    return (

        <div>

            <div className="mb-6">

                <h2 className="text-2xl font-bold text-slate-900">
                    Attendance Summary
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Attendance details for this payroll cycle
                </p>

            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">

                {cards.map((item) => {

                    const Icon = item.icon;
                    const theme = colorMap[item.color];

                    return (

                        <div
                            key={item.title}
                            className="
                                group
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                p-5
                                shadow-sm
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:border-[#0D3B8E]
                                hover:shadow-xl
                            "
                        >

                            <div className="flex items-center justify-between">

                                <div
                                    className={`
                                        flex
                                        h-11
                                        w-11
                                        items-center
                                        justify-center
                                        rounded-xl
                                        ${theme.bg}
                                    `}
                                >

                                    <Icon
                                        size={22}
                                        className={theme.icon}
                                    />

                                </div>

                                <span
                                    className={`
                                        text-3xl
                                        font-bold
                                        ${theme.value}
                                    `}
                                >
                                    {item.value ?? 0}
                                </span>

                            </div>

                            <div className="mt-5">

                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    {item.title}
                                </p>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );
}