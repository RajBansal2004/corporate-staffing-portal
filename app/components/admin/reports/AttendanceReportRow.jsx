"use client";

import {
    Calendar,
    Clock3,
    User,
    Building2,
    MapPin,
} from "lucide-react";

export default function AttendanceReportRow({

    attendance,

}) {

    const formatDate = (value) => {

        if (!value) return "-";

        return new Date(value).toLocaleDateString("en-IN", {

            day: "2-digit",

            month: "short",

            year: "numeric",

        });

    };

    const formatTime = (value) => {

        if (!value) return "-";

        return new Date(value).toLocaleTimeString("en-IN", {

            hour: "2-digit",

            minute: "2-digit",

            hour12: true,

        });

    };

    const statusColors = {

        Present: "bg-green-100 text-green-700",

        Absent: "bg-red-100 text-red-700",

        Leave: "bg-blue-100 text-blue-700",

        Holiday: "bg-purple-100 text-purple-700",

        "Half Day": "bg-yellow-100 text-yellow-700",

        "Week Off": "bg-gray-200 text-gray-700",

    };

    const modeColors = {

        Manual: "bg-slate-100 text-slate-700",

        QR: "bg-cyan-100 text-cyan-700",

        Biometric: "bg-indigo-100 text-indigo-700",

        "Mobile GPS": "bg-orange-100 text-orange-700",

    };

    return (

        <tr className="transition hover:bg-slate-50">

            {/* Attendance No */}

            <td className="whitespace-nowrap px-5 py-4 font-medium">

                {attendance.attendanceNo || "-"}

            </td>

            {/* Employee */}

            <td className="sticky left-0 z-10 bg-white px-5 py-4">

                <div className="flex items-center gap-3">

                    {

                        attendance.employee?.profileImage ? (

                            <img

                                src={attendance.employee.profileImage}

                                alt={attendance.employee.name}

                                className="h-11 w-11 rounded-full object-cover border"

                            />

                        ) : (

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

                                    size={18}

                                    className="text-blue-600"

                                />

                            </div>

                        )

                    }

                    <div>

                        <p className="font-semibold text-slate-800">

                            {attendance.employee?.name || "-"}

                        </p>

                        <p className="text-xs text-slate-500">

                            {attendance.employee?.employeeCode || "-"}

                        </p>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td className="px-5 py-4">

                <div className="flex items-center gap-2">

                    <Building2

                        size={16}

                        className="text-slate-400"

                    />

                    <span

                        className="max-w-[260px] truncate"

                        title={attendance.client?.companyName}

                    >

                        {attendance.client?.companyName || "-"}

                    </span>

                </div>

            </td>

            {/* Site */}

            <td className="px-5 py-4">

                <div className="flex items-center gap-2">

                    <MapPin

                        size={16}

                        className="text-slate-400"

                    />

                    <span

                        className="max-w-[220px] truncate"

                        title={attendance.site?.siteName}

                    >

                        {attendance.site?.siteName || "-"}

                    </span>

                </div>

            </td>

            {/* Shift */}

            <td className="px-5 py-4">

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">

                    {attendance.shift || "-"}

                </span>

            </td>
                        {/* Attendance Date */}

            <td className="px-5 py-4 whitespace-nowrap">

                <div className="flex items-center gap-2">

                    <Calendar

                        size={16}

                        className="text-slate-400"

                    />

                    <span>

                        {formatDate(attendance.attendanceDate)}

                    </span>

                </div>

            </td>

            {/* Check In */}

            <td className="px-5 py-4 whitespace-nowrap">

                <div className="flex items-center gap-2">

                    <Clock3

                        size={16}

                        className="text-green-600"

                    />

                    <span>

                        {formatTime(attendance.checkIn)}

                    </span>

                </div>

            </td>

            {/* Check Out */}

            <td className="px-5 py-4 whitespace-nowrap">

                <div className="flex items-center gap-2">

                    <Clock3

                        size={16}

                        className="text-red-600"

                    />

                    <span>

                        {formatTime(attendance.checkOut)}

                    </span>

                </div>

            </td>

            {/* Total Hours */}

            <td className="px-5 py-4 whitespace-nowrap">

                <span className="font-medium text-slate-700">

                    {(attendance.totalHours ?? 0).toFixed(2)} hrs

                </span>

            </td>

            {/* Overtime */}

            <td className="px-5 py-4 whitespace-nowrap">

                {

                    attendance.overtimeHours > 0 ? (

                        <span
                            className="
                                rounded-full
                                bg-orange-100
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-orange-700
                            "
                        >

                            {(attendance.overtimeHours).toFixed(2)} hrs

                        </span>

                    ) : (

                        <span className="text-slate-400">

                            -

                        </span>

                    )

                }

            </td>

            {/* Status */}

            <td className="px-5 py-4">

                <span
                    className={`
                        inline-flex
                        items-center
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        ${
                            statusColors[attendance.status] ||
                            "bg-slate-100 text-slate-700"
                        }
                    `}
                >

                    {attendance.status || "-"}

                </span>

            </td>

            {/* Attendance Mode */}

            <td className="px-5 py-4">

                <span
                    className={`
                        inline-flex
                        items-center
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        ${
                            modeColors[attendance.attendanceMode] ||
                            "bg-slate-100 text-slate-700"
                        }
                    `}
                >

                    {attendance.attendanceMode || "-"}

                </span>

            </td>

        </tr>

    );

}