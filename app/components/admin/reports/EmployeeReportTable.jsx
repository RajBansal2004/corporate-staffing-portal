"use client";

import { Users } from "lucide-react";

import EmployeeReportRow from "./EmployeeReportRow";

const columns = [

    {
        label: "Employee Code",
        width: "w-[150px]"
    },

    {
        label: "Employee",
        width: "w-[280px]"
    },

    {
        label: "Department",
        width: "w-[180px]"
    },

    {
        label: "Designation",
        width: "w-[180px]"
    },

    {
        label: "Branch",
        width: "w-[160px]"
    },

    {
        label: "Mobile",
        width: "w-[160px]"
    },

    {
        label: "Joining Date",
        width: "w-[150px]"
    },

    {
        label: "Status",
        width: "w-[130px]"
    }

];

export default function EmployeeReportTable({

    employees = [],

    loading,

}) {

    if (loading) {

        return (

            <div className="rounded-2xl border border-slate-200 bg-white p-16 text-center">

                Loading...

            </div>

        );

    }

    return (

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

                <div>

                    <h2 className="text-lg font-semibold text-slate-800">

                        Employee Report

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Complete employee records

                    </p>

                </div>

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#0D3B8E]">

                    {employees.length} Records

                </span>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1450px] table-fixed">

                    <thead className="sticky top-0 bg-slate-50">

                        <tr>

                            {

                                columns.map((column) => (

                                    <th

                                        key={column.label}

                                        className={`
                                            ${column.width}
                                            border-b
                                            border-slate-200
                                            px-6
                                            py-4
                                            text-left
                                            text-[12px]
                                            font-semibold
                                            uppercase
                                            tracking-wider
                                            text-slate-500
                                            whitespace-nowrap
                                        `}

                                    >

                                        {column.label}

                                    </th>

                                ))

                            }

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {

                            employees.length > 0 ? (

                                employees.map((employee) => (

                                    <EmployeeReportRow

                                        key={employee._id}

                                        employee={employee}

                                    />

                                ))

                            ) : (

                                <tr>

                                    <td

                                        colSpan={8}

                                        className="px-6 py-20"

                                    >

                                        <div className="flex flex-col items-center">

                                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">

                                                <Users

                                                    size={34}

                                                    className="text-slate-400"

                                                />

                                            </div>

                                            <h3 className="mt-5 text-lg font-semibold text-slate-700">

                                                No Employees Found

                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500">

                                                No employee records matched your filters.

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