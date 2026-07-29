"use client";

import {
    CheckCircle2,
    Eye,
    XCircle,
    CalendarDays,
} from "lucide-react";

import LeaveStatusBadge from "./LeaveStatusBadge";
import { useState } from "react";

export default function LeaveTableRow({

    leave,

    selected = false,

    onSelect,

    onView,

    onApprove,

    onReject,

}) {
    const [confirm, setConfirm] = useState({
        open: false,
        type: null,
    });
    const employee =
        leave?.employee?.user || {};

    const employeeName =
        employee?.name || "-";

    const employeeCode =
        leave?.employee?.employeeCode ||
        leave?.employee?.employee_id ||
        "-";

    const department =
        leave?.employee?.department?.name ||
        "-";

    const avatar = employeeName.charAt(0).toUpperCase();

    return (
        <>
            <tr className="border-b border-slate-100 transition hover:bg-[#F8FAFD]">

                {/* Checkbox */}

                <td className="px-6 py-5">

                    <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => onSelect?.(leave._id)}
                        className="
                        h-4
                        w-4
                        rounded
                        border-slate-300
                        text-[#0D3B8E]
                        focus:ring-[#0D3B8E]
                    "
                    />

                </td>

                {/* Employee */}

                <td className="px-6 py-5">

                    <div className="flex items-center gap-4">

                        <div
                            className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-full
                            bg-blue-100
                            text-base
                            font-bold
                            text-[#0D3B8E]
                        "
                        >
                            {avatar}
                        </div>

                        <div>

                            <h4 className="font-semibold text-slate-800">

                                {employeeName}

                            </h4>

                            <p className="text-xs text-slate-500">

                                {employeeCode}

                            </p>

                            <p className="text-xs text-slate-400">

                                {department}

                            </p>

                        </div>

                    </div>

                </td>

                {/* Leave Type */}

                <td className="px-6 py-5">

                    <span
                        className="
                        rounded-lg
                        bg-blue-50
                        px-3
                        py-1.5
                        text-sm
                        font-medium
                        text-[#0D3B8E]
                    "
                    >

                        {leave.leaveType}

                    </span>

                </td>

                {/* Duration */}

                <td className="px-6 py-5">

                    <div className="flex items-start gap-2">

                        <CalendarDays
                            size={16}
                            className="mt-1 text-slate-400"
                        />

                        <div>

                            <p className="text-sm font-medium">

                                {new Date(
                                    leave.fromDate
                                ).toLocaleDateString()}

                            </p>

                            <p className="text-sm text-slate-500">

                                {new Date(
                                    leave.toDate
                                ).toLocaleDateString()}

                            </p>

                        </div>

                    </div>

                </td>

                {/* Days */}

                <td className="px-6 py-5">

                    <span className="font-semibold">

                        {leave.totalDays}

                    </span>

                </td>

                {/* Status */}

                <td className="px-6 py-5">

                    <LeaveStatusBadge
                        status={leave.status}
                    />

                </td>

                {/* Actions */}

                <td className="px-6 py-5">

                    <div className="flex items-center justify-center gap-2">

                        {/* View */}

                        <button
                            onClick={() => onView?.(leave)}
                            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 transition"
                        >
                            <Eye size={16} />
                            View
                        </button>

                        {leave.status === "Pending" && (
                            <>
                                <button
                                    onClick={() =>
                                        setConfirm({
                                            open: true,
                                            type: "approve",
                                        })
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
                                >
                                    <CheckCircle2 size={16} />
                                    Approve
                                </button>

                                <button
                                    onClick={() =>
                                        setConfirm({
                                            open: true,
                                            type: "reject",
                                        })
                                    }
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 transition"
                                >
                                    <XCircle size={16} />
                                    Reject
                                </button>
                            </>
                        )}

                    </div>

                </td>

            </tr>
            {confirm.open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

                        <h3 className="text-xl font-bold text-slate-800">

                            {confirm.type === "approve"
                                ? "Approve Leave?"
                                : "Reject Leave?"}

                        </h3>

                        <p className="mt-3 text-sm text-slate-500">

                            {confirm.type === "approve"
                                ? `Are you sure you want to approve ${employeeName}'s leave request?`
                                : `Are you sure you want to reject ${employeeName}'s leave request?`}

                        </p>

                        <div className="mt-6 flex justify-end gap-3">

                            <button
                                onClick={() =>
                                    setConfirm({
                                        open: false,
                                        type: null,
                                    })
                                }
                                className="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => {

                                    if (confirm.type === "approve") {
                                        onApprove?.(leave);
                                    } else {
                                        onReject?.(leave);
                                    }

                                    setConfirm({
                                        open: false,
                                        type: null,
                                    });

                                }}
                                className={`rounded-lg px-4 py-2 text-white ${confirm.type === "approve"
                                        ? "bg-green-600 hover:bg-green-700"
                                        : "bg-red-600 hover:bg-red-700"
                                    }`}
                            >
                                {confirm.type === "approve"
                                    ? "Approve"
                                    : "Reject"}
                            </button>

                        </div>

                    </div>

                </div>
            )}
        </>
    );

}