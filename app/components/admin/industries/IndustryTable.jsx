"use client";

import {
    Pencil,
    Trash2,
    Eye,
    ImageOff,
    Loader2,
} from "lucide-react";

export default function IndustryTable({
    industries = [],
    onView,
    onEdit,
    onDelete,
    deletingId = null,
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

                <table className="w-full min-w-[850px]">

                    {/* =====================================================
                        Header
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
                                Industry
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
                                Slug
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
                                Order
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
                        Body
                    ===================================================== */}

                    <tbody>

                        {industries.map((industry) => {

                            const isDeleting =
                                deletingId === industry._id;

                            return (

                                <tr
                                    key={industry._id}
                                    className="
                                        border-b
                                        border-slate-100
                                        last:border-0
                                        transition-colors
                                        hover:bg-slate-50/50
                                    "
                                >

                                    {/* =================================================
                                        Industry
                                    ================================================= */}

                                    <td className="px-5 py-4">

                                        <div className="flex items-center gap-3">

                                            {/* Image */}

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (
                                                        industry.image &&
                                                        onView
                                                    ) {
                                                        onView(industry);
                                                    }
                                                }}
                                                disabled={!industry.image}
                                                className={`
                                                    group
                                                    relative
                                                    h-12
                                                    w-16
                                                    shrink-0
                                                    overflow-hidden
                                                    rounded-xl
                                                    border
                                                    border-slate-200
                                                    bg-slate-100
                                                    ${
                                                        industry.image
                                                            ? "cursor-pointer"
                                                            : "cursor-default"
                                                    }
                                                `}
                                                title={
                                                    industry.image
                                                        ? "View image"
                                                        : "No image"
                                                }
                                            >

                                                {industry.image ? (

                                                    <img
                                                        src={
                                                            industry.image
                                                        }
                                                        alt={
                                                            industry.name ||
                                                            "Industry"
                                                        }
                                                        loading="lazy"
                                                        className="
                                                            h-full
                                                            w-full
                                                            object-cover
                                                            transition-transform
                                                            duration-300
                                                            group-hover:scale-105
                                                        "
                                                    />

                                                ) : (

                                                    <div
                                                        className="
                                                            flex
                                                            h-full
                                                            w-full
                                                            items-center
                                                            justify-center
                                                            text-slate-300
                                                        "
                                                    >

                                                        <ImageOff
                                                            size={18}
                                                        />

                                                    </div>

                                                )}

                                                {industry.image && (

                                                    <div
                                                        className="
                                                            absolute
                                                            inset-0
                                                            flex
                                                            items-center
                                                            justify-center
                                                            bg-black/0
                                                            text-white
                                                            opacity-0
                                                            transition
                                                            group-hover:bg-black/30
                                                            group-hover:opacity-100
                                                        "
                                                    >

                                                        <Eye
                                                            size={16}
                                                        />

                                                    </div>

                                                )}

                                            </button>


                                            {/* Name + Description */}

                                            <div className="min-w-0">

                                                <p
                                                    className="
                                                        truncate
                                                        text-sm
                                                        font-semibold
                                                        text-slate-800
                                                    "
                                                >

                                                    {industry.name}

                                                </p>

                                                <p
                                                    className="
                                                        mt-0.5
                                                        max-w-[360px]
                                                        truncate
                                                        text-xs
                                                        text-slate-400
                                                    "
                                                >

                                                    {
                                                        industry.shortDescription ||
                                                        "No description available"
                                                    }

                                                </p>

                                            </div>

                                        </div>

                                    </td>


                                    {/* =================================================
                                        Slug
                                    ================================================= */}

                                    <td
                                        className="
                                            px-5
                                            py-4
                                            text-sm
                                            text-slate-500
                                        "
                                    >

                                        <span
                                            className="
                                                rounded-md
                                                bg-slate-50
                                                px-2
                                                py-1
                                                font-mono
                                                text-xs
                                            "
                                        >

                                            {industry.slug}

                                        </span>

                                    </td>


                                    {/* =================================================
                                        Order
                                    ================================================= */}

                                    <td
                                        className="
                                            px-5
                                            py-4
                                            text-sm
                                            font-medium
                                            text-slate-600
                                        "
                                    >

                                        {industry.sortOrder ?? 0}

                                    </td>


                                    {/* =================================================
                                        Status
                                    ================================================= */}

                                    <td className="px-5 py-4">

                                        <span
                                            className={`
                                                inline-flex
                                                items-center
                                                gap-1.5
                                                rounded-full
                                                px-3
                                                py-1
                                                text-xs
                                                font-semibold
                                                ${
                                                    industry.status ===
                                                    "Active"
                                                        ? "bg-emerald-50 text-emerald-600"
                                                        : "bg-slate-100 text-slate-500"
                                                }
                                            `}
                                        >

                                            <span
                                                className={`
                                                    h-1.5
                                                    w-1.5
                                                    rounded-full
                                                    ${
                                                        industry.status ===
                                                        "Active"
                                                            ? "bg-emerald-500"
                                                            : "bg-slate-400"
                                                    }
                                                `}
                                            />

                                            {industry.status}

                                        </span>

                                    </td>


                                    {/* =================================================
                                        Actions
                                    ================================================= */}

                                    <td className="px-5 py-4">

                                        <div className="flex justify-end gap-2">

                                            {/* View */}

                                            <button
                                                type="button"
                                                title="View Industry"
                                                onClick={() =>
                                                    onView?.(industry)
                                                }
                                                disabled={isDeleting}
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
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-50
                                                "
                                            >

                                                <Eye
                                                    size={16}
                                                />

                                            </button>


                                            {/* Edit */}

                                            <button
                                                type="button"
                                                title="Edit Industry"
                                                onClick={() =>
                                                    onEdit?.(industry)
                                                }
                                                disabled={isDeleting}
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
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-50
                                                "
                                            >

                                                <Pencil
                                                    size={16}
                                                />

                                            </button>


                                            {/* Delete */}

                                            <button
                                                type="button"
                                                title="Delete Industry"
                                                onClick={() =>
                                                    onDelete?.(
                                                        industry._id
                                                    )
                                                }
                                                disabled={isDeleting}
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
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-50
                                                "
                                            >

                                                {isDeleting ? (

                                                    <Loader2
                                                        size={16}
                                                        className="animate-spin"
                                                    />

                                                ) : (

                                                    <Trash2
                                                        size={16}
                                                    />

                                                )}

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