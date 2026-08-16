"use client";

import { RotateCcw, Search } from "lucide-react";

export default function AttendanceReportFilters({

    filters = {},

    search,
    setSearch,

    branch,
    setBranch,

    department,
    setDepartment,

    employee,
    setEmployee,

    client,
    setClient,

    site,
    setSite,

    deployment,
    setDeployment,

    status,
    setStatus,

    attendanceMode,
    setAttendanceMode,

    dateFrom,
    setDateFrom,

    dateTo,
    setDateTo,

    onSearch,

    onReset

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 xl:grid-cols-4">

                {/* Search */}

                <input

                    type="text"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    placeholder="Search Attendance..."

                    className="h-11 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-[#2563EB]"

                />

                {/* Employee */}

                <select

                    value={employee}

                    onChange={(e) => setEmployee(e.target.value)}

                    className="h-11 rounded-xl border border-slate-200 px-3"

                >

                    <option value="">All Employees</option>

                    {filters.employees?.map(item => (

                        <option key={item.value} value={item.value}>

                            {item.label}

                        </option>

                    ))}

                </select>


                {/* Status */}

                <select

                    value={status}

                    onChange={(e) => setStatus(e.target.value)}

                    className="h-11 rounded-xl border border-slate-200 px-3"

                >

                    <option value="">All Status</option>

                    {filters.statuses?.map(item => (

                        <option key={item.value} value={item.value}>

                            {item.label}

                        </option>

                    ))}

                </select>

            

                {/* Buttons */}

                <div className="flex gap-2">

                    <button

                        onClick={onSearch}

                        className="
                            flex-1
                            h-11
                            rounded-xl
                            bg-[#0D3B8E]
                            text-white
                            font-medium
                            flex
                            items-center
                            justify-center
                            gap-2
                            hover:bg-[#082F74]
                            transition
                        "

                    >

                        <Search size={18} />

                        Search

                    </button>

                    <button

                        onClick={onReset}

                        className="
                            h-11
                            w-11
                            rounded-xl
                            border
                            border-slate-200
                            flex
                            items-center
                            justify-center
                            hover:bg-slate-100
                            transition
                        "

                    >

                        <RotateCcw size={18} />

                    </button>

                </div>

            </div>

        </div>

    );

}