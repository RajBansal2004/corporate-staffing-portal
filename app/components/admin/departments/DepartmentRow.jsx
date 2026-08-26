"use client";

import {
    Layers,
    Mail,
    MapPin,
    CalendarDays,
} from "lucide-react";

import StatusBadge from "../common/StatusBadge";
import ActionButtons from "../common/ActionButtons";

export default function DepartmentRow({
    department,
    onView,
    onEdit,
    onDelete,
}) {

    const departmentName =
        department?.departmentName || "-";


    const departmentType =
        department?.departmentType || "-";


    const contact =
        department?.email ||
        department?.phone ||
        "-";


    const location = [
        department?.city,
        department?.state,
    ]
        .filter(Boolean)
        .join(", ") || "-";


    const openingDate =
        department?.openingDate
            ? new Date(
                department.openingDate
            ).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                }
            )
            : "-";


    const status =
        department?.status || "Active";


    return (

        <tr
            className="
                border-b
                border-slate-100
                transition-colors
                hover:bg-slate-50/70
                last:border-b-0
            "
        >

            {/* =====================================================
                Department
            ===================================================== */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-3">

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            border
                            border-blue-100
                            bg-blue-50
                            text-[#0D3B8E]
                        "
                    >

                        <Layers size={20} />

                    </div>


                    <div className="min-w-0">

                        <div
                            className="
                                truncate
                                text-sm
                                font-bold
                                text-slate-800
                            "
                        >
                            {departmentName}
                        </div>


                        {department?.remarks && (

                            <div
                                className="
                                    mt-0.5
                                    max-w-[220px]
                                    truncate
                                    text-xs
                                    text-slate-400
                                "
                            >
                                {department.remarks}
                            </div>

                        )}

                    </div>

                </div>

            </td>


            {/* =====================================================
                Type
            ===================================================== */}

            <td className="px-6 py-5">

                <span
                    className="
                        inline-flex
                        whitespace-nowrap
                        items-center
                        rounded-lg
                        border
                        border-slate-200
                        bg-slate-50
                        px-2.5
                        py-1.5
                        text-xs
                        font-semibold
                        text-slate-600
                    "
                >
                    {departmentType}
                </span>

            </td>


            {/* =====================================================
                Contact
            ===================================================== */}

            <td className="px-6 py-5">

                <div
                    className="
                        flex
                        max-w-[210px]
                        items-center
                        gap-2
                    "
                >

                    <Mail
                        size={15}
                        className="
                            shrink-0
                            text-slate-400
                        "
                    />


                    <span
                        className="
                            truncate
                            text-sm
                            text-slate-600
                        "
                    >
                        {contact}
                    </span>

                </div>

            </td>


            {/* =====================================================
                Location
            ===================================================== */}

            <td className="px-6 py-5">

                <div
                    className="
                        flex
                        max-w-[190px]
                        items-center
                        gap-2
                    "
                >

                    <MapPin
                        size={15}
                        className="
                            shrink-0
                            text-slate-400
                        "
                    />


                    <span
                        className="
                            truncate
                            text-sm
                            text-slate-600
                        "
                    >
                        {location}
                    </span>

                </div>

            </td>


            {/* =====================================================
                Opening Date
            ===================================================== */}

            <td className="px-6 py-5">

                <div
                    className="
                        flex
                        items-center
                        gap-2
                        whitespace-nowrap
                        text-sm
                        text-slate-600
                    "
                >

                    <CalendarDays
                        size={15}
                        className="
                            text-slate-400
                        "
                    />

                    <span>
                        {openingDate}
                    </span>

                </div>

            </td>


            {/* =====================================================
                Status
            ===================================================== */}

            <td className="px-6 py-5">

                <StatusBadge
                    status={status}
                />

            </td>


            {/* =====================================================
                Actions
            ===================================================== */}

            <td className="px-6 py-5">

                <div className="flex justify-center">

                    <ActionButtons
                        entity="Department"
                        showView
                        onView={() =>
                            onView(
                                department
                            )
                        }
                        onEdit={() =>
                            onEdit(
                                department
                            )
                        }
                        onDelete={() =>
                            onDelete(
                                department._id
                            )
                        }
                    />

                </div>

            </td>

        </tr>
    );
}