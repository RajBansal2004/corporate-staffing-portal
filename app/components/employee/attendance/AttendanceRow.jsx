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

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );

    };

    const formatTime = (time) => {

        if (!time) return "--";

        return new Date(time).toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
            }
        );

    };

    return (

        <tr
            className="
            border-b
            border-slate-100
            hover:bg-blue-50/40
            transition-all
            duration-200
            "
        >

            {/* Date */}

            <td className="px-6 py-5 whitespace-nowrap">

                <div>

                    <p className="font-semibold text-slate-800">

                        {formatDate(attendance.attendanceDate)}

                    </p>

                </div>

            </td>

            {/* Client */}

            <td className="px-5 py-4 w-[260px]">

                <div className="flex items-center gap-3 min-w-0">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100">

                        <Building2
                            size={16}
                            className="text-blue-600"
                        />

                    </div>

                    <div className="min-w-0 flex-1">

                        <p
                            title={attendance.client?.companyName}
                            className="
                    truncate
                    text-[13px]
                    font-medium
                    text-slate-700
                    leading-5
                "
                        >
                            {attendance.client?.companyName || "-"}
                        </p>

                    </div>

                </div>

            </td>

            {/* Site */}

            <td className="px-5 py-4 w-[220px]">

                <div className="flex items-center gap-2 min-w-0">

                    <MapPin
                        size={15}
                        className="shrink-0 text-slate-400"
                    />

                    <span
                        title={attendance.site?.siteName}
                        className="
                truncate
                text-[13px]
                text-slate-600
                leading-5
            "
                    >
                        {attendance.site?.siteName || "-"}
                    </span>

                </div>

            </td>

            {/* Shift */}

            <td className="px-6 py-5">

                <span
                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-indigo-50
                    text-indigo-700
                    text-xs
                    font-semibold
                    "
                >

                    {attendance.shift || "-"}

                </span>

            </td>

            {/* CheckIn */}

            <td className="px-6 py-5 font-medium">

                {formatTime(attendance.checkIn)}

            </td>

            {/* CheckOut */}

            <td className="px-6 py-5 font-medium">

                {formatTime(attendance.checkOut)}

            </td>

            {/* Hours */}

            <td className="px-6 py-5">

                <span
                    className="
                    bg-green-50
                    text-green-700
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    "
                >

                    {formatWorkedTime(attendance.totalHours)} hrs

                </span>

            </td>

            {/* OT */}

            <td className="px-6 py-5">

                <span
                    className="
                    bg-orange-50
                    text-orange-700
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    "
                >

                    {formatWorkedTime(attendance.overtimeHours)} hrs

                </span>

            </td>

            {/* Status */}

            <td className="px-6 py-5">

                <StatusBadge
                    status={attendance.status}
                />

            </td>

            {/* Action */}

            <td className="px-6 py-5">

                <button

                    onClick={() => onView(attendance)}

                    className="
                    w-10
                    h-10
                    rounded-xl
                    bg-slate-100
                    hover:bg-blue-600
                    hover:text-white
                    flex
                    items-center
                    justify-center
                    transition-all
                    duration-300
                    "

                >

                    <Eye size={18} />

                </button>

            </td>

        </tr>

    );

}