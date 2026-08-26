"use client";

import { useMemo } from "react";

import {
    ArrowUp,
    ArrowDown,
} from "lucide-react";

import LeaveTableRow from "./LeaveTableRow";
import LeaveSkeleton from "./LeaveSkeleton";
import LeaveEmptyState from "./LeaveEmptyState";
import Pagination from "../../../components/admin/Pagination/Pagination";
import LeaveStatusBadge from "./LeaveStatusBadge";

export default function LeaveTable({

    data = [],

    loading = false,

    pagination = {},

    selectedRows = [],

    sortBy = "createdAt",

    sortOrder = "desc",

    onSort,

    onSelect,

    onSelectAll,

    onView,

    onApprove,

    onReject,

    onPageChange,

}) {

    const {

        page = 1,

        totalPages = 1,

        total = 0,

        limit = 10,

    } = pagination;

    const allSelected = useMemo(() => {

        if (!data.length) return false;

        return data.every((row) =>
            selectedRows.includes(row._id)
        );

    }, [data, selectedRows]);

    function handleSelectAll() {

        if (allSelected) {

            onSelectAll([]);

            return;

        }

        onSelectAll(

            data.map((item) => item._id)

        );

    }

    function renderSortIcon(column) {

        if (sortBy !== column) {

            return (

                <ArrowUp
                    size={14}
                    className="text-slate-300"
                />

            );

        }

        if (sortOrder === "asc") {

            return (

                <ArrowUp
                    size={14}
                    className="text-[#0D3B8E]"
                />

            );

        }

        return (

            <ArrowDown
                size={14}
                className="text-[#0D3B8E]"
            />

        );

    }

    if (loading) {
        return <LeaveSkeleton />;
    }

    if (!loading && !data.length) {
        return (
            <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
                <LeaveEmptyState />
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
            <div className="hidden xl:block overflow-x-auto">
                <table className="min-w-full border-collapse">
                    <thead className="border-b border-slate-200/80 bg-slate-50/80">

                        <tr>
                            {/* Select */}

                            <th className="w-14 px-6 py-4">

                                <input
                                    type="checkbox"
                                    checked={allSelected}
                                    onChange={handleSelectAll}
                                    className="
                                        h-4
                                        w-4
                                        rounded
                                        border-slate-300
                                        text-[#0D3B8E]
                                        focus:ring-[#0D3B8E]
                                    "
                                />

                            </th>

                            {/* Employee */}

                            <th
                                onClick={() => onSort?.("employee")}
                                className="
                                    cursor-pointer
                                    px-6
                                    py-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >

                                <div className="flex items-center gap-2">

                                    Employee

                                    {renderSortIcon("employee")}

                                </div>

                            </th>

                            {/* Leave Type */}

                            <th
                                onClick={() => onSort?.("leaveType")}
                                className="
                                    cursor-pointer
                                    px-6
                                    py-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >

                                <div className="flex items-center gap-2">

                                    Leave Type

                                    {renderSortIcon("leaveType")}

                                </div>

                            </th>

                            {/* Duration */}

                            <th
                                onClick={() => onSort?.("fromDate")}
                                className="
                                    cursor-pointer
                                    px-6
                                    py-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >

                                <div className="flex items-center gap-2">

                                    Duration

                                    {renderSortIcon("fromDate")}

                                </div>

                            </th>

                            {/* Days */}

                            <th
                                onClick={() => onSort?.("totalDays")}
                                className="
                                    cursor-pointer
                                    px-6
                                    py-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >

                                <div className="flex items-center gap-2">

                                    Days

                                    {renderSortIcon("totalDays")}

                                </div>

                            </th>

                            {/* Status */}

                            <th
                                onClick={() => onSort?.("status")}
                                className="
                                    cursor-pointer
                                    px-6
                                    py-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >

                                <div className="flex items-center gap-2">

                                    Status

                                    {renderSortIcon("status")}

                                </div>

                            </th>

                            {/* Actions */}

                            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">

                                Actions

                            </th>

                        </tr>

                    </thead>

                    <tbody className="divide-y divide-slate-200 bg-white"> 
                        {

                            data.map((leave) => (

                                <LeaveTableRow

                                    key={leave._id}

                                    leave={leave}

                                    selected={selectedRows.includes(
                                        leave._id
                                    )}

                                    onSelect={onSelect}

                                    onView={onView}

                                    onApprove={onApprove}

                                    onReject={onReject}

                                />

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {/* Mobile Cards */}

            <div className="space-y-4 p-4 xl:hidden">

                {

                    data.map((leave) => (

                        <div
                            key={leave._id}
                            className="
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                p-5
                                shadow-sm
                            "
                        >

                            <div className="mb-4 flex items-start justify-between">

                                <div>

                                    <h3 className="font-semibold text-slate-800">

                                        {

                                            leave.employee?.user?.name

                                        }

                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">

                                        {leave.leaveNo}

                                    </p>

                                </div>

                                <input
                                    type="checkbox"
                                    checked={selectedRows.includes(
                                        leave._id
                                    )}
                                    onChange={() =>
                                        onSelect?.(leave._id)
                                    }
                                    className="
                                        h-4
                                        w-4
                                        rounded
                                        border-slate-300
                                        text-[#0D3B8E]
                                    "
                                />

                            </div>

                            <div className="grid grid-cols-2 gap-4 text-sm">

                                <div>

                                    <p className="text-slate-400">

                                        Leave Type

                                    </p>

                                    <p className="mt-1 font-medium">

                                        {leave.leaveType}

                                    </p>

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        Days

                                    </p>

                                    <p className="mt-1 font-medium">

                                        {leave.totalDays}

                                    </p>

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        From

                                    </p>

                                    <p className="mt-1 font-medium">

                                        {new Date(
                                            leave.fromDate
                                        ).toLocaleDateString()}

                                    </p>

                                </div>

                                <div>

                                    <p className="text-slate-400">

                                        To

                                    </p>

                                    <p className="mt-1 font-medium">

                                        {new Date(
                                            leave.toDate
                                        ).toLocaleDateString()}

                                    </p>

                                </div>

                            </div>

                            <div className="mt-5 flex items-center justify-between">

                                <div>

                                    <LeaveStatusBadge
                                        status={leave.status}
                                    />

                                </div>

                                <div className="flex gap-2">

                                    <button
                                        onClick={() =>
                                            onView?.(leave)
                                        }
                                        className="
                                            rounded-lg
                                            border
                                            border-[#E5EAF3]
                                            p-2
                                            hover:bg-[#EEF4FF]
                                        "
                                    >

                                        View

                                    </button>

                                    {

                                        leave.status === "Pending" && (

                                            <button
                                                onClick={() =>
                                                    onApprove?.(leave)
                                                }
                                                className="
                                                    rounded-lg
                                                    bg-green-600
                                                    px-3
                                                    py-2
                                                    text-white
                                                "
                                            >

                                                Approve

                                            </button>

                                        )

                                    }

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>
            {/* Pagination */}

            <div className="border-t border-slate-200 bg-white">

                <Pagination

                    currentPage={page}

                    totalPages={totalPages}

                    totalRecords={total}

                    perPage={limit}

                    label="Leave Requests"

                    onPageChange={onPageChange}

                />

            </div>

        </div>

    );

}