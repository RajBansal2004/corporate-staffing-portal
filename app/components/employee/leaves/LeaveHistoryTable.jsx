"use client";

import { useMemo, useState } from "react";

import {
    CalendarDays,
    Download,
    Eye,
    Search,
    Filter,
    FileText,
} from "lucide-react";

const statusStyle = {
    Pending: "bg-amber-100 text-amber-700 border border-amber-200",
    Approved: "bg-green-100 text-green-700 border border-green-200",
    Rejected: "bg-red-100 text-red-700 border border-red-200",
    Cancelled: "bg-slate-100 text-slate-700 border border-slate-200",
};

const typeStyle = {
    "Casual Leave": "bg-blue-100 text-blue-700",
    "Sick Leave": "bg-red-100 text-red-700",
    "Earned Leave": "bg-green-100 text-green-700",
    "Comp Off": "bg-purple-100 text-purple-700",
    "Emergency Leave": "bg-orange-100 text-orange-700",
    "Leave Without Pay": "bg-slate-100 text-slate-700",
    "Maternity Leave": "bg-pink-100 text-pink-700",
    "Paternity Leave": "bg-indigo-100 text-indigo-700",
};

export default function LeaveHistoryTable({

    leaves = [],

    loading = false,

    onView,

}) {

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [leaveType, setLeaveType] = useState("");

    const filteredLeaves = useMemo(() => {

        return leaves.filter((item) => {

            const searchMatch =
                item.leaveNo.toLowerCase().includes(search.toLowerCase()) ||
                item.reason.toLowerCase().includes(search.toLowerCase());

            const statusMatch = !status || item.status === status;

            const typeMatch = !leaveType || item.leaveType === leaveType;

            return searchMatch && statusMatch && typeMatch;

        });

    }, [search, status, leaveType, leaves]);

    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 p-6">

                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h2 className="text-2xl font-bold">

                            Leave History

                        </h2>

                        <p className="mt-1 text-slate-500">

                            Search and review your previous leave requests.

                        </p>

                    </div>

                    <div className="flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-blue-700">

                        <CalendarDays size={18} />

                        {filteredLeaves.length} Records

                    </div>

                </div>

            </div>

            {/* Filters */}

            <div className="grid gap-4 border-b border-slate-200 bg-slate-50 p-6 md:grid-cols-4">

                <div className="relative">

                    <Search
                        size={18}
                        className="absolute left-4 top-4 text-slate-400"
                    />

                    <input
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-600"
                    />

                </div>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="rounded-xl border border-slate-200 p-3"
                >

                    <option value="">

                        All Status

                    </option>

                    <option>

                        Pending

                    </option>

                    <option>

                        Approved

                    </option>

                    <option>

                        Rejected

                    </option>

                    <option>

                        Cancelled

                    </option>

                </select>

                <select
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                    className="rounded-xl border border-slate-200 p-3"
                >

                    <option value="">

                        All Leave Types

                    </option>

                    {

                        Object.keys(typeStyle).map((item) => (

                            <option
                                key={item}
                                value={item}
                            >

                                {item}

                            </option>

                        ))

                    }

                </select>

                <button
                    onClick={() => {

                        setSearch("");

                        setStatus("");

                        setLeaveType("");

                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-medium text-white hover:bg-slate-800"
                >

                    <Filter size={18} />

                    Reset

                </button>

            </div>

            {/* Loading */}

            {loading && (

                <div className="space-y-4 p-6">

                    {

                        [...Array(6)].map((_, i) => (

                            <div
                                key={i}
                                className="h-20 animate-pulse rounded-2xl bg-slate-100"
                            />

                        ))

                    }

                </div>

            )}

            {/* Empty */}

            {!loading && filteredLeaves.length === 0 && (

                <div className="flex flex-col items-center justify-center py-20">

                    <FileText
                        className="text-slate-300"
                        size={60}
                    />

                    <h3 className="mt-5 text-xl font-semibold">

                        No Leave Found

                    </h3>

                    <p className="mt-2 text-slate-500">

                        No records match your current filters.

                    </p>

                </div>

            )}

            {/* Desktop */}

            {!loading && filteredLeaves.length > 0 && (

                <div className="hidden overflow-x-auto lg:block">

                    <table className="w-full">

                        <thead className="bg-slate-50">

                            <tr>

                                <th className="px-6 py-4 text-left">

                                    Leave No

                                </th>

                                <th className="px-6 py-4 text-left">

                                    Leave Type

                                </th>

                                <th className="px-6 py-4 text-left">

                                    Duration

                                </th>

                                <th className="px-6 py-4 text-center">

                                    Days

                                </th>

                                <th className="px-6 py-4 text-center">

                                    Status

                                </th>

                                <th className="px-6 py-4 text-center">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredLeaves.map((leave) => (

                                    <tr
                                        key={leave._id}
                                        className="border-t transition hover:bg-slate-50"
                                    >

                                        <td className="px-6 py-5 font-semibold">

                                            {leave.leaveNo}

                                        </td>

                                        <td className="px-6 py-5">

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-medium ${typeStyle[leave.leaveType]}`}
                                            >

                                                {leave.leaveType}

                                            </span>

                                        </td>

                                        <td className="px-6 py-5">

                                            {new Date(
                                                leave.fromDate
                                            ).toLocaleDateString()}

                                            <br />

                                            <span className="text-sm text-slate-400">

                                                to

                                            </span>

                                            <br />

                                            {new Date(
                                                leave.toDate
                                            ).toLocaleDateString()}

                                        </td>

                                        <td className="text-center font-semibold">

                                            {leave.totalDays}

                                        </td>

                                        <td className="text-center">

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-semibold ${statusStyle[leave.status]}`}
                                            >

                                                {leave.status}

                                            </span>

                                        </td>

                                        <td>

                                            <div className="flex justify-center gap-3">

                                                <button
                                                    onClick={() => onView?.(leave)}
                                                    className="rounded-lg bg-slate-100 p-2 transition hover:bg-blue-100"
                                                >

                                                    <Eye size={18} />

                                                </button>

                                                {

                                                    leave.attachment?.url && (

                                                        <a
                                                            href={leave.attachment.url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="rounded-lg bg-slate-100 p-2 transition hover:bg-green-100"
                                                        >

                                                            <Download size={18} />

                                                        </a>

                                                    )

                                                }

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            )}

            {/* Mobile */}

            {!loading && filteredLeaves.length > 0 && (

                <div className="grid gap-5 p-5 lg:hidden">

                    {

                        filteredLeaves.map((leave) => (

                            <div
                                key={leave._id}
                                className="rounded-2xl border border-slate-200 p-5 shadow-sm"
                            >

                                <div className="flex items-center justify-between">

                                    <h3 className="font-bold">

                                        {leave.leaveNo}

                                    </h3>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[leave.status]}`}
                                    >

                                        {leave.status}

                                    </span>

                                </div>

                                <div className="mt-4">

                                    <span
                                        className={`rounded-full px-3 py-1 text-sm ${typeStyle[leave.leaveType]}`}
                                    >

                                        {leave.leaveType}

                                    </span>

                                </div>

                                <div className="mt-4 text-sm text-slate-500">

                                    {new Date(leave.fromDate).toLocaleDateString()}

                                    {" - "}

                                    {new Date(leave.toDate).toLocaleDateString()}

                                </div>

                                <div className="mt-4 flex items-center justify-between">

                                    <span>

                                        {leave.totalDays} Days

                                    </span>

                                    <button
                                        onClick={() => onView?.(leave)}
                                        className="rounded-lg bg-blue-100 px-4 py-2 text-blue-700"
                                    >

                                        View

                                    </button>

                                </div>

                            </div>

                        ))

                    }

                </div>

            )}

        </div>

    );

}