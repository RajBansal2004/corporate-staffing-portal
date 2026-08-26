"use client";

import Link from "next/link";
import {
    Wallet,
    CalendarDays,
    CircleCheckBig,
    CircleDollarSign,
    FileText,
    Download,
} from "lucide-react";

export default function PayrollSummaryCard({
    payroll,
    loading,
}) {
    if (loading) {
        return (
            <div className="rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs animate-pulse">
                <div className="h-7 w-48 rounded bg-slate-200" />

                <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="h-24 rounded-xl bg-slate-100"
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (!payroll) {
        return (
            <div className="rounded-2xl sm:rounded-[20px] border border-dashed border-slate-300 bg-white p-8 sm:p-10 text-center shadow-xs flex flex-col items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF4FF] border border-blue-100 text-[#0D3B8E] shadow-2xs">
                    <Wallet
                        size={28}
                        className="text-[#0D3B8E]"
                    />
                </div>

                <h2 className="mt-4 text-lg sm:text-xl font-bold text-[#072352] tracking-tight">
                    No Payroll Available
                </h2>

                <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium max-w-md leading-relaxed">
                    Your payroll will appear here after salary processing.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
            {/* Header */}
            <div className="border-b border-slate-100 bg-slate-50/60 px-6 sm:px-8 py-5 sm:py-6">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <span className="inline-flex items-center rounded-full border border-blue-100 bg-[#EEF4FF] px-3 py-0.5 text-xs font-bold text-[#0D3B8E] shadow-2xs">
                            Payroll Management
                        </span>

                        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#072352] tracking-tight">
                            My Payroll
                        </h1>

                        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                            View salary details, payment history and download salary slips.
                        </p>
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                        <Link
                            href={`/employee/payroll/${payroll._id}/salary-slip`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D3B8E] hover:bg-[#092B6B] active:scale-[0.98] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:shadow transition-all duration-200"
                        >
                            <FileText size={16} />
                            View Salary Slip
                        </Link>

                        <Link
                            href={`/employee/payroll/${payroll._id}/salary-slip`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 active:scale-[0.98] px-5 py-2.5 text-sm font-bold text-slate-700 shadow-2xs transition-all duration-200"
                        >
                            <Download size={16} />
                            Download PDF
                        </Link>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-2 xl:grid-cols-4">
                <SmallInfo
                    icon={<CircleDollarSign size={18} />}
                    title="Gross Salary"
                    value={`₹ ${Number(payroll.grossSalary || 0).toLocaleString()}`}
                />

                <SmallInfo
                    icon={<Wallet size={18} />}
                    title="Deduction"
                    value={`₹ ${Number(payroll.totalDeduction || 0).toLocaleString()}`}
                />

                <SmallInfo
                    icon={<CircleCheckBig size={18} />}
                    title="Payment Status"
                    value={payroll.paymentStatus}
                />

                <SmallInfo
                    icon={<CalendarDays size={18} />}
                    title="Payment Date"
                    value={
                        payroll.paymentDate
                            ? new Date(payroll.paymentDate).toLocaleDateString("en-IN")
                            : "-"
                    }
                />
            </div>
        </div>
    );
}

function SmallInfo({
    icon,
    title,
    value,
}) {
    return (
        <div className="rounded-xl border border-slate-200/80 bg-white p-4.5 transition-all duration-200 hover:border-blue-200 hover:shadow-xs">
            <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {title}
                </p>

                <div className="rounded-lg bg-[#EEF4FF] p-2 text-[#0D3B8E] shadow-2xs">
                    {icon}
                </div>
            </div>

            <p className="mt-3 text-xl font-extrabold text-[#072352] tracking-tight">
                {value}
            </p>
        </div>
    );
}