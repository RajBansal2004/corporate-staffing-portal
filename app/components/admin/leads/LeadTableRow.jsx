"use client";

import {
    Building2,
    User,
    Phone,
    Briefcase,
    CalendarDays,
} from "lucide-react";

import LeadStatusBadge from "./LeadStatusBadge";
import LeadPriorityBadge from "./LeadPriorityBadge";
import LeadActionMenu from "./LeadActionMenu";

export default function LeadTableRow({
    lead,
    ...actions
}) {
    return (
        <tr className="border-b border-slate-100 transition-all duration-200 hover:bg-slate-50">

          {/* Lead No */}

<td className="w-[170px] px-6 py-5 align-middle">

    <span
        className="inline-flex h-10 items-center whitespace-nowrap rounded-xl bg-blue-50 px-4 text-sm font-bold text-[#0D3B8E]"
        title={lead.leadNo}
    >
        {lead.leadNo || "-"}
    </span>

</td>

            {/* Company */}

            <td className="w-[260px] px-6 py-5 align-middle">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#0D3B8E]">
                        <Building2 size={18} />
                    </div>

                    <div className="min-w-0 flex-1">

                        <h4
                            className="truncate font-semibold text-slate-800"
                            title={lead.companyName}
                        >
                            {lead.companyName || "-"}
                        </h4>

                    </div>

                </div>

            </td>

            {/* Contact */}

            <td className="w-[240px] px-6 py-5 align-middle">

                <div className="min-w-0">

                    <div
                        className="flex items-center gap-2 truncate font-medium text-slate-800"
                        title={lead.contactPerson}
                    >
                        <User
                            size={15}
                            className="flex-shrink-0 text-slate-400"
                        />

                        {lead.contactPerson || "-"}
                    </div>

                    <div
                        className="mt-1 flex items-center gap-2 truncate text-xs text-slate-500"
                        title={lead.phone}
                    >
                        <Phone
                            size={13}
                            className="flex-shrink-0"
                        />

                        {lead.phone || "-"}
                    </div>

                </div>

            </td>

            {/* Service */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <Briefcase
                        size={15}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={lead.service}
                    >
                        {lead.service || "-"}
                    </span>

                </div>

            </td>

            {/* Priority */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <LeadPriorityBadge
                    priority={lead.priority}
                />

            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <LeadStatusBadge
                    status={lead.status}
                />

            </td>

            {/* Executive */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <span
                    className="block truncate"
                    title={
                        lead.assignedTo?.name ||
                        lead.executive?.name
                    }
                >
                    {lead.assignedTo?.name ||
                        lead.executive?.name ||
                        "-"}
                </span>

            </td>

            {/* Follow Up */}

            <td className="w-[180px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center gap-2 whitespace-nowrap">

                    <CalendarDays
                        size={15}
                        className="text-slate-400"
                    />

                    <span>
                        {lead.nextFollowupDate
                            ? new Date(
                                  lead.nextFollowupDate
                              ).toLocaleDateString()
                            : "-"}
                    </span>

                </div>

            </td>

            {/* Actions */}

            <td className="w-[350px] px-6 py-5 text-center align-middle">

                <div className="flex items-center justify-center gap-2 whitespace-nowrap">

                    <LeadActionMenu
                        lead={lead}
                        {...actions}
                    />

                </div>

            </td>

        </tr>
    );
}