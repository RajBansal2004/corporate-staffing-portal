"use client";

import {
    User,
    Building2,
    CalendarDays,
    UserCheck,
    BadgeCheck,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";
import JoiningStatusBadge from "./JoiningStatusBadge";

export default function JoiningRow({
    joining,
    onView,
    onApprove,
    onUpload,
    onDelete,
}) {
    const candidate =
        joining.candidate?.user?.name ||
        joining.candidate?.name ||
        "-";

    const mobile =
        joining.candidate?.user?.mobile ||
        joining.candidate?.mobile ||
        "-";

    const client =
        joining.client?.companyName ||
        "-";

    const designation =
        joining.designation ||
        joining.job?.jobTitle ||
        joining.job?.title ||
        "-";

    return (
        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Candidate */}

            <td className="w-[240px] px-6 py-5 align-middle">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                        <User
                            size={20}
                            className="text-[#0D3B8E]"
                        />
                    </div>

                    <div className="min-w-0 flex-1">

                        <h4
                            className="truncate font-semibold text-slate-800"
                            title={candidate}
                        >
                            {candidate}
                        </h4>

                        <p
                            className="truncate text-xs text-slate-500"
                            title={mobile}
                        >
                            {mobile}
                        </p>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <Building2
                        size={16}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={client}
                    >
                        {client}
                    </span>

                </div>

            </td>

            {/* Designation */}

            <td
                className="w-[220px] px-6 py-5 align-middle"
                title={designation}
            >
                <span className="block truncate">
                    {designation}
                </span>
            </td>

            {/* Joining Date */}

            <td className="w-[180px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center gap-2 whitespace-nowrap">

                    <CalendarDays
                        size={16}
                        className="text-slate-400"
                    />

                    <span>
                        {joining.joiningDate
                            ? new Date(
                                  joining.joiningDate
                              ).toLocaleDateString()
                            : "-"}
                    </span>

                </div>

            </td>

            {/* Reporting Manager */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <UserCheck
                        size={16}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={joining.reportingManager}
                    >
                        {joining.reportingManager || "-"}
                    </span>

                </div>

            </td>

            {/* Employee Code */}

            <td className="w-[160px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <BadgeCheck
                        size={16}
                        className="flex-shrink-0 text-green-600"
                    />

                    <span
                        className="truncate"
                        title={joining.employeeCode}
                    >
                        {joining.employeeCode || "-"}
                    </span>

                </div>

            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <JoiningStatusBadge
                    status={joining.status}
                />

            </td>

            {/* Actions */}

            <td className="w-[320px] px-6 py-5 text-center align-middle">

                <div className="flex items-center justify-center gap-2 whitespace-nowrap">

                    <ActionButtons
                        entity="Joining"
                        showEdit={false}
                        showView={true}
                        onView={() => onView(joining)}
                        onDelete={() => onDelete(joining._id)}
                    />

                    {joining.status !== "Joined" && (
                        <>
                            <button
                                onClick={() => onUpload(joining)}
                                className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-200"
                            >
                                Upload Docs
                            </button>

                            <button
                                onClick={() => onApprove(joining)}
                                className="rounded-lg bg-green-100 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-200"
                            >
                                Approve
                            </button>
                        </>
                    )}

                </div>

            </td>

        </tr>
    );
}