"use client";

import {
    Wallet,
    TrendingUp,
    TrendingDown,
    Landmark,
} from "lucide-react";

function formatCurrency(amount = 0) {

    return Number(amount).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }
    );

}

export default function SummaryCard({ payroll }) {

    const cards = [

        {
            title: "Gross Salary",
            value: payroll.grossSalary,
            icon: Wallet,
            color:
                "bg-blue-50 text-[#0D3B8E] border-blue-100",
        },

        {
            title: "Total Earnings",
            value: payroll.totalEarnings,
            icon: TrendingUp,
            color:
                "bg-emerald-50 text-emerald-600 border-emerald-100",
        },

        {
            title: "Total Deductions",
            value: payroll.totalDeductions,
            icon: TrendingDown,
            color:
                "bg-red-50 text-red-600 border-red-100",
        },

        {
            title: "Employer Contribution",
            value: payroll.employerContribution,
            icon: Landmark,
            color:
                "bg-violet-50 text-violet-600 border-violet-100",
        },

    ];

    return (

        <div className="space-y-6">

            {/* Heading */}

            <div>

                <h2 className="text-2xl font-bold text-slate-800">

                    Salary Summary

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Final payroll calculation overview

                </p>

            </div>

            {/* Summary Cards */}

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                {cards.map((item) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={item.title}
                            className="
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                p-5
                                shadow-sm
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:shadow-lg
                            "
                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-sm font-medium text-slate-500">

                                        {item.title}

                                    </p>

                                    <h3 className="mt-3 text-2xl font-bold text-slate-800">

                                        ₹ {formatCurrency(item.value)}

                                    </h3>

                                </div>

                                <div
                                    className={`
                                        flex
                                        h-14
                                        w-14
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        border
                                        ${item.color}
                                    `}
                                >

                                    <Icon size={24} />

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>
            {/* Net Salary */}

            <div
                className="
        relative
        overflow-hidden
        rounded-b-3xl
        bg-gradient-to-r
        from-[#0D3B8E]
        via-[#1748A6]
        to-[#0D3B8E]
        px-8
        py-10
        text-white
    "
            >

                {/* Background Blur */}

                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex flex-col items-center">

                    <div
                        className="
                mb-4
                rounded-full
                bg-white/15
                px-5
                py-2
                text-sm
                font-semibold
                uppercase
                tracking-[0.25em]
            "
                    >
                        Net Payable
                    </div>

                    <h1
                        className="
                text-4xl
                font-extrabold
                tracking-tight
                md:text-6xl
            "
                    >
                        ₹ {formatCurrency(payroll.netSalary)}
                    </h1>

                    <p className="mt-3 text-base text-blue-100">
                        Amount credited to employee account
                    </p>

                    <div
                        className="
                mt-8
                grid
                w-full
                max-w-3xl
                grid-cols-1
                gap-4
                sm:grid-cols-3
            "
                    >

                        <div
                            className="
                    rounded-2xl
                    border
                    border-white/15
                    bg-white/10
                    p-5
                    backdrop-blur-md
                "
                        >

                            <p className="text-xs uppercase tracking-widest text-blue-100">
                                Gross
                            </p>

                            <h4 className="mt-2 text-xl font-bold">
                                ₹ {formatCurrency(payroll.grossSalary)}
                            </h4>

                        </div>

                        <div
                            className="
                    rounded-2xl
                    border
                    border-white/15
                    bg-white/10
                    p-5
                    backdrop-blur-md
                "
                        >

                            <p className="text-xs uppercase tracking-widest text-blue-100">
                                Earnings
                            </p>

                            <h4 className="mt-2 text-xl font-bold text-green-300">
                                + ₹ {formatCurrency(payroll.totalEarnings)}
                            </h4>

                        </div>

                        <div
                            className="
                    rounded-2xl
                    border
                    border-white/15
                    bg-white/10
                    p-5
                    backdrop-blur-md
                "
                        >

                            <p className="text-xs uppercase tracking-widest text-blue-100">
                                Deductions
                            </p>

                            <h4 className="mt-2 text-xl font-bold text-red-300">
                                − ₹ {formatCurrency(payroll.totalDeductions)}
                            </h4>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}