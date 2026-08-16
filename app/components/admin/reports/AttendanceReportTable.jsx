"use client";

import { CalendarCheck2 } from "lucide-react";
import AttendanceReportRow from "./AttendanceReportRow";

const columns = [
    {
        key: "attendanceNo",
        label: "Attendance No",
        width: "min-w-[170px]",
    },
    {
        key: "employee",
        label: "Employee",
        width: "min-w-[300px]",
        sticky: true,
    },
    {
        key: "client",
        label: "Client",
        width: "min-w-[320px]",
    },
    {
        key: "site",
        label: "Site",
        width: "min-w-[280px]",
    },
    {
        key: "shift",
        label: "Shift",
        width: "min-w-[150px]",
    },
    {
        key: "date",
        label: "Attendance Date",
        width: "min-w-[170px]",
    },
    {
        key: "checkIn",
        label: "Check In",
        width: "min-w-[150px]",
    },
    {
        key: "checkOut",
        label: "Check Out",
        width: "min-w-[150px]",
    },
    {
        key: "hours",
        label: "Hours",
        width: "min-w-[120px]",
    },
    {
        key: "ot",
        label: "OT",
        width: "min-w-[120px]",
    },
    {
        key: "status",
        label: "Status",
        width: "min-w-[150px]",
    },
    {
        key: "mode",
        label: "Mode",
        width: "min-w-[170px]",
    },
];

export default function AttendanceReportTable({

    attendance = [],

    loading = false,

}) {

    if (loading) {

        return (

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="p-16 text-center">

                    <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

                    <h3 className="text-lg font-semibold text-slate-700">

                        Loading Attendance Report...

                    </h3>

                    <p className="mt-2 text-sm text-slate-500">

                        Please wait while we fetch attendance records.

                    </p>

                </div>

            </div>

        );

    }

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

                <div>

                    <h2 className="text-xl font-semibold text-slate-800">

                        Attendance Report

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Employee Attendance Summary

                    </p>

                </div>

                <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0D3B8E]">

                    Total Records : {attendance.length}

                </div>

            </div>

            {/* Table */}

            <div className="max-h-[650px] overflow-auto">

                <table className="min-w-[2350px] border-collapse">

                    <thead className="sticky top-0 z-20 bg-slate-100">

                        <tr>

                            {

                                columns.map((column) => (

                                    <th

                                        key={column.key}

                                        className={`
                                            ${column.width}
                                            border-b
                                            border-slate-200
                                            bg-slate-100
                                            px-5
                                            py-4
                                            text-left
                                            text-xs
                                            font-bold
                                            uppercase
                                            tracking-wider
                                            text-slate-600
                                            whitespace-nowrap

                                            ${
                                                column.sticky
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

                    <tbody className="divide-y divide-slate-100">
                                                {

                            attendance.length > 0 ? (

                                attendance.map((item, index) => (

                                    <AttendanceReportRow

                                        key={item._id || index}

                                        attendance={item}

                                    />

                                ))

                            ) : (

                                <tr>

                                    <td

                                        colSpan={columns.length}

                                        className="py-20"

                                    >

                                        <div className="flex flex-col items-center justify-center">

                                            <div
                                                className="
                                                    flex
                                                    h-24
                                                    w-24
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    bg-slate-100
                                                "
                                            >

                                                <CalendarCheck2

                                                    size={40}

                                                    className="text-slate-400"

                                                />

                                            </div>

                                            <h3 className="mt-6 text-xl font-semibold text-slate-700">

                                                No Attendance Records Found

                                            </h3>

                                            <p className="mt-2 max-w-md text-center text-sm text-slate-500">

                                                There are no attendance records
                                                available for the selected
                                                filters.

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