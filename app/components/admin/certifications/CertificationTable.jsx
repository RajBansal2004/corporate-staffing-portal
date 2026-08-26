"use client";

import {
    Eye,
    Pencil,
    Trash2,
    FileText,
    ExternalLink,
} from "lucide-react";

export default function CertificationTable({
    certifications = [],
    onView,
    onEdit,
    onDelete,
}) {
    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[1050px]">

                    <thead>

                        <tr className="border-b border-slate-200 bg-slate-50/70">

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Certification
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Type
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Certificate No.
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Validity
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Document
                            </th>

                            <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Status
                            </th>

                            <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {certifications.map((certification) => {

                            const isExpired =
                                certification.expiryDate &&
                                new Date(
                                    certification.expiryDate
                                ) < new Date();

                            return (

                                <tr
                                    key={certification._id}
                                    className="
                                        border-b
                                        border-slate-100
                                        last:border-0
                                        hover:bg-slate-50/50
                                    "
                                >

                                    {/* Name */}

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-3">

                                            <div className="
                                                flex
                                                h-10
                                                w-10
                                                shrink-0
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-[#0D3B8E]/10
                                                text-[#0D3B8E]
                                            ">

                                                <FileText
                                                    size={19}
                                                />

                                            </div>

                                            <div className="min-w-0">

                                                <p className="
                                                    truncate
                                                    text-sm
                                                    font-semibold
                                                    text-slate-800
                                                ">
                                                    {certification.name}
                                                </p>

                                                <p className="
                                                    mt-0.5
                                                    max-w-[260px]
                                                    truncate
                                                    text-xs
                                                    text-slate-400
                                                ">
                                                    {certification.issuingAuthority ||
                                                        "No authority specified"}
                                                </p>

                                            </div>

                                        </div>

                                    </td>


                                    {/* Type */}

                                    <td className="px-5 py-4">

                                        <span className="
                                            inline-flex
                                            rounded-lg
                                            bg-slate-100
                                            px-3
                                            py-1.5
                                            text-xs
                                            font-semibold
                                            text-slate-600
                                        ">
                                            {certification.type}
                                        </span>

                                    </td>


                                    {/* Number */}

                                    <td className="
                                        px-5
                                        py-4
                                        text-sm
                                        text-slate-500
                                    ">

                                        {certification.certificateNumber ||
                                            "—"}

                                    </td>


                                    {/* Validity */}

                                    <td className="px-5 py-4">

                                        <div className="text-xs">

                                            <p className="text-slate-500">

                                                Issue:{" "}

                                                {formatDate(
                                                    certification.issueDate
                                                )}

                                            </p>

                                            <p
                                                className={
                                                    isExpired
                                                        ? "mt-1 font-semibold text-red-500"
                                                        : "mt-1 text-slate-500"
                                                }
                                            >

                                                Expiry:{" "}

                                                {formatDate(
                                                    certification.expiryDate
                                                )}

                                            </p>

                                        </div>

                                    </td>


                                    {/* Document */}

                                    <td className="px-5 py-4">

                                        {certification.document ? (

                                            <a
                                                href={
                                                    certification.document
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="
                                                    inline-flex
                                                    items-center
                                                    gap-1.5
                                                    rounded-lg
                                                    border
                                                    border-blue-100
                                                    bg-blue-50
                                                    px-3
                                                    py-1.5
                                                    text-xs
                                                    font-semibold
                                                    text-blue-600
                                                    hover:bg-blue-100
                                                "
                                            >

                                                <ExternalLink
                                                    size={14}
                                                />

                                                View

                                            </a>

                                        ) : (

                                            <span className="
                                                text-xs
                                                text-slate-400
                                            ">
                                                No document
                                            </span>

                                        )}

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
                                                ${
                                                    certification.status ===
                                                    "Active"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : "bg-slate-100 text-slate-500"
                                                }
                                            `}
                                        >
                                            {certification.status}
                                        </span>

                                    </td>


                                    {/* Actions */}

                                    <td className="px-5 py-4">

                                        <div className="
                                            flex
                                            justify-end
                                            gap-2
                                        ">

                                            <button
                                                type="button"
                                                title="View"
                                                onClick={() =>
                                                    onView(
                                                        certification
                                                    )
                                                }
                                                className="
                                                    flex
                                                    h-9
                                                    w-9
                                                    items-center
                                                    justify-center
                                                    rounded-lg
                                                    border
                                                    border-slate-200
                                                    text-slate-500
                                                    hover:bg-slate-50
                                                    hover:text-slate-800
                                                "
                                            >
                                                <Eye size={16} />
                                            </button>


                                            <button
                                                type="button"
                                                title="Edit"
                                                onClick={() =>
                                                    onEdit(
                                                        certification
                                                    )
                                                }
                                                className="
                                                    flex
                                                    h-9
                                                    w-9
                                                    items-center
                                                    justify-center
                                                    rounded-lg
                                                    border
                                                    border-blue-100
                                                    text-blue-600
                                                    hover:bg-blue-50
                                                "
                                            >
                                                <Pencil size={16} />
                                            </button>


                                            <button
                                                type="button"
                                                title="Delete"
                                                onClick={() =>
                                                    onDelete(
                                                        certification._id
                                                    )
                                                }
                                                className="
                                                    flex
                                                    h-9
                                                    w-9
                                                    items-center
                                                    justify-center
                                                    rounded-lg
                                                    border
                                                    border-red-100
                                                    text-red-500
                                                    hover:bg-red-50
                                                "
                                            >
                                                <Trash2 size={16} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            );

                        })}

                    </tbody>

                </table>

            </div>

        </div>
    );
}


function formatDate(date) {

    if (!date) return "No expiry";

    return new Date(date).toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );
}