"use client";

import { Wallet } from "lucide-react";

import PayrollReportRow from "./PayrollReportRow";

export default function PayrollReportTable({

    loading,

    payrolls,

    pagination,

    onPageChange,

}) {

    const columns = [

        {
            key: "payrollNo",
            label: "Payroll No",
            width: "170px"
        },

        {
            key: "employee",
            label: "Employee",
            width: "320px",
            sticky: true
        },

        {
            key: "client",
            label: "Client",
            width: "240px"
        },

        {
            key: "site",
            label: "Site",
            width: "240px"
        },

        {
            key: "deployment",
            label: "Deployment",
            width: "200px"
        },

        {
            key: "month",
            label: "Month",
            width: "120px"
        },

        {
            key: "year",
            label: "Year",
            width: "100px"
        },

        {
            key: "workingDays",
            label: "Working Days",
            width: "150px"
        },

        {
            key: "presentDays",
            label: "Present",
            width: "120px"
        },

        {
            key: "absentDays",
            label: "Absent",
            width: "120px"
        },

        {
            key: "grossSalary",
            label: "Gross Salary",
            width: "180px"
        },

        {
            key: "earnings",
            label: "Earnings",
            width: "180px"
        },

        {
            key: "deductions",
            label: "Deductions",
            width: "180px"
        },

        {
            key: "netSalary",
            label: "Net Salary",
            width: "180px"
        },

        {
            key: "paymentStatus",
            label: "Payment Status",
            width: "170px"
        },

        {
            key: "paymentDate",
            label: "Payment Date",
            width: "170px"
        }

    ];

    if (loading) {

        return (

            <div className="rounded-xl border border-slate-200 bg-white p-20">

                <div className="flex items-center justify-center">

                    <div
                        className="
                            h-10
                            w-10
                            animate-spin
                            rounded-full
                            border-4
                            border-[#0D3B8E]
                            border-t-transparent
                        "
                    />

                </div>

            </div>

        );

    }

    return (

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="max-h-[650px] overflow-auto">

                <table className="min-w-[3000px] border-collapse">

                    <thead className="sticky top-0 z-20 bg-slate-100">

                        <tr>

                            {

                                columns.map((column) => (

                                    <th

                                        key={column.key}

                                        style={{

                                            minWidth: column.width

                                        }}

                                        className={`
                                            border-b
                                            border-slate-200
                                            px-5
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-700

                                            ${column.sticky
                                                ? "sticky left-0 z-30 bg-slate-100"
                                                : ""
                                            }
                                        `}

                                    >

                                        {column.label}

                                    </th>

                                ))

                            }

                        </tr>

                    </thead>

                    <tbody>

                        {

                            payrolls.map((payroll) => (

                                <PayrollReportRow

                                    key={payroll._id}

                                    payroll={payroll}

                                />

                            ))

                        }

                        {

                            !payrolls.length && (

                                <tr>

                                    <td

                                        colSpan={columns.length}

                                        className="py-20"

                                    >

                                        <div className="flex flex-col items-center justify-center">

                                            <Wallet

                                                size={52}

                                                className="text-slate-300"

                                            />

                                            <h3 className="mt-4 text-lg font-semibold text-slate-700">

                                                No Payroll Records Found

                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500">

                                                Try changing the filters.

                                            </p>

                                        </div>

                                    </td>

                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}