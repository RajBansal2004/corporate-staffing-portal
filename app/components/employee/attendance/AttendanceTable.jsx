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
    { label: "Hours", width: "w-[150px]" },
    { label: "OT", width: "w-[150px]" },
    { label: "Status", width: "w-[130px]" },
    { label: "Action", width: "w-[80px]" },
];

export default function AttendanceTable({
    attendance = [],
    onView,
}) {
    return (
        <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-4">
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#0B2A66] tracking-tight">
                        Attendance History
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500 font-medium">
                        Complete attendance records
                    </p>
                </div>

                <span className="rounded-full bg-[#EEF4FF] border border-blue-100 px-3 py-1 text-xs font-bold text-[#0D3B8E] shadow-2xs">
                    {attendance.length} Records
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[1400px] table-fixed border-collapse">
                    <thead className="sticky top-0 z-10 bg-slate-50/80 border-b border-slate-200/80">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={column.label}
                                    className={`
                                        ${column.width}
                                        px-6
                                        py-3.5
                                        text-left
                                        text-[11px]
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

                    <tbody className="divide-y divide-slate-100/90 bg-white">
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
                                <td colSpan={10} className="px-6 py-16 text-center">
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FF] border border-blue-100 text-[#0D3B8E] shadow-2xs mb-4">
                                            <CalendarX2 size={28} />
                                        </div>

                                        <h3 className="text-base sm:text-lg font-bold text-[#0B2A66]">
                                            No Attendance Found
                                        </h3>

                                        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium max-w-sm">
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