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

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm animate-pulse">

                <div className="h-8 w-56 rounded bg-slate-200"></div>

                <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

                    {[1, 2, 3, 4].map((item) => (

                        <div
                            key={item}
                            className="h-28 rounded-2xl bg-slate-100"
                        />

                    ))}

                </div>

            </div>

        );

    }

    if (!payroll) {

        return (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">

                <Wallet
                    size={50}
                    className="mx-auto text-slate-400"
                />

                <h2 className="mt-4 text-xl font-semibold">

                    No Payroll Available

                </h2>

                <p className="mt-2 text-slate-500">

                    Your payroll will appear here after salary processing.

                </p>

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 bg-slate-50 px-8 py-7">

                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    <div className="py-2">

                        <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
                            Payroll Management
                        </span>

                        <h1 className="mt-3 text-3xl font-bold text-slate-900">

                            My Payroll

                        </h1>

                        <p className="mt-2 text-slate-500">

                            View salary details, payment history and download salary slips.

                        </p>

                    </div>

                    <div className="flex flex-col gap-3 p-6 sm:flex-row sm:justify-end">

                        <Link

                            href={`/employee/payroll/${payroll._id}/salary-slip`}

                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"

                        >

                            <FileText size={16} />

                            View Salary Slip

                        </Link>

                        <Link

                            href={`/employee/payroll/${payroll._id}/salary-slip`}

                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"

                        >

                            <Download size={16} />

                            Download PDF

                        </Link>

                    </div>

                </div>

            </div>

            {/* Stats */}

            <div className="grid gap-5 p-8 md:grid-cols-2 xl:grid-cols-4">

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

        <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm">

            <div className="flex items-center justify-between">

                <p className="text-sm font-medium text-slate-500">

                    {title}

                </p>

                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">

                    {icon}

                </div>

            </div>

            <p className="mt-4 text-xl font-bold text-slate-900">

                {value}

            </p>

        </div>

    );

}