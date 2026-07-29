"use client";

import {
    CheckCircle2,
    Clock3,
    Wallet,
    XCircle,
    AlertTriangle
} from "lucide-react";

export default function PayrollReportRow({ payroll }) {

    const formatCurrency = (value) => {

        return `₹${Number(value || 0).toLocaleString("en-IN")}`;

    };

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN");

    };

    const getStatus = () => {

        switch (payroll.paymentStatus) {

            case "Paid":

                return {
                    bg: "bg-green-100",
                    text: "text-green-700",
                    icon: <CheckCircle2 size={15} />
                };

            case "Approved":

                return {
                    bg: "bg-blue-100",
                    text: "text-blue-700",
                    icon: <CheckCircle2 size={15} />
                };

            case "Processed":

                return {
                    bg: "bg-purple-100",
                    text: "text-purple-700",
                    icon: <Wallet size={15} />
                };

            case "Cancelled":

                return {
                    bg: "bg-red-100",
                    text: "text-red-700",
                    icon: <XCircle size={15} />
                };

            default:

                return {
                    bg: "bg-yellow-100",
                    text: "text-yellow-700",
                    icon: <Clock3 size={15} />
                };

        }

    };

    const status = getStatus();

    return (

        <tr className="border-b border-slate-100 hover:bg-blue-50/40">

            {/* Payroll No */}

            <td className="px-5 py-4">

                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold">

                    {payroll.payrollNo}

                </span>

            </td>

            {/* Employee */}

            <td className="sticky left-0 z-10 bg-white px-5 py-4">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">

                        {(payroll.employee?.name || "U")
                            .charAt(0)
                            .toUpperCase()}

                    </div>

                    <div>

                        <div className="font-semibold text-slate-800">

                            {payroll.employee?.name || "-"}

                        </div>

                        <div className="text-xs text-slate-500">

                            {payroll.employee?.employeeCode}

                        </div>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td className="px-5 py-4">

                {payroll.client?.companyName || "-"}

            </td>

            {/* Site */}

            <td className="px-5 py-4">

                {payroll.site?.siteName || "-"}

            </td>

            {/* Deployment */}

            <td className="px-5 py-4">

                {payroll.deployment?.deploymentCode || "-"}

            </td>

            {/* Month */}

            <td className="px-5 py-4">

                <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">

                    {payroll.month}

                </span>

            </td>

            {/* Year */}

            <td className="px-5 py-4">

                {payroll.year}

            </td>

            {/* Working Days */}

            <td className="px-5 py-4 text-center font-semibold">

                {payroll.workingDays}

            </td>

            {/* Present */}

            <td className="px-5 py-4">

                <span className="rounded-lg bg-green-100 px-3 py-2 text-green-700">

                    {payroll.presentDays}

                </span>

            </td>

            {/* Absent */}

            <td className="px-5 py-4">

                <span className="rounded-lg bg-red-100 px-3 py-2 text-red-700">

                    {payroll.absentDays}

                </span>

            </td>

            {/* Gross */}

            <td className="px-5 py-4">

                <div className="font-semibold text-slate-700">

                    {formatCurrency(payroll.grossSalary)}

                </div>

            </td>

            {/* Earnings */}

            <td className="px-5 py-4">

                <div className="font-semibold text-green-700">

                    {formatCurrency(payroll.totalEarnings)}

                </div>

            </td>

            {/* Deductions */}

            <td className="px-5 py-4">

                <div className="font-semibold text-red-600">

                    {formatCurrency(payroll.totalDeductions)}

                </div>

            </td>

            {/* Net Salary */}

            <td className="px-5 py-4">

                <div className="rounded-lg bg-green-50 px-3 py-2 font-bold text-green-700">

                    {formatCurrency(payroll.netSalary)}

                </div>

            </td>

            {/* Status */}

            <td className="px-5 py-4">

                <span
                    className={`
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        ${status.bg}
                        ${status.text}
                    `}
                >

                    {status.icon}

                    {payroll.paymentStatus}

                </span>

            </td>

            {/* Payment Date */}

            <td className="px-5 py-4">

                {formatDate(payroll.paymentDate)}

            </td>

        </tr>

    );

}