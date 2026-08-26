"use client";

import {
    Edit,
    Trash2,
    Eye,
} from "lucide-react";

export default function ServiceTable({
    services,
    onView,
    onEdit,
    onDelete,
}) {

    return (

        <div className="
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-[0_2px_16px_rgba(15,23,42,0.04)]
        ">

            <div className="overflow-x-auto">

                <table className="w-full min-w-[850px]">

                    <thead>

                        <tr className="border-b border-slate-200 bg-slate-50/70">

                            <th className="
                            px-5
                            py-4
                            text-left
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                #
                            </th>

                            <th className="
                            px-5
                            py-4
                            text-left
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                Service
                            </th>

                            <th className="
                            px-5
                            py-4
                            text-left
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                Slug
                            </th>

                            <th className="
                            px-5
                            py-4
                            text-left
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                Order
                            </th>

                            <th className="
                            px-5
                            py-4
                            text-left
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                Status
                            </th>

                            <th className="
                            px-5
                            py-4
                            text-right
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-500
                            ">
                                Actions
                            </th>

                        </tr>

                    </thead>


                    <tbody>

                        {services.map(
                            (service, index) => (

                                <tr
                                    key={service._id}
                                    className="
                                    border-b
                                    border-slate-100
                                    last:border-0
                                    hover:bg-slate-50/50
                                    "
                                >

                                    <td className="
                                    px-5
                                    py-4
                                    text-sm
                                    text-slate-500
                                    ">
                                        {index + 1}
                                    </td>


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
                                            text-sm
                                            font-bold
                                            text-[#0D3B8E]
                                            ">

                                                {service.name
                                                    ?.charAt(0)
                                                    ?.toUpperCase()}

                                            </div>

                                            <div className="min-w-0">

                                                <p className="
                                                truncate
                                                text-sm
                                                font-semibold
                                                text-slate-800
                                                ">

                                                    {service.name}

                                                </p>

                                                {service.shortDescription && (

                                                    <p className="
                                                    mt-0.5
                                                    max-w-[300px]
                                                    truncate
                                                    text-xs
                                                    text-slate-400
                                                    ">

                                                        {service.shortDescription}

                                                    </p>

                                                )}

                                            </div>

                                        </div>

                                    </td>


                                    <td className="
                                    px-5
                                    py-4
                                    text-sm
                                    text-slate-500
                                    ">

                                        {service.slug}

                                    </td>


                                    <td className="
                                    px-5
                                    py-4
                                    text-sm
                                    font-medium
                                    text-slate-700
                                    ">

                                        {service.sortOrder ?? 0}

                                    </td>


                                    <td className="px-5 py-4">

                                        <span
                                            className={`
                                            inline-flex
                                            rounded-full
                                            px-2.5
                                            py-1
                                            text-xs
                                            font-semibold

                                            ${
                                                service.status === "Active"
                                                    ? "bg-emerald-50 text-emerald-600"
                                                    : "bg-red-50 text-red-600"
                                            }
                                            `}
                                        >

                                            {service.status}

                                        </span>

                                    </td>


                                    <td className="px-5 py-4">

                                        <div className="
                                        flex
                                        justify-end
                                        gap-2
                                        ">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onView(service)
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
                                                hover:border-blue-200
                                                hover:bg-blue-50
                                                hover:text-blue-600
                                                "
                                                title="View"
                                            >

                                                <Eye size={16} />

                                            </button>


                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onEdit(service)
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
                                                hover:border-amber-200
                                                hover:bg-amber-50
                                                hover:text-amber-600
                                                "
                                                title="Edit"
                                            >

                                                <Edit size={16} />

                                            </button>


                                            <button
                                                type="button"
                                                onClick={() =>
                                                    onDelete(service._id)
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
                                                hover:border-red-200
                                                hover:bg-red-50
                                                hover:text-red-600
                                                "
                                                title="Delete"
                                            >

                                                <Trash2 size={16} />

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            )
                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );
}