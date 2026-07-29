"use client";

import {
    User,
    Building2,
    IndianRupee,
    CalendarDays,
    FileText,
    Send,
    Clock3,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";
import OfferStatusBadge from "./OfferStatusBadge";

export default function OfferRow({
    offer,
    onView,
    onEdit,
    onDelete,
    onSend,
    onUpload,
    onExpire,
}) {
    const candidate =
        offer.candidate?.user?.name ||
        offer.candidate?.name ||
        "-";

    const mobile =
        offer.candidate?.user?.mobile || "-";

    const client =
        offer.client?.companyName || "-";

    return (
        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Offer No */}

            <td className="w-[180px] px-6 py-5 align-middle">

                <span className="inline-flex whitespace-nowrap rounded-xl bg-blue-50 px-3 py-1.5 text-sm font-semibold text-[#0D3B8E]">
                    {offer.offerNo}
                </span>

            </td>

            {/* Candidate */}

            <td className="w-[240px] px-6 py-5 align-middle">

                <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D3B8E] to-[#2563EB] text-white">
                        <User size={20} />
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
                        className="flex-shrink-0 text-[#0D3B8E]"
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
                title={offer.designation}
            >
                <span className="block truncate font-medium text-slate-700">
                    {offer.designation || "-"}
                </span>
            </td>

            {/* Salary */}

            <td className="w-[150px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center justify-center gap-1 whitespace-nowrap font-semibold text-green-700">

                    <IndianRupee size={15} />

                    {(offer.offeredSalary || 0).toLocaleString()}

                </div>

                <div className="mt-1 text-xs text-slate-500">
                    {offer.salaryType || "-"}
                </div>

            </td>

            {/* Joining */}

            <td className="w-[180px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center gap-2 whitespace-nowrap">

                    <CalendarDays
                        size={15}
                        className="text-slate-400"
                    />

                    <span>
                        {offer.joiningDate
                            ? new Date(
                                  offer.joiningDate
                              ).toLocaleDateString()
                            : "-"}
                    </span>

                </div>

            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <OfferStatusBadge
                    status={offer.status}
                />

            </td>

            {/* Actions */}

            <td className="w-[380px] px-6 py-5 text-center align-middle">

                <div className="flex items-center justify-center gap-2 whitespace-nowrap">

                    <ActionButtons
                        entity="Offer"
                        showDelete={false}
                        onView={() => onView(offer)}
                        onEdit={() => onEdit(offer)}
                    />

                    <button
                        onClick={() => onUpload(offer)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg bg-indigo-100 px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-200"
                    >
                        <FileText size={14} />
                        Upload
                    </button>

                    <button
                        onClick={() => onSend(offer)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg bg-blue-100 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-200"
                    >
                        <Send size={14} />
                        Send
                    </button>

                    <button
                        onClick={() => onExpire(offer)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg bg-orange-100 px-3 text-xs font-semibold text-orange-700 hover:bg-orange-200"
                    >
                        <Clock3 size={14} />
                        Expire
                    </button>

                </div>

            </td>

        </tr>
    );
}