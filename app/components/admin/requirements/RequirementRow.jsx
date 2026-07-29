"use client";

import {
    Briefcase,
    Building2,
    Users,
    UserCheck,
    AlertCircle,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";

export default function RequirementRow({
    requirement,
    onView,
    onEdit,
    onAssign,
    onDelete,
}) {
    const pending =
        Number(requirement.vacancies || 0) -
        Number(requirement.filledVacancies || 0);

    const priorityColor = {
        Low: "bg-slate-100 text-slate-700",
        Medium: "bg-blue-100 text-blue-700",
        High: "bg-orange-100 text-orange-700",
        Urgent: "bg-red-100 text-red-700",
    };

    const statusColor = {
        Open: "bg-green-100 text-green-700",
        "In Progress": "bg-blue-100 text-blue-700",
        "On Hold": "bg-yellow-100 text-yellow-700",
        Closed: "bg-slate-200 text-slate-700",
        Cancelled: "bg-red-100 text-red-700",
    };

    return (
        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Requirement */}

            <td className="w-[260px] px-6 py-5 align-middle">
                <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#0D3B8E]">
                        <Briefcase size={20} />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div
                            className="truncate font-semibold text-slate-800"
                            title={requirement.requirementNo}
                        >
                            {requirement.requirementNo}
                        </div>

                        <div
                            className="mt-1 line-clamp-2 text-sm text-slate-500"
                            title={requirement.jobTitle}
                        >
                            {requirement.jobTitle}
                        </div>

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
                        className="truncate font-medium"
                        title={requirement.client?.companyName}
                    >
                        {requirement.client?.companyName || "-"}
                    </span>

                </div>
            </td>

            {/* Service */}

            <td
                className="w-[170px] px-6 py-5 align-middle truncate"
                title={requirement.service}
            >
                {requirement.service}
            </td>

            {/* Required */}

            <td className="w-[100px] px-6 py-5 text-center align-middle">
                <div className="inline-flex items-center gap-2">

                    <Users
                        size={15}
                        className="text-slate-400"
                    />

                    <span className="font-semibold">
                        {requirement.vacancies}
                    </span>

                </div>
            </td>

            {/* Filled */}

            <td className="w-[100px] px-6 py-5 text-center align-middle">
                <span className="font-semibold text-green-600">
                    {requirement.filledVacancies}
                </span>
            </td>

            {/* Pending */}

            <td className="w-[100px] px-6 py-5 text-center align-middle">
                <span className="font-semibold text-red-600">
                    {pending}
                </span>
            </td>

            {/* Recruiter */}

            <td className="w-[220px] px-6 py-5 align-middle">
                <div className="flex items-center gap-2">

                    <UserCheck
                        size={15}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={requirement.assignedRecruiter?.name}
                    >
                        {requirement.assignedRecruiter?.name ||
                            "Not Assigned"}
                    </span>

                </div>
            </td>

            {/* Priority */}

            <td className="w-[120px] px-6 py-5 text-center align-middle">
                <span
                    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        priorityColor[requirement.priority] ||
                        priorityColor.Medium
                    }`}
                >
                    {requirement.priority}
                </span>
            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">
                <span
                    className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        statusColor[requirement.status] ||
                        statusColor.Open
                    }`}
                >
                    {requirement.status}
                </span>
            </td>

            {/* Assign */}

            <td className="w-[100px] px-6 py-5 text-center align-middle">
                <button
                    onClick={() => onAssign(requirement)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700 transition hover:bg-amber-200"
                    title="Assign Recruiter"
                >
                    <AlertCircle size={16} />
                </button>
            </td>

            {/* Actions */}

            <td className="w-[130px] px-6 py-5 text-center align-middle">
                <ActionButtons
                    entity="Requirement"
                    showView={true}
                    viewLink={`/admin/requirements/${requirement._id}`}
                    onEdit={() => onEdit(requirement)}
                    onDelete={() => onDelete(requirement._id)}
                />
            </td>

        </tr>
    );
}