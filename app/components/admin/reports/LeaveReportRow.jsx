"use client";

import {

    Calendar,

    User,

    Building2,

    MapPin,

} from "lucide-react";

const formatDate = (date) => {

    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {

        day: "2-digit",

        month: "short",

        year: "numeric",

    });

};

const statusColors = {

    Pending: "bg-yellow-100 text-yellow-700",

    Approved: "bg-green-100 text-green-700",

    Rejected: "bg-red-100 text-red-700",

    Cancelled: "bg-slate-100 text-slate-700",

};

const leaveTypeColors = {

    "Casual Leave": "bg-blue-100 text-blue-700",

    "Sick Leave": "bg-red-100 text-red-700",

    "Earned Leave": "bg-green-100 text-green-700",

    "Maternity Leave": "bg-pink-100 text-pink-700",

    "Paternity Leave": "bg-indigo-100 text-indigo-700",

    "Comp Off": "bg-orange-100 text-orange-700",

    "Leave Without Pay": "bg-gray-100 text-gray-700",

    "Emergency Leave": "bg-purple-100 text-purple-700",

};

export default function LeaveReportRow({

    leave,

}) {

    return (

        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Leave No */}

            <td className="px-5 py-4 whitespace-nowrap font-medium text-slate-700">

                {leave.leaveNo}

            </td>

            {/* Employee */}

            <td className="sticky left-0 z-10 bg-white px-5 py-4">

                <div className="flex items-center gap-3">

                    {

                        leave.employee?.profileImage?.url ? (

                            <img

                                src={leave.employee.profileImage.url}

                                alt={leave.employee?.name}

                                className="h-11 w-11 rounded-full object-cover border"

                            />

                        ) : (

                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-200">

                                <User

                                    size={18}

                                    className="text-slate-500"

                                />

                            </div>

                        )

                    }

                    <div>

                        <h4 className="font-semibold text-slate-800">

                            {leave.employee?.name || "-"}

                        </h4>

                        <p className="text-xs text-slate-500">

                            {leave.employee?.employeeCode || "-"}

                        </p>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td className="px-5 py-4">

                <div

                    className="flex items-center gap-2 truncate"

                    title={leave.client?.companyName}

                >

                    <Building2

                        size={16}

                        className="text-slate-400"

                    />

                    <span className="truncate">

                        {leave.client?.companyName || "-"}

                    </span>

                </div>

            </td>

            {/* Site */}

            <td className="px-5 py-4">

                <div

                    className="flex items-center gap-2 truncate"

                    title={leave.site?.siteName}

                >

                    <MapPin

                        size={16}

                        className="text-slate-400"

                    />

                    <span className="truncate">

                        {leave.site?.siteName || "-"}

                    </span>

                </div>

            </td>

            {/* Leave Type */}

            <td className="px-5 py-4">

                <span

                    className={`

                        inline-flex

                        rounded-full

                        px-3

                        py-1

                        text-xs

                        font-semibold

                        ${leaveTypeColors[leave.leaveType] ||

                        "bg-slate-100 text-slate-700"}

                    `}

                >

                    {leave.leaveType}

                </span>

            </td>

            {/* Paid */}

            <td className="px-5 py-4">

                <span

                    className={`

                        inline-flex

                        rounded-full

                        px-3

                        py-1

                        text-xs

                        font-semibold

                        ${leave.isPaid

                            ? "bg-green-100 text-green-700"

                            : "bg-red-100 text-red-700"}

                    `}

                >

                    {leave.isPaid ? "Paid" : "Unpaid"}

                </span>

            </td>

            {/* From Date */}

            <td className="px-5 py-4 whitespace-nowrap">

                <div className="flex items-center gap-2">

                    <Calendar

                        size={16}

                        className="text-slate-400"

                    />

                    {formatDate(leave.fromDate)}

                </div>

            </td>

            {/* To Date */}

            <td className="px-5 py-4 whitespace-nowrap">

                <div className="flex items-center gap-2">

                    <Calendar

                        size={16}

                        className="text-slate-400"

                    />

                    {formatDate(leave.toDate)}

                </div>

            </td>

            {/* Days */}

            <td className="px-5 py-4 whitespace-nowrap font-medium">

                {leave.totalDays}

            </td>

            {/* Approved By */}

            <td className="px-5 py-4">

                {leave.approvedBy?.name || "-"}

            </td>

            {/* Status */}

            <td className="px-5 py-4">

                <span

                    className={`

                        inline-flex

                        rounded-full

                        px-3

                        py-1

                        text-xs

                        font-semibold

                        ${statusColors[leave.status] ||

                        "bg-slate-100 text-slate-700"}

                    `}

                >

                    {leave.status}

                </span>

            </td>

        </tr>

    );

}