"use client";

import {
    Wallet,
    MinusCircle,
} from "lucide-react";

export default function SalaryTable({

    earnings = [],

    deductions = [],

}) {

    const earningTotal = earnings.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );

    const deductionTotal = deductions.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );

    const maxRows = Math.max(
        earnings.length,
        deductions.length
    );

    const formatCurrency = (amount) =>
        `₹ ${Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    return (

        <div className="space-y-6">

            {/* Heading */}

            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">

                        Salary Breakdown

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Earnings and deductions for this payroll cycle.

                    </p>

                </div>

            </div>

            {/* Summary Cards */}

            <div className="grid gap-5 md:grid-cols-2">

                {/* Earnings */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-green-200
                        bg-green-50
                        p-5
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-green-700">

                                Total Earnings

                            </p>

                            <h3 className="mt-2 text-3xl font-bold text-green-700">

                                {formatCurrency(earningTotal)}

                            </h3>

                        </div>

                        <div
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                bg-green-100
                            "
                        >

                            <Wallet
                                size={28}
                                className="text-green-700"
                            />

                        </div>

                    </div>

                </div>

                {/* Deductions */}

                <div
                    className="
                        rounded-2xl
                        border
                        border-red-200
                        bg-red-50
                        p-5
                    "
                >

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-red-700">

                                Total Deductions

                            </p>

                            <h3 className="mt-2 text-3xl font-bold text-red-700">

                                {formatCurrency(deductionTotal)}

                            </h3>

                        </div>

                        <div
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                bg-red-100
                            "
                        >

                            <MinusCircle
                                size={28}
                                className="text-red-700"
                            />

                        </div>

                    </div>

                </div>

            </div>

            {/* Table */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">

                <div className="overflow-x-auto">

                    <table className="min-w-full">
                        <thead className="sticky top-0 z-10">

    <tr className="bg-slate-100">

        <th
            colSpan={2}
            className="
                border-b
                border-r
                border-slate-200
                bg-green-50
                px-6
                py-4
                text-left
                text-sm
                font-bold
                uppercase
                tracking-wide
                text-green-700
            "
        >
            Earnings
        </th>

        <th
            colSpan={2}
            className="
                border-b
                border-slate-200
                bg-red-50
                px-6
                py-4
                text-left
                text-sm
                font-bold
                uppercase
                tracking-wide
                text-red-700
            "
        >
            Deductions
        </th>

    </tr>

    <tr className="bg-white">

        <th
            className="
                border-b
                border-r
                border-slate-200
                px-6
                py-3
                text-left
                text-xs
                font-semibold
                uppercase
                tracking-wider
                text-slate-500
            "
        >
            Salary Head
        </th>

        <th
            className="
                border-b
                border-r
                border-slate-200
                px-6
                py-3
                text-right
                text-xs
                font-semibold
                uppercase
                tracking-wider
                text-slate-500
            "
        >
            Amount
        </th>

        <th
            className="
                border-b
                border-r
                border-slate-200
                px-6
                py-3
                text-left
                text-xs
                font-semibold
                uppercase
                tracking-wider
                text-slate-500
            "
        >
            Salary Head
        </th>

        <th
            className="
                border-b
                border-slate-200
                px-6
                py-3
                text-right
                text-xs
                font-semibold
                uppercase
                tracking-wider
                text-slate-500
            "
        >
            Amount
        </th>

    </tr>

</thead>
<tbody className="divide-y divide-slate-100">

    {Array.from({ length: maxRows }).map((_, index) => {

        const earning = earnings[index];
        const deduction = deductions[index];

        return (

            <tr
                key={index}
                className="
                    transition-all
                    duration-200
                    even:bg-slate-50/60
                    hover:bg-blue-50/40
                "
            >

                {/* Earnings Head */}

                <td
                    className="
                        border-r
                        border-slate-100
                        px-6
                        py-4
                        text-sm
                        font-medium
                        text-slate-700
                    "
                >
                    {earning?.headName || "-"}
                </td>

                {/* Earnings Amount */}

                <td
                    className="
                        border-r
                        border-slate-100
                        px-6
                        py-4
                        text-right
                    "
                >

                    {earning ? (

                        <span
                            className="
                                inline-flex
                                rounded-lg
                                bg-green-50
                                px-3
                                py-1
                                text-sm
                                font-semibold
                                text-green-700
                            "
                        >
                            {formatCurrency(earning.amount)}
                        </span>

                    ) : (

                        <span className="text-slate-400">-</span>

                    )}

                </td>

                {/* Deduction Head */}

                <td
                    className="
                        border-r
                        border-slate-100
                        px-6
                        py-4
                        text-sm
                        font-medium
                        text-slate-700
                    "
                >
                    {deduction?.headName || "-"}
                </td>

                {/* Deduction Amount */}

                <td
                    className="
                        px-6
                        py-4
                        text-right
                    "
                >

                    {deduction ? (

                        <span
                            className="
                                inline-flex
                                rounded-lg
                                bg-red-50
                                px-3
                                py-1
                                text-sm
                                font-semibold
                                text-red-700
                            "
                        >
                            {formatCurrency(deduction.amount)}
                        </span>

                    ) : (

                        <span className="text-slate-400">-</span>

                    )}

                </td>

            </tr>

        );

    })}

</tbody>
<tfoot>

    {/* Totals */}

    <tr className="border-t-2 border-slate-200 bg-slate-50">

        <td className="px-6 py-5">

            <div className="font-semibold text-slate-700">

                Total Earnings

            </div>

        </td>

        <td className="px-6 py-5 text-right">

            <span
                className="
                    inline-flex
                    rounded-xl
                    bg-green-100
                    px-4
                    py-2
                    text-base
                    font-bold
                    text-green-700
                "
            >
                {formatCurrency(earningTotal)}
            </span>

        </td>

        <td className="px-6 py-5">

            <div className="font-semibold text-slate-700">

                Total Deductions

            </div>

        </td>

        <td className="px-6 py-5 text-right">

            <span
                className="
                    inline-flex
                    rounded-xl
                    bg-red-100
                    px-4
                    py-2
                    text-base
                    font-bold
                    text-red-700
                "
            >
                {formatCurrency(deductionTotal)}
            </span>

        </td>

    </tr>

    {/* Net Salary */}

    <tr className="bg-[#0D3B8E]">

        <td
            colSpan={3}
            className="
                px-6
                py-6
                text-lg
                font-bold
                text-white
            "
        >
            Net Salary Payable
        </td>

        <td className="px-6 py-6 text-right">

            <span
                className="
                    inline-flex
                    rounded-xl
                    bg-white
                    px-5
                    py-2
                    text-xl
                    font-bold
                    text-[#0D3B8E]
                "
            >
                {formatCurrency(
                    earningTotal - deductionTotal
                )}
            </span>

        </td>

    </tr>

</tfoot>

                </table>

            </div>

        </div>

    </div>

);
}