"use client";

import { BadgeCheck, BadgeX, User } from "lucide-react";

export default function EmployeeReportRow({

    employee,

}) {

    const joiningDate = employee.joiningDate
        ? new Date(employee.joiningDate).toLocaleDateString("en-IN")
        : "-";

    return (

        <tr className="transition-colors hover:bg-slate-50">

            {/* Employee Code */}

            <td className="whitespace-nowrap px-6 py-4">

                <span className="font-medium text-slate-700">

                    {employee.employeeCode || "-"}

                </span>

            </td>

            {/* Employee */}

            <td className="px-6 py-4">

                <div className="flex items-center gap-3">

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-100
                        "
                    >

                        <User
                            size={20}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <h4 className="font-semibold text-slate-800">

                            {employee.name}

                        </h4>

                        <p className="text-sm text-slate-500">

                            {employee.email}

                        </p>

                    </div>

                </div>

            </td>

            {/* Department */}

            <td className="whitespace-nowrap px-6 py-4 text-slate-600">

                {employee.department || "-"}

            </td>

            {/* Designation */}

            <td className="whitespace-nowrap px-6 py-4 text-slate-600">

                {employee.designation || "-"}

            </td>

            {/* Branch */}

            <td className="whitespace-nowrap px-6 py-4 text-slate-600">

                {employee.branch || "-"}

            </td>

            {/* Mobile */}

            <td className="whitespace-nowrap px-6 py-4">

                {employee.mobile || "-"}

            </td>

            {/* Joining Date */}

            <td className="whitespace-nowrap px-6 py-4">

                {joiningDate}

            </td>

            {/* Status */}

            <td className="whitespace-nowrap px-6 py-4">

                {

                    employee.status === "Active" ? (

                        <span
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-emerald-100
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-emerald-700
                            "
                        >

                            <BadgeCheck size={14} />

                            Active

                        </span>

                    ) : (

                        <span
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-red-100
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-red-700
                            "
                        >

                            <BadgeX size={14} />

                            Inactive

                        </span>

                    )

                }

            </td>

        </tr>

    );

}