"use client";

import {
    User,
    Building2,
    MapPin,
    IndianRupee,
    CalendarDays,
    ArrowRightLeft,
    UserMinus,
    CheckCircle2,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";

export default function DeploymentRow({
    deployment,
    onView,
    onEdit,
    onTransfer,
    onRelieve,
    onComplete,
    onDelete,
}) {
    const statusColor = {
        Pending: "bg-yellow-100 text-yellow-700",
        Active: "bg-green-100 text-green-700",
        Transferred: "bg-blue-100 text-blue-700",
        Relieved: "bg-red-100 text-red-700",
        Completed: "bg-slate-200 text-slate-700",
        Cancelled: "bg-red-100 text-red-700",
    };

    return (
        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Deployment */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#0D3B8E]">
                        <Building2 size={20} />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div
                            className="truncate font-semibold text-slate-800"
                            title={deployment.deploymentNo}
                        >
                            {deployment.deploymentNo}
                        </div>

                        <div
                            className="mt-1 truncate text-xs text-slate-500"
                            title={deployment.department}
                        >
                            {deployment.department || "-"}
                        </div>

                    </div>

                </div>

            </td>

            {/* Employee */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-start gap-3">

                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100">
                        <User size={18} className="text-slate-600" />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div
                            className="truncate font-medium text-slate-800"
                            title={
                                deployment.employee?.name ||
                                deployment.employee?.fullName
                            }
                        >
                            {deployment.employee?.name ||
                                deployment.employee?.fullName ||
                                "-"}
                        </div>

                        <div
                            className="mt-1 truncate text-xs text-slate-500"
                            title={deployment.designation}
                        >
                            {deployment.designation || "-"}
                        </div>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td
                className="w-[220px] px-6 py-5 align-middle"
                title={deployment.client?.companyName}
            >
                <span className="block truncate font-medium">
                    {deployment.client?.companyName || "-"}
                </span>
            </td>

            {/* Site */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <MapPin
                        size={15}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={deployment.site?.siteName}
                    >
                        {deployment.site?.siteName || "-"}
                    </span>

                </div>

            </td>

            {/* Designation */}

            <td
                className="w-[180px] px-6 py-5 align-middle"
                title={deployment.designation}
            >
                <span className="block truncate">
                    {deployment.designation || "-"}
                </span>
            </td>

            {/* Shift */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <span className="inline-flex whitespace-nowrap rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                    {deployment.shift || "-"}
                </span>

            </td>

            {/* Salary */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center justify-center gap-1 whitespace-nowrap font-semibold text-green-600">

                    <IndianRupee size={14} />

                    {(deployment.salary || 0).toLocaleString()}

                </div>

            </td>

            {/* Contract End */}

            <td className="w-[160px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center justify-center gap-2 whitespace-nowrap">

                    <CalendarDays
                        size={15}
                        className="text-slate-400"
                    />

                    <span>
                        {deployment.contractEndDate
                            ? new Date(
                                  deployment.contractEndDate
                              ).toLocaleDateString()
                            : "-"}
                    </span>

                </div>

            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <span
                    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        statusColor[deployment.status] ||
                        "bg-slate-100 text-slate-700"
                    }`}
                >
                    {deployment.status}
                </span>

            </td>

            {/* Actions */}

            <td className="w-[180px] px-6 py-5 text-center align-middle">

                <div className="flex items-center justify-center gap-2 whitespace-nowrap">

                    <button
                        onClick={() => onTransfer(deployment)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700 transition hover:bg-blue-200"
                        title="Transfer"
                    >
                        <ArrowRightLeft size={16} />
                    </button>

                    <button
                        onClick={() => onRelieve(deployment)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-600 transition hover:bg-red-200"
                        title="Relieve"
                    >
                        <UserMinus size={16} />
                    </button>

                    <button
                        onClick={() => onComplete(deployment)}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-green-700 transition hover:bg-green-200"
                        title="Complete"
                    >
                        <CheckCircle2 size={16} />
                    </button>

                    <ActionButtons
                        entity="Deployment"
                        showView={true}
                        onView={() => onView(deployment)}
                        onEdit={() => onEdit(deployment)}
                        onDelete={() => onDelete(deployment._id)}
                    />

                </div>

            </td>

        </tr>
    );
}