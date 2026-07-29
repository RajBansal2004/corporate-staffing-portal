"use client";

import {
  Eye,
  CheckCircle,
  LogOut,
  Trash2,
} from "lucide-react";

import StatusBadge from "./StatusBadge";
import { formatWorkedTime } from "../../../utils/attendance";

export default function AttendanceRow({
  attendance,
  onView,
  onApprove,
  onCheckout,
  onDelete,
}) {
  return (
  <tr className="border-b border-slate-100 hover:bg-blue-50/40 transition-all duration-200">

    {/* Attendance No */}

    <td className=" min-w-[150px]">

        <div className="font-semibold text-[#0D3B8E]">
            {attendance.attendanceNo}
        </div>

    </td>

    {/* Employee */}

    <td className="px-6 py-5 min-w-[220px]">

        <div className="flex flex-col">

            <span className="font-semibold text-slate-800 truncate">
                {attendance.employee?.name || "--"}
            </span>

            <span className="text-xs text-slate-500">
                {attendance.employee?.employeeCode}
            </span>

        </div>

    </td>

    {/* Client */}

    <td className="px-6 py-5 min-w-[220px]">

        <span
            className="block truncate text-slate-700"
            title={attendance.client?.companyName}
        >
            {attendance.client?.companyName || "--"}
        </span>

    </td>

    {/* Site */}

    <td className="px-6 py-5 min-w-[180px]">

        <span
            className="block truncate text-slate-700"
            title={attendance.site?.siteName}
        >
            {attendance.site?.siteName || "--"}
        </span>

    </td>

    {/* Date */}

    <td className="px-6 py-5 whitespace-nowrap text-slate-600 min-w-[110px]">

        {new Date(attendance.attendanceDate).toLocaleDateString()}

    </td>

    {/* Check In */}

    <td className="px-6 py-5 whitespace-nowrap text-center min-w-[110px]">

        {attendance.checkIn
            ? new Date(attendance.checkIn).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
              })
            : "--"}

    </td>

    {/* Check Out */}

    <td className="px-6 py-5 whitespace-nowrap text-center min-w-[110px]">

        {attendance.checkOut
            ? new Date(attendance.checkOut).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
              })
            : "--"}

    </td>

    {/* Hours */}

    <td className="px-6 py-5 text-center min-w-[90px]">

        <span className="font-semibold text-blue-600">
            {formatWorkedTime(attendance.totalHours) || "0h"}
        </span>

    </td>

    {/* OT */}

    <td className="px-6 py-5 text-center min-w-[90px]">

        <span className="font-semibold text-orange-600">
            {formatWorkedTime(attendance.overtimeHours) || "0h"}
        </span>

    </td>

    {/* Status */}

    <td className="px-6 py-5 text-center min-w-[120px]">

        <StatusBadge status={attendance.status} />

    </td>

    {/* Mode */}

    <td className="px-6 py-5 text-center min-w-[130px]">

        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {attendance.attendanceMode}
        </span>

    </td>

    {/* Actions */}

    <td className="px-6 py-5 min-w-[170px]">

        <div className="flex justify-center items-center gap-2">

            <button
                onClick={() => onView(attendance)}
                className="rounded-lg border border-slate-200 p-2 hover:bg-blue-50"
            >
                <Eye size={17} className="text-blue-600" />
            </button>

            {!attendance.approvedBy && (
                <button
                    onClick={() => onApprove(attendance)}
                    className="rounded-lg border border-slate-200 p-2 hover:bg-green-50"
                >
                    <CheckCircle size={17} className="text-green-600" />
                </button>
            )}

            {!attendance.checkOut && (
                <button
                    onClick={() => onCheckout(attendance)}
                    className="rounded-lg border border-slate-200 p-2 hover:bg-orange-50"
                >
                    <LogOut size={17} className="text-orange-600" />
                </button>
            )}

            <button
                onClick={() => onDelete(attendance)}
                className="rounded-lg border border-slate-200 p-2 hover:bg-red-50"
            >
                <Trash2 size={17} className="text-red-600" />
            </button>

        </div>

    </td>

</tr>
  );
}