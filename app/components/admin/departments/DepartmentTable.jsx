"use client";

import DepartmentRow from "./DepartmentRow";

export default function DepartmentTable({
    departments = [],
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
                border-slate-200/80
                bg-white
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            "
        >

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    {/* =====================================================
                        HEADER
                    ===================================================== */}

                    <thead
                        className="
                            border-b
                            border-slate-200
                            bg-slate-50/80
                        "
                    >

                        <tr>

                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Department
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Type
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Contact
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Location
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Opening Date
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-left
                                    text-xs
                                    font-bold
                                    uppercase
                                    tracking-wide
                                    text-slate-500
                                "
                            >
                                Status
                            </th>


                            <th
                                className="
                                    whitespace-nowrap
                                    px-6
                                    py-4
                                    text-center
                                    text-xs
                                    font-bold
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

                    <tbody
                        className="
                            divide-y
                            divide-slate-100
                        "
                    >

                        {departments.length > 0 ? (

                            departments.map(
                                (department) => (

                                    <DepartmentRow
                                        key={
                                            department._id
                                        }
                                        department={
                                            department
                                        }
                                        onView={
                                            onView
                                        }
                                        onEdit={
                                            onEdit
                                        }
                                        onDelete={
                                            onDelete
                                        }
                                    />

                                )
                            )

                        ) : (

                            <tr>

                                <td
                                    colSpan={7}
                                    className="
                                        px-6
                                        py-14
                                        text-center
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            flex-col
                                            items-center
                                            justify-center
                                        "
                                    >

                                        <div
                                            className="
                                                flex
                                                h-12
                                                w-12
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-slate-100
                                                text-slate-400
                                            "
                                        >

                                            <svg
                                                width="22"
                                                height="22"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >

                                                <path d="M3 7h18" />

                                                <path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />

                                                <path d="M8 11h8" />

                                                <path d="M8 15h5" />

                                            </svg>

                                        </div>


                                        <p
                                            className="
                                                mt-4
                                                text-sm
                                                font-semibold
                                                text-slate-700
                                            "
                                        >
                                            No departments found
                                        </p>


                                        <p
                                            className="
                                                mt-1
                                                text-xs
                                                text-slate-400
                                            "
                                        >
                                            Try changing your search or filter.
                                        </p>

                                    </div>

                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}