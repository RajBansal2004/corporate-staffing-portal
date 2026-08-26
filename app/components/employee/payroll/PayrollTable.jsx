"use client";

import Link from "next/link";
import {
    Eye,
    Download,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import PayrollStatusBadge from "./PayrollStatusBadge";
import EmptyPayroll from "./EmptyPayroll";

export default function PayrollTable({
    payrolls = [],
    loading,
    page,
    totalPages,
    onPageChange,
}) {
    if (loading) {
        return (
            <div className="bg-white rounded-2xl sm:rounded-[20px] border border-slate-200/80 overflow-hidden shadow-xs">
                {[1, 2, 3, 4, 5].map((item) => (
                    <div
                        key={item}
                        className="animate-pulse border-b border-slate-100 last:border-none p-5"
                    >
                        <div className="h-5 bg-slate-200/70 rounded-md w-full" />
                    </div>
                ))}
            </div>
        );
    }

    if (!payrolls.length) {
        return <EmptyPayroll />;
    }

    return (
        <div className="space-y-4">
            {/* Desktop Table */}
            <div className="hidden lg:block bg-white rounded-2xl sm:rounded-[20px] border border-slate-200/80 overflow-hidden shadow-xs">
                <table className="w-full border-collapse">
                    <thead className="border-b border-slate-200/80 bg-slate-50/80">
                        <tr>
                            <TableHead>Month</TableHead>
                            <TableHead>Gross</TableHead>
                            <TableHead>Deduction</TableHead>
                            <TableHead>Net Salary</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                        {payrolls.map((item) => (
                            <tr
                                key={item._id}
                                className="hover:bg-[#EEF4FF]/30 transition-colors"
                            >
                                <TableCell className="font-semibold text-[#072352]">
                                    {item.month}/{item.year}
                                </TableCell>

                                <TableCell>
                                    ₹ {Number(item.grossSalary || 0).toLocaleString()}
                                </TableCell>

                                <TableCell className="text-slate-500">
                                    ₹ {Number(item.totalDeduction || 0).toLocaleString()}
                                </TableCell>

                                <TableCell>
                                    <span className="font-bold text-[#0D3B8E]">
                                        ₹ {Number(item.netSalary || 0).toLocaleString()}
                                    </span>
                                </TableCell>

                                <TableCell>
                                    <PayrollStatusBadge status={item.status} />
                                </TableCell>

                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/employee/payroll/${item._id}/salary-slip`}
                                            className="h-8 w-8 rounded-lg bg-slate-50 hover:bg-[#EEF4FF] text-slate-600 hover:text-[#0D3B8E] border border-slate-200/80 flex items-center justify-center transition shadow-2xs"
                                            title="View Salary Slip"
                                        >
                                            <Eye size={15} />
                                        </Link>

                                        <Link
                                            href={`/employee/payroll/${item._id}/salary-slip`}
                                            className="h-8 w-8 rounded-lg bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 border border-slate-200/80 flex items-center justify-center transition shadow-2xs"
                                            title="Download PDF"
                                        >
                                            <Download size={15} />
                                        </Link>
                                    </div>
                                </TableCell>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="grid gap-3.5 lg:hidden">
                {payrolls.map((item) => (
                    <div
                        key={item._id}
                        className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-[#072352]">
                                    {item.month}/{item.year}
                                </h3>

                                <p className="text-xs text-slate-500 mt-0.5">
                                    Net Salary
                                </p>

                                <p className="text-xl font-extrabold text-[#0D3B8E] mt-1">
                                    ₹ {Number(item.netSalary || 0).toLocaleString()}
                                </p>
                            </div>

                            <PayrollStatusBadge status={item.status} />
                        </div>

                        <div className="mt-4 flex gap-2.5 pt-3 border-t border-slate-100">
                            <Link
                                href={`/employee/payroll/${item._id}/salary-slip`}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0D3B8E] hover:bg-[#092B6B] text-white py-2.5 text-xs font-bold transition shadow-xs"
                            >
                                <Eye size={14} />
                                View Slip
                            </Link>

                            <Link
                                href={`/employee/payroll/${item._id}/salary-slip`}
                                className="inline-flex items-center justify-center rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 px-3.5 text-slate-700 transition shadow-2xs"
                            >
                                <Download size={15} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-end gap-2 pt-2">
                    <button
                        disabled={page === 1}
                        onClick={() => onPageChange(page - 1)}
                        className="h-9 w-9 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-slate-600 transition shadow-2xs"
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <button
                        disabled={page === totalPages}
                        onClick={() => onPageChange(page + 1)}
                        className="h-9 w-9 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-slate-600 transition shadow-2xs"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}

function TableHead({ children, className = "" }) {
    return (
        <th className={`text-left px-6 py-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500 ${className}`}>
            {children}
        </th>
    );
}

function TableCell({ children, className = "" }) {
    return (
        <td className={`px-6 py-4 text-sm text-slate-700 ${className}`}>
            {children}
        </td>
    );
}