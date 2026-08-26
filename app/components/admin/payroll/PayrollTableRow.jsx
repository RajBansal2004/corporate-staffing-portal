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

    /*
    |--------------------------------------------------------------------------
    | Employee
    |--------------------------------------------------------------------------
    |
    | Backend response:
    |
    | employee: {
    |     name: "Harsh sharma",
    |     employeeCode: "EMP-2026-000001",
    |     ...
    | }
    |
    | Old frontend was looking for:
    | employee.fullName
    | employee.employeeId
    | employee.code
    |
    | That's why N/A was appearing.
    |
    */

    const employee = payroll?.employee || {};

    const employeeName =
        employee?.name ||
        employee?.fullName ||
        employee?.user?.name ||
        "N/A";

    const employeeCode =
        employee?.employeeCode ||
        employee?.employeeId ||
        employee?.code ||
        "--";

    /*
    |--------------------------------------------------------------------------
    | Salary
    |--------------------------------------------------------------------------
    */

    const grossSalary = Number(
        payroll?.grossSalary || 0
    );

    const deduction = Number(
        payroll?.totalDeductions ??
        payroll?.totalDeduction ??
        payroll?.deduction ??
        0
    );

    const netSalary = Number(
        payroll?.netSalary || 0
    );

    /*
    |--------------------------------------------------------------------------
    | Initial
    |--------------------------------------------------------------------------
    */

    const employeeInitial =
        employeeName !== "N/A"
            ? employeeName
                .trim()
                .charAt(0)
                .toUpperCase()
            : "E";


    return (

        <tr
            className="
                border-b
                border-slate-100
                transition-colors
                hover:bg-slate-50
            "
        >

            {/* =====================================================
                Employee
            ====================================================== */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-4">

                    {/* Avatar */}

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            overflow-hidden
                            rounded-full
                            bg-blue-100
                            font-semibold
                            text-blue-700
                        "
                    >

                        {employee?.profileImage ? (

                            <img
                                src={employee.profileImage}
                                alt={employeeName}
                                className="
                                    h-full
                                    w-full
                                    object-cover
                                "
                            />

                        ) : (

                            employeeInitial

                        )}

                    </div>


                    {/* Employee Info */}

                    <div className="min-w-0">

                        <h4
                            className="
                                truncate
                                font-semibold
                                text-slate-900
                            "
                        >

                            {employeeName}

                        </h4>

                        <p
                            className="
                                text-sm
                                text-slate-500
                            "
                        >

                            {employeeCode}

                        </p>

                    </div>

                </div>

            </td>


            {/* =====================================================
                Month
            ====================================================== */}

            <td className="px-6 py-4">

                <div>

                    <p
                        className="
                            font-medium
                            text-slate-800
                        "
                    >

                        {payroll?.month || "--"}

                    </p>

                    <p
                        className="
                            text-sm
                            text-slate-500
                        "
                    >

                        {payroll?.year || "--"}

                    </p>

                </div>

            </td>


            {/* =====================================================
                Gross Salary
            ====================================================== */}

            <td
                className="
                    px-6
                    py-4
                    font-semibold
                    text-slate-900
                "
            >

                ₹ {grossSalary.toLocaleString("en-IN")}

            </td>


            {/* =====================================================
                Deduction
            ====================================================== */}

            <td
                className="
                    px-6
                    py-4
                    font-medium
                    text-red-600
                "
            >

                ₹ {deduction.toLocaleString("en-IN")}

            </td>


            {/* =====================================================
                Net Salary
            ====================================================== */}

            <td className="px-6 py-4">

                <span
                    className="
                        font-bold
                        text-emerald-700
                    "
                >

                    ₹ {netSalary.toLocaleString("en-IN")}

                </span>

            </td>


            {/* =====================================================
                Status
            ====================================================== */}

            <td className="px-6 py-4">

                <PayrollStatusBadge
                    status={payroll?.paymentStatus}
                />

            </td>


            {/* =====================================================
                Actions
            ====================================================== */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-2">

                    {/* View */}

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


                    {/* Salary Slip */}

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


                    {/* Approve */}

                    {payroll?.paymentStatus === "Draft" && (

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

                    )}


                    {/* Mark Paid */}

                    {payroll?.paymentStatus === "Approved" && (

                        <button
                            onClick={() =>
                                onPay(payroll)
                            }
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

                    )}


                    {/* Delete */}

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