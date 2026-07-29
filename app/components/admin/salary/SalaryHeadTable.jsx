"use client";

import {
    Pencil,
    Trash2,
    IndianRupee,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function SalaryHeadTable({

    data = [],

    loading,

    onDelete,

}) {
    const router = useRouter();
    const getHeadTypeBadge = (type) => {

        switch (type) {

            case "Earning":

                return "bg-green-100 text-green-700";

            case "Deduction":

                return "bg-red-100 text-red-700";

            case "Employer Contribution":

                return "bg-purple-100 text-purple-700";

            default:

                return "bg-gray-100 text-gray-700";

        }

    };

    const getStatusBadge = (status) => {

        return status === "Active"

            ? "bg-green-100 text-green-700"

            : "bg-red-100 text-red-700";

    };

    if (loading) {

        return (

            <div className="rounded-xl border bg-white p-12 text-center">

                Loading Salary Heads...

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">
                <table className="min-w-full whitespace-nowrap">
                    <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                                Salary Head
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Type
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Calculation
                            </th>

                            <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">
                                Value
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Taxable
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Sort
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Status
                            </th>

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={8}
                                    className="py-16 text-center text-slate-500"
                                >
                                    No Salary Heads Found
                                </td>
                            </tr>
                        ) : (
                            data.map((item, index) => (
                                <tr
                                    key={item._id}
                                    className={`transition hover:bg-blue-50 ${index % 2 === 0
                                        ? "bg-white"
                                        : "bg-slate-50/40"
                                        }`}
                                >
                                    {/* Head */}

                                    <td className="px-6 py-5">
                                        <div>
                                            <h3 className="font-semibold text-slate-800">
                                                {item.headName}
                                            </h3>

                                            <p className="text-xs text-slate-500 mt-1">
                                                {item.headCode}
                                            </p>
                                        </div>
                                    </td>

                                    {/* Type */}

                                    <td className="px-6 py-5 text-center">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getHeadTypeBadge(
                                                item.headType
                                            )}`}
                                        >
                                            {item.headType}
                                        </span>
                                    </td>

                                    {/* Calculation */}

                                    <td className="px-6 py-5 text-center font-medium text-slate-700">
                                        {item.calculationType}
                                    </td>

                                    {/* Value */}

                                    <td className="px-6 py-5 text-right">
                                        <div className="flex justify-end items-center gap-1 font-semibold text-[#0D3B8E]">
                                            <IndianRupee size={15} />

                                            {item.calculationType === "Percentage"
                                                ? `${item.calculationValue}%`
                                                : Number(
                                                    item.calculationValue ?? 0
                                                ).toLocaleString()}
                                        </div>
                                    </td>

                                    {/* Taxable */}

                                    <td className="px-6 py-5 text-center">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.taxable
                                                ? "bg-green-100 text-green-700"
                                                : "bg-slate-100 text-slate-600"
                                                }`}
                                        >
                                            {item.taxable ? "Yes" : "No"}
                                        </span>
                                    </td>

                                    {/* Sort */}

                                    <td className="px-6 py-5 text-center font-semibold text-slate-700">
                                        {item.sortOrder}
                                    </td>

                                    {/* Status */}

                                    <td className="px-6 py-5 text-center">
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadge(
                                                item.status
                                            )}`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    {/* Actions */}

                                    <td className="px-6 py-5">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => {
                                                    router.push(`/admin/salary-heads/edit/${item._id}`);
                                                }}
                                                className="rounded-lg border border-blue-200 bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() => onDelete(item._id)}
                                                className="rounded-lg border border-red-200 bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

        </div>

    );

}