"use client";

import {

    ArrowDown,

    ArrowUp,

    ArrowUpDown

} from "lucide-react";

import PayrollTableRow from "./PayrollTableRow";

export default function PayrollTable({

    payrolls = [],

    loading,

    sortBy,

    sortOrder,

    onSort,

    onApprove,

    onPay,

    onDelete

}) {

    const columns = [

        {
            key: "employee",
            label: "Employee"
        },

        {
            key: "month",
            label: "Month"
        },

        {
            key: "grossSalary",
            label: "Gross Salary"
        },

        {
            key: "deduction",
            label: "Deduction"
        },

        {
            key: "netSalary",
            label: "Net Salary"
        },

        {
            key: "paymentStatus",
            label: "Status"
        },

        {
            key: "actions",
            label: "Actions"
        }

    ];

    const renderSortIcon = (column) => {

        if (column !== sortBy) {

            return (

                <ArrowUpDown

                    size={15}

                    className="text-slate-400"

                />

            );

        }

        return sortOrder === "asc"

            ? (

                <ArrowUp

                    size={15}

                    className="text-blue-600"

                />

            )

            : (

                <ArrowDown

                    size={15}

                    className="text-blue-600"

                />

            );

    };

    if (loading) {

        return (

            <div
                className="
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    p-12
                    text-center
                "
            >

                Loading payrolls...

            </div>

        );

    }

    return (

        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-sm
            "
        >

            <div className="overflow-x-auto">

                <table
                    className="
                        min-w-full
                        border-collapse
                    "
                >

                    <thead
                        className="
                            sticky
                            top-0
                            z-20
                            bg-slate-50
                        "
                    >

                        <tr>

                            {

                                columns.map((column) => (

                                    <th

                                        key={column.key}

                                        className="
                                            whitespace-nowrap
                                            border-b
                                            border-slate-200
                                            px-6
                                            py-4
                                            text-left
                                            text-xs
                                            font-semibold
                                            uppercase
                                            tracking-wider
                                            text-slate-500
                                        "

                                    >

                                        {

                                            column.key === "actions"

                                                ?

                                                column.label

                                                :

                                                <button

                                                    onClick={() =>

                                                        onSort(

                                                            column.key

                                                        )

                                                    }

                                                    className="
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        transition
                                                        hover:text-blue-600
                                                    "

                                                >

                                                    {

                                                        column.label

                                                    }

                                                    {

                                                        renderSortIcon(

                                                            column.key

                                                        )

                                                    }

                                                </button>

                                        }

                                    </th>

                                ))

                            }

                        </tr>

                    </thead>

                    <tbody>

                        {

                            payrolls.length === 0

                                ?

                                (

                                    <tr>

                                        <td

                                            colSpan={7}

                                            className="
                                                py-16
                                                text-center
                                                text-slate-500
                                            "

                                        >

                                            No Payroll Found

                                        </td>

                                    </tr>

                                )

                                :

                                payrolls.map(

                                    (row) => (

                                        <PayrollTableRow

                                            key={row._id}

                                            payroll={row}

                                            onApprove={onApprove}

                                            onPay={onPay}

                                            onDelete={onDelete}

                                        />

                                    )

                                )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}