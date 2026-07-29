"use client";

import {
    Search,
    RotateCcw,
} from "lucide-react";

export default function JobSearch({

    value,
    onChange,

    department,
    onDepartmentChange,

    status,
    onStatusChange,

    employmentType,
    onEmploymentTypeChange,

}) {

    function resetFilters() {

        onChange("");

        onDepartmentChange("");

        onStatusChange("");

        onEmploymentTypeChange("");

    }

    return (

        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">

            {/* Search */}

            <div className="relative w-full xl:max-w-sm">

                <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input

                    type="text"

                    value={value}

                    onChange={(e) =>

                        onChange(e.target.value)

                    }

                    placeholder="Search Job Title..."

                    className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    pl-11
                    pr-4
                    text-sm
                    transition
                    outline-none
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "

                />

            </div>

            {/* Filters */}

            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:w-auto">

                {/* Department */}

                <select

                    value={department}

                    onChange={(e) =>

                        onDepartmentChange(e.target.value)

                    }

                    className="
                    h-12
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    px-4
                    text-sm
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "

                >

                    <option value="">

                        All Departments

                    </option>

                    <option value="IT">

                        IT

                    </option>

                    <option value="HR">

                        HR

                    </option>

                    <option value="Finance">

                        Finance

                    </option>

                    <option value="Marketing">

                        Marketing

                    </option>

                    <option value="Sales">

                        Sales

                    </option>

                    <option value="Operations">

                        Operations

                    </option>

                    <option value="Administration">

                        Administration

                    </option>

                    <option value="Customer Support">

                        Customer Support

                    </option>

                    <option value="Security">

                        Security

                    </option>

                    <option value="Facility Management">

                        Facility Management

                    </option>

                </select>

                {/* Status */}

                <select

                    value={status}

                    onChange={(e) =>

                        onStatusChange(e.target.value)

                    }

                    className="
                    h-12
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    px-4
                    text-sm
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "

                >

                    <option value="">

                        All Status

                    </option>

                    <option value="Open">

                        Open

                    </option>

                    <option value="Closed">

                        Closed

                    </option>

                    <option value="Draft">

                        Draft

                    </option>

                </select>

                {/* Reset */}

                <button

                    type="button"

                    onClick={resetFilters}

                    className="
                    inline-flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    px-5
                    text-sm
                    font-medium
                    text-slate-700
                    transition
                    hover:bg-slate-100
                    "

                >

                    <RotateCcw size={16} />

                    Reset

                </button>

            </div>

        </div>

    );

}