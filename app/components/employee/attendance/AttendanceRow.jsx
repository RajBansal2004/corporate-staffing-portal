"use client";

import { Eye, Building2, MapPin } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatWorkedTime } from "../../../utils/attendance";

export default function AttendanceRow({
    attendance,
    onView,
}) {
    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (time) => {
        if (!time) return "--";
        return new Date(time).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <tr className="border-b border-slate-100/90 hover:bg-[#EEF4FF]/30 transition-colors duration-150">
            {/* Date */}
            <td className="px-6 py-4 whitespace-nowrap">
                <p className="font-bold text-[#0B2A66] text-sm">
                    {formatDate(attendance.attendanceDate)}
                </p>
            </td>

            {/* Client */}
            <td className="px-5 py-4 w-[260px]">
                <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF4FF] border border-blue-100 text-[#0D3B8E]">
                        <Building2 size={15} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p
                            title={attendance.client?.companyName}
                            className="truncate text-[13px] font-bold text-slate-800 leading-snug"
                        >
                            {attendance.client?.companyName || "-"}
                        </p>
                    </div>
                </div>
            </td>

            {/* Site */}
            <td className="px-5 py-4 w-[220px]">
                <div className="flex items-center gap-1.5 min-w-0">
                    <MapPin size={14} className="shrink-0 text-slate-400" />
                    <span
                        title={attendance.site?.siteName}
                        className="truncate text-[13px] text-slate-600 font-medium leading-snug"
                    >
                        {attendance.site?.siteName || "-"}
                    </span>
                </div>
            </td>

            {/* Shift */}
            <td className="px-6 py-4">
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-semibold">
                    {attendance.shift || "-"}
                </span>
            </td>

            {/* CheckIn */}
            <td className="px-6 py-4 font-semibold text-slate-700 text-sm">
                {formatTime(attendance.checkIn)}
            </td>

            {/* CheckOut */}
            <td className="px-6 py-4 font-semibold text-slate-700 text-sm">
                {formatTime(attendance.checkOut)}
            </td>

            {/* Hours */}
            <td className="px-6 py-4">
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2.5 py-0.5 rounded-full text-xs font-bold">
                    {formatWorkedTime(attendance.totalHours)} hrs
                </span>
            </td>

            {/* OT */}
            <td className="px-6 py-4">
                <span className="bg-amber-50 text-amber-700 border border-amber-200/70 px-2.5 py-0.5 rounded-full text-xs font-bold">
                    {formatWorkedTime(attendance.overtimeHours)} hrs
                </span>
            </td>

            {/* Status */}
            <td className="px-6 py-4">
                <StatusBadge status={attendance.status} />
            </td>

            {/* Action */}
            <td className="px-6 py-4">
                <button
                    onClick={() => onView(attendance)}
                    className="w-8 h-8 rounded-xl border border-slate-200/90 bg-white text-slate-600 hover:bg-[#0D3B8E] hover:text-white hover:border-[#0D3B8E] flex items-center justify-center transition-all duration-200 shadow-2xs"
                    title="View Details"
                >
                    <Eye size={15} />
                </button>
            </td>
        </tr>
    );
}