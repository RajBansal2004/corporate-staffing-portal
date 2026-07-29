"use client";

import { CalendarRange } from "lucide-react";
import LeaveReportRow from "./LeaveReportRow";
import Pagination from "../../../components/admin/common/Pagination";

export default function LeaveReportTable({

    loading,

    leaves,

    pagination,

    onPageChange,

}) {

    const columns = [

        {
            key: "leaveNo",
            label: "Leave No",
            width: "170px"
        },

        {
            key: "employee",
            label: "Employee",
            width: "320px",
            sticky: true
        },

        {
            key: "client",
            label: "Client",
            width: "250px"
        },

        {
            key: "site",
            label: "Site",
            width: "250px"
        },

        {
            key: "leaveType",
            label: "Leave Type",
            width: "180px"
        },

        {
            key: "paid",
            label: "Paid",
            width: "120px"
        },

        {
            key: "fromDate",
            label: "From Date",
            width: "150px"
        },

        {
            key: "toDate",
            label: "To Date",
            width: "150px"
        },

        {
            key: "days",
            label: "Days",
            width: "120px"
        },

        {
            key: "approvedBy",
            label: "Approved By",
            width: "220px"
        },

        {
            key: "status",
            label: "Status",
            width: "150px"
        }

    ];

    if (loading) {

        return (

            <div className="rounded-xl border border-slate-200 bg-white p-20">

                <div className="flex items-center justify-center">

                    <div
                        className="
                            h-10
                            w-10
                            animate-spin
                            rounded-full
                            border-4
                            border-blue-600
                            border-t-transparent
                        "
                    />

                </div>

            </div>

        );

    }

    return (

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 p-5">

                <div className="flex items-center justify-between">

                    <div>

                        <h2 className="text-lg font-semibold text-slate-800">

                            Leave Records

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Total Records : {pagination?.total || 0}

                        </p>

                    </div>

                </div>

            </div>

            <div className="max-h-[650px] overflow-auto">

                <table className="min-w-[2100px] border-collapse">

                    <thead className="sticky top-0 z-20 bg-slate-100">

                        <tr>

                            {

                                columns.map((column) => (

                                    <th

                                        key={column.key}

                                        style={{

                                            minWidth: column.width

                                        }}

                                        className={`
                                            border-b
                                            border-slate-200
                                            px-5
                                            py-4
                                            text-left
                                            text-sm
                                            font-semibold
                                            text-slate-700

                                            ${column.sticky
                                                ? "sticky left-0 z-30 bg-slate-100"
                                                : ""
                                            }
                                        `}

                                    >

                                        {column.label}

                                    </th>

                                ))

                            }

                        </tr>

                    </thead>

                    <tbody>

                        {

                            leaves.map((leave) => (

                                <LeaveReportRow

                                    key={leave._id}

                                    leave={leave}

                                />

                            ))

                        }
                        {

                            !leaves.length && (

                                <tr>

                                    <td

                                        colSpan={columns.length}

                                        className="py-20"

                                    >

                                        <div className="flex flex-col items-center justify-center">

                                            <CalendarRange

                                                size={52}

                                                className="text-slate-300"

                                            />

                                            <h3 className="mt-4 text-lg font-semibold text-slate-700">

                                                No Leave Records Found

                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500">

                                                Try changing the filters.

                                            </p>

                                        </div>

                                    </td>

                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

            <Pagination

                currentPage={pagination.page}

                totalPages={pagination.totalPages}

                totalRecords={pagination.total}

                perPage={pagination.limit}

                onPageChange={onPageChange}

                label="Leave Records"

            />

        </div>

    );

}