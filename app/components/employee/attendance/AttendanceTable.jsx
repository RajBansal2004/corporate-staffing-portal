"use client";

import { CalendarX2 } from "lucide-react";
import AttendanceRow from "./AttendanceRow";

const columns = [
    { label: "Date", width: "w-[130px]" },
    { label: "Client", width: "w-[280px]" },
    { label: "Site", width: "w-[220px]" },
    { label: "Shift", width: "w-[120px]" },
    { label: "Check In", width: "w-[120px]" },
    { label: "Check Out", width: "w-[120px]" },
    { label: "Hours", width: "w-[90px]" },
    { label: "OT", width: "w-[90px]" },
    { label: "Status", width: "w-[130px]" },
    { label: "Action", width: "w-[80px]" },
];

export default function AttendanceTable({
    attendance = [],
    onView,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">

                <div>
                    <h2 className="text-lg font-semibold text-slate-800">
                        Attendance History
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Complete attendance records
                    </p>
                </div>

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                    {attendance.length} Records
                </span>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1500px] table-fixed border-collapse">

                    <thead className="sticky top-0 z-10 bg-slate-50">

                        <tr>

                            {columns.map((column) => (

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

                            ))}

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-100">

                        {attendance.length > 0 ? (

                            attendance.map((item) => (

                                <AttendanceRow
                                    key={item._id}
                                    attendance={item}
                                    onView={onView}
                                />

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan={10}
                                    className="px-6 py-20"
                                >

                                    <div className="flex flex-col items-center">

                                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">

                                            <CalendarX2
                                                size={34}
                                                className="text-slate-400"
                                            />

                                        </div>

                                        <h3 className="mt-5 text-lg font-semibold text-slate-700">
                                            No Attendance Found
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-500">
                                            Attendance records will appear here once attendance is marked.
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}