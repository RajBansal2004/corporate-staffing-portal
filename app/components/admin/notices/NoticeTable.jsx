"use client";

import {
    Eye,
    Pencil,
    Trash2,
    FileText,
} from "lucide-react";

export default function NoticeTable({
    notices = [],
    onView,
    onEdit,
    onDelete,
}) {
    return (
        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            "
        >

            <div className="overflow-x-auto">

                <table className="w-full min-w-[900px]">

                    {/* =====================================================
                        HEAD
                    ===================================================== */}

                    <thead>

                        <tr
                            className="
                                border-b
                                border-slate-200
                                bg-slate-50/70
                            "
                        >

                            <th
                                className="
                                    px-5
                                    py-4
                                    text-left
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Notice
                            </th>


                            <th
                                className="
                                    px-5
                                    py-4
                                    text-left
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Type
                            </th>


                            <th
                                className="
                                    px-5
                                    py-4
                                    text-left
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Publish
                            </th>


                            <th
                                className="
                                    px-5
                                    py-4
                                    text-left
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Expiry
                            </th>


                            <th
                                className="
                                    px-5
                                    py-4
                                    text-left
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Status
                            </th>


                            <th
                                className="
                                    px-5
                                    py-4
                                    text-right
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Actions
                            </th>

                        </tr>

                    </thead>


                    {/* =====================================================
                        BODY
                    ===================================================== */}

                    <tbody>

                        {notices.length > 0 ? (

                            notices.map((notice) => (

                                <NoticeRow
                                    key={notice._id}
                                    notice={notice}
                                    onView={onView}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="
                                        px-5
                                        py-12
                                        text-center
                                        text-sm
                                        text-slate-400
                                    "
                                >
                                    No notices found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}


// =====================================================
// Notice Row
// =====================================================

function NoticeRow({
    notice,
    onView,
    onEdit,
    onDelete,
}) {

    return (

        <tr
            className="
                border-b
                border-slate-100
                last:border-0
                hover:bg-slate-50/50
                transition-colors
            "
        >

            {/* =====================================================
                NOTICE
            ===================================================== */}

            <td className="px-5 py-4">

                <div className="flex items-center gap-3">

                    {/* Icon */}

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]/10
                            text-[#0D3B8E]
                        "
                    >

                        <FileText
                            size={19}
                        />

                    </div>


                    {/* Content */}

                    <div className="min-w-0">

                        <p
                            className="
                                max-w-[320px]
                                truncate
                                text-sm
                                font-semibold
                                text-slate-800
                            "
                            title={notice.title}
                        >
                            {notice.title ||
                                "Untitled Notice"}
                        </p>


                        <p
                            className="
                                mt-0.5
                                max-w-[320px]
                                truncate
                                text-xs
                                text-slate-400
                            "
                            title={
                                notice.shortDescription ||
                                notice.slug
                            }
                        >
                            {notice.shortDescription ||
                                notice.slug ||
                                "No description"}
                        </p>

                    </div>

                </div>

            </td>


            {/* =====================================================
                TYPE
            ===================================================== */}

            <td className="px-5 py-4">

                <span
                    className="
                        inline-flex
                        rounded-lg
                        bg-slate-100
                        px-3
                        py-1.5
                        text-xs
                        font-semibold
                        text-slate-600
                    "
                >
                    {notice.type ||
                        "General"}
                </span>

            </td>


            {/* =====================================================
                PUBLISH DATE
            ===================================================== */}

            <td
                className="
                    px-5
                    py-4
                    text-sm
                    text-slate-500
                "
            >

                {formatDate(
                    notice.publishDate
                )}

            </td>


            {/* =====================================================
                EXPIRY DATE
            ===================================================== */}

            <td
                className="
                    px-5
                    py-4
                    text-sm
                    text-slate-500
                "
            >

                {notice.expiryDate
                    ? formatDate(
                          notice.expiryDate
                      )
                    : "No expiry"}

            </td>


            {/* =====================================================
                STATUS
            ===================================================== */}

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
                            notice.status ===
                            "Active"
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-slate-100 text-slate-500"
                        }
                    `}
                >

                    {notice.status ||
                        "Inactive"}

                </span>

            </td>


            {/* =====================================================
                ACTIONS
            ===================================================== */}

            <td className="px-5 py-4">

                <div
                    className="
                        flex
                        justify-end
                        gap-2
                    "
                >

                    {/* View */}

                    <button
                        type="button"
                        title="View"
                        onClick={() =>
                            onView?.(notice)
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
                            transition
                            hover:bg-slate-50
                            hover:text-slate-800
                        "
                    >

                        <Eye
                            size={16}
                        />

                    </button>


                    {/* Edit */}

                    <button
                        type="button"
                        title="Edit"
                        onClick={() =>
                            onEdit?.(notice)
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
                            transition
                            hover:bg-blue-50
                        "
                    >

                        <Pencil
                            size={16}
                        />

                    </button>


                    {/* Delete */}

                    <button
                        type="button"
                        title="Delete"
                        onClick={() =>
                            onDelete?.(
                                notice._id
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
                            transition
                            hover:bg-red-50
                        "
                    >

                        <Trash2
                            size={16}
                        />

                    </button>

                </div>

            </td>

        </tr>
    );
}


// =====================================================
// Date Formatter
// =====================================================

function formatDate(value) {

    if (!value) {
        return "—";
    }


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "—";
    }


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );
}