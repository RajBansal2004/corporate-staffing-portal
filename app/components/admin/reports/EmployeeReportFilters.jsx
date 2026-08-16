"use client";

import {
    Search,
    RotateCcw,
} from "lucide-react";

export default function EmployeeReportFilters({

    filters = {},

    search,
    setSearch,

    branch,
    setBranch,

    department,
    setDepartment,

    designation,
    setDesignation,

    status,
    setStatus,

    onSearch,

    onReset,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 lg:grid-cols-6">

                {/* Search */}

                <input

                    type="text"

                    placeholder="Search Employee..."

                    value={search}

                    onChange={(e) =>
                        setSearch(e.target.value)
                    }

                    className="
                        h-11
                        rounded-xl
                        border
                        border-slate-200
                        px-4
                        text-sm
                        outline-none
                        transition
                        focus:border-[#2563EB]
                    "

                />

                {/* Branch */}

                <select

                    value={branch}

                    onChange={(e) =>
                        setBranch(e.target.value)
                    }

                    className="
                        h-11
                        rounded-xl
                        border
                        border-slate-200
                        px-3
                        text-sm
                        outline-none
                        focus:border-[#2563EB]
                    "

                >

                    <option value="">
                        All Branches
                    </option>

                    {filters.branches?.map((item) => (

                        <option

                            key={item.value}

                            value={item.value}

                        >

                            {item.label}

                        </option>

                    ))}

                </select>

                {/* Department */}

                <select

                    value={department}

                    onChange={(e) =>
                        setDepartment(e.target.value)
                    }

                    className="
                        h-11
                        rounded-xl
                        border
                        border-slate-200
                        px-3
                        text-sm
                        outline-none
                        focus:border-[#2563EB]
                    "

                >

                    <option value="">
                        All Departments
                    </option>

                    {filters.departments?.map((item) => (

                        <option

                            key={item.value}

                            value={item.value}

                        >

                            {item.label}

                        </option>

                    ))}

                </select>

                {/* Designation */}

                <select

                    value={designation}

                    onChange={(e) =>
                        setDesignation(e.target.value)
                    }

                    className="
                        h-11
                        rounded-xl
                        border
                        border-slate-200
                        px-3
                        text-sm
                        outline-none
                        focus:border-[#2563EB]
                    "

                >

                    <option value="">
                        All Designations
                    </option>

                    {filters.designations?.map((item) => (

                        <option

                            key={item.value}

                            value={item.value}

                        >

                            {item.label}

                        </option>

                    ))}

                </select>

                {/* Status */}

                <select

                    value={status}

                    onChange={(e) =>
                        setStatus(e.target.value)
                    }

                    className="
                        h-11
                        rounded-xl
                        border
                        border-slate-200
                        px-3
                        text-sm
                        outline-none
                        focus:border-[#2563EB]
                    "

                >

                    <option value="">
                        All Status
                    </option>

                    {filters.statuses?.map((item) => (

                        <option

                            key={item.value}

                            value={item.value}

                        >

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

                        <Search size={17} />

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