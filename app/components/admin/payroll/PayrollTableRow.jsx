"use client";

import Link from "next/link";

import {
    Eye,
    FileText,
    CheckCircle2,
    Wallet,
    Trash2
} from "lucide-react";

import PayrollStatusBadge from "./PayrollStatusBadge";

export default function PayrollTableRow({

    payroll,

    onApprove,

    onPay,

    onDelete

}) {

    const employee = payroll.employee || {};

    const grossSalary = Number(payroll.grossSalary || 0);

    const deduction = Number(payroll.totalDeduction || payroll.deduction || 0);

    const netSalary = Number(payroll.netSalary || 0);

    return (

        <tr
            className="
                border-b
                border-slate-100
                transition-colors
                hover:bg-slate-50
            "
        >

            {/* Employee */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-4">

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-100
                            font-semibold
                            text-blue-700
                        "
                    >

                        {

                            employee.fullName

                                ?.charAt(0)

                                ?.toUpperCase()

                                || "E"

                        }

                    </div>

                    <div>

                        <h4 className="font-semibold text-slate-900">

                            {

                                employee.fullName ||

                                "N/A"

                            }

                        </h4>

                        <p className="text-sm text-slate-500">

                            {

                                employee.employeeId ||

                                employee.code ||

                                "--"

                            }

                        </p>

                    </div>

                </div>

            </td>

            {/* Month */}

            <td className="px-6 py-4">

                <div>

                    <p className="font-medium text-slate-800">

                        {payroll.month}

                    </p>

                    <p className="text-sm text-slate-500">

                        {payroll.year}

                    </p>

                </div>

            </td>

            {/* Gross */}

            <td className="px-6 py-4 font-semibold text-slate-900">

                ₹ {grossSalary.toLocaleString("en-IN")}

            </td>

            {/* Deduction */}

            <td className="px-6 py-4 font-medium text-red-600">

                ₹ {deduction.toLocaleString("en-IN")}

            </td>

            {/* Net */}

            <td className="px-6 py-4">

                <span className="font-bold text-emerald-700">

                    ₹ {netSalary.toLocaleString("en-IN")}

                </span>

            </td>

            {/* Status */}

            <td className="px-6 py-4">

                <PayrollStatusBadge

                    status={payroll.paymentStatus}

                />

            </td>

            {/* Actions */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-2">

                    <Link

                        href={`/admin/payroll/${payroll._id}`}

                        className="
                            rounded-lg
                            border
                            border-slate-200
                            p-2
                            transition
                            hover:bg-slate-100
                        "

                        title="View"

                    >

                        <Eye size={17} />

                    </Link>

                    <Link

                        href={`/admin/payroll/${payroll._id}/salary-slip`}

                        className="
                            rounded-lg
                            border
                            border-slate-200
                            p-2
                            transition
                            hover:bg-slate-100
                        "

                        title="Salary Slip"

                    >

                        <FileText size={17} />

                    </Link>

                    {

                        payroll.paymentStatus === "Draft" && (

                            <button

                                onClick={() =>

                                    onApprove(payroll._id)

                                }

                                className="
                                    rounded-lg
                                    bg-blue-600
                                    p-2
                                    text-white
                                    transition
                                    hover:bg-blue-700
                                "

                                title="Approve"

                            >

                                <CheckCircle2 size={17} />

                            </button>

                        )

                    }

                    {

                        payroll.paymentStatus === "Approved" && (

                            <button

                             onClick={() => onPay(payroll)}

                                className="
                                    rounded-lg
                                    bg-emerald-600
                                    p-2
                                    text-white
                                    transition
                                    hover:bg-emerald-700
                                "

                                title="Mark Paid"

                            >

                                <Wallet size={17} />

                            </button>

                        )

                    }

                    <button

                        onClick={() =>

                            onDelete(payroll._id)

                        }

                        className="
                            rounded-lg
                            bg-red-50
                            p-2
                            text-red-600
                            transition
                            hover:bg-red-100
                        "

                        title="Delete"

                    >

                        <Trash2 size={17} />

                    </button>

                </div>

            </td>

        </tr>

    );

}