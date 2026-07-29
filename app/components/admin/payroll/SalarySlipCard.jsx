"use client";

import {
    Building2,
    Calendar,
    BadgeIndianRupee,
} from "lucide-react";

import EmployeeInfo from "./EmployeeInfo";
import AttendanceCard from "./AttendanceCard";
import SalaryTable from "./SalaryTable";
import SummaryCard from "./SummaryCard";
import PrintActions from "./PrintActions";
import Image from "next/image";

export default function SalarySlipCard({ data }) {

    const {
        payroll,
        earnings,
        deductions,
        employerContribution,
    } = data;

    return (

        <div className="mx-auto max-w-7xl">
            <div className="mb-6">

                <PrintActions
                    payrollId={payroll._id}
                />

            </div>

            {/* Salary Slip */}

            <div
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-[0_10px_35px_rgba(15,23,42,.08)]
                "
            >

                {/* ================= Header ================= */}

                <div
                    className="
                        border-b
                        border-slate-200
                        bg-gradient-to-r
                        from-[#F8FBFF]
                        to-white
                        px-10
                        py-8
                    "
                >

                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                        {/* Company */}

                       <div className="flex items-center gap-5">

    <div
        className="
            flex
            h-20
            w-20
            items-center
            justify-center
            overflow-hidden
            rounded-3xl
            border
            border-slate-200
            bg-white
            shadow-sm
        "
    >

        <Image
            src="/logo.png"  
            alt="SV Infratech Logo"
            width={64}
            height={64}
            className="object-contain"
            priority
        />

    </div>

    <div>

        <h1
            className="
                text-3xl
                font-bold
                tracking-tight
                text-[#0D3B8E]
            "
        >
            SV INFRATECH
        </h1>

        <p className="mt-2 text-sm font-medium tracking-wide text-slate-500">
            SERVICES PRIVATE LIMITED
        </p>

    </div>

</div>

                        {/* Payroll Month */}

                        <div
                            className="
                                rounded-2xl
                                border
                                border-blue-100
                                bg-blue-50
                                px-8
                                py-5
                                text-center
                            "
                        >

                            <div className="flex items-center justify-center gap-2 text-[#0D3B8E]">

                                <Calendar size={18} />

                                <span className="text-sm font-semibold">

                                    Payroll Period

                                </span>

                            </div>

                            <h2
                                className="
                                    mt-2
                                    text-2xl
                                    font-bold
                                    text-slate-800
                                "
                            >

                                {payroll.month} {payroll.year}

                            </h2>

                        </div>

                    </div>

                </div>

                {/* Body */}

                <div className="space-y-8 p-8">
                                        {/* ================= Employee Details ================= */}

                    <div className="grid gap-6 lg:grid-cols-2">

                        <div className="rounded-2xl border border-slate-200 bg-white">

                            <div className="border-b border-slate-100 px-6 py-4">

                                <h3 className="text-lg font-bold text-[#0D3B8E]">

                                    Employee Information

                                </h3>

                            </div>

                            <div className="p-6">

                                <EmployeeInfo payroll={payroll} />

                            </div>

                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white">

                            <div className="border-b border-slate-100 px-6 py-4">

                                <h3 className="text-lg font-bold text-[#0D3B8E]">

                                    Payroll Summary

                                </h3>

                            </div>

                            <div className="grid grid-cols-2 gap-5 p-6">

                                <div className="rounded-xl bg-slate-50 p-4">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Employee ID

                                    </p>

                                    <p className="mt-2 font-semibold text-slate-800">

                                        {payroll.employee?.employeeCode || "--"}

                                    </p>

                                </div>

                                <div className="rounded-xl bg-slate-50 p-4">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Department

                                    </p>

                                    <p className="mt-2 font-semibold text-slate-800">

                                        {payroll.employee?.department || "--"}

                                    </p>

                                </div>

                                <div className="rounded-xl bg-slate-50 p-4">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Designation

                                    </p>

                                    <p className="mt-2 font-semibold text-slate-800">

                                        {payroll.employee?.designation || "--"}

                                    </p>

                                </div>

                                <div className="rounded-xl bg-slate-50 p-4">

                                    <p className="text-xs uppercase tracking-wide text-slate-500">

                                        Salary Month

                                    </p>

                                    <p className="mt-2 font-semibold text-slate-800">

                                        {payroll.month} {payroll.year}

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* ================= Attendance ================= */}

                    <div className="rounded-2xl border border-slate-200 bg-white">

                        <div className="border-b border-slate-100 px-6 py-4">

                            <h3 className="text-lg font-bold text-[#0D3B8E]">

                                Attendance Summary

                            </h3>

                        </div>

                        <div className="p-6">

                            <AttendanceCard payroll={payroll} />

                        </div>

                    </div>
                                        {/* ================= Salary Structure ================= */}

                    <div className="grid gap-6 xl:grid-cols-2">

                        {/* Earnings */}

                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                            <div className="flex items-center justify-between border-b border-slate-200 bg-emerald-50 px-6 py-4">

                                <h3 className="text-lg font-bold text-emerald-700">

                                    Earnings

                                </h3>

                                <BadgeIndianRupee
                                    size={22}
                                    className="text-emerald-600"
                                />

                            </div>

                            <div className="p-6">

                                <SalaryTable
                                    earnings={earnings}
                                    deductions={[]}
                                />

                            </div>

                        </div>

                        {/* Deductions */}

                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                            <div className="flex items-center justify-between border-b border-slate-200 bg-red-50 px-6 py-4">

                                <h3 className="text-lg font-bold text-red-700">

                                    Deductions

                                </h3>

                                <BadgeIndianRupee
                                    size={22}
                                    className="text-red-600"
                                />

                            </div>

                            <div className="p-6">

                                <SalaryTable
                                    earnings={[]}
                                    deductions={deductions}
                                />

                            </div>

                        </div>

                    </div>

                    {/* ================= Employer Contribution ================= */}

                    {employerContribution?.length > 0 && (

                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

                            <div className="border-b border-slate-200 px-6 py-4">

                                <h3 className="text-lg font-bold text-[#0D3B8E]">

                                    Employer Contribution

                                </h3>

                            </div>

                            <div className="grid gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">

                                {employerContribution.map((item) => (

                                    <div
                                        key={item._id}
                                        className="
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-slate-50
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:border-[#0D3B8E]
                                            hover:shadow-md
                                        "
                                    >

                                        <p className="text-sm font-medium text-slate-500">

                                            {item.headName}

                                        </p>

                                        <h4 className="mt-3 text-2xl font-bold text-[#0D3B8E]">

                                            ₹ {Number(item.amount || 0).toLocaleString("en-IN")}

                                        </h4>

                                    </div>

                                ))}

                            </div>

                        </div>

                    )}
                                        {/* ================= Salary Summary ================= */}

                    <div className="rounded-2xl border border-slate-200 bg-white">

                        <div className="border-b border-slate-200 px-6 py-4">

                            <h3 className="text-lg font-bold text-[#0D3B8E]">

                                Salary Summary

                            </h3>

                        </div>

                        <div className="p-6">

                            <SummaryCard payroll={payroll} />

                        </div>

                    </div>

                    {/* ================= Net Salary ================= */}

                    <div
                        className="
                            overflow-hidden
                            rounded-3xl
                            bg-[#0D3B8E]
                            text-white
                            shadow-xl
                        "
                    >

                    </div>

                    {/* ================= Footer ================= */}

                    <div
                        className="
                            border-t
                            border-dashed
                            border-slate-300
                            pt-8
                        "
                    >

                        <div className="grid gap-8 md:grid-cols-2">

                            <div>

                                <p className="text-xs uppercase tracking-wider text-slate-400">

                                    Employee Signature

                                </p>

                                <div className="mt-10 border-b border-slate-400" />

                            </div>

                            <div>

                                <p className="text-right text-xs uppercase tracking-wider text-slate-400">

                                    Authorized Signatory

                                </p>

                                <div className="mt-10 border-b border-slate-400" />

                            </div>

                        </div>

                        <div className="mt-10 rounded-xl bg-slate-50 p-5 text-center">

                            <p className="text-sm text-slate-500">

                                This is a system generated salary slip and
                                does not require a physical signature.

                            </p>

                            <p className="mt-2 text-xs text-slate-400">

                                Generated on{" "}

                                {new Date().toLocaleDateString("en-IN")}

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}