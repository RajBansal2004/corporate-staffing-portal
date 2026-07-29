"use client";

import { Search, RotateCcw } from "lucide-react";

export default function RequirementSearch({

    value,
    onChange,

    status,
    onStatusChange,

    priority,
    onPriorityChange,

    service,
    onServiceChange,

    category,
    onCategoryChange,

}) {

    const resetFilters = () => {

        onChange("");

        onStatusChange("");

        onPriorityChange("");

        onServiceChange("");

        onCategoryChange?.("");

    };

    return (

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

            {/* Search */}

            <div className="relative w-full xl:w-[320px] xl:flex-shrink-0">

                <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Search Requirement..."
                    className="
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        py-3
                        pl-11
                        pr-4
                        text-sm
                        outline-none
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-2
                        focus:ring-blue-100
                    "
                />

            </div>

            {/* Filters */}

            <div className="flex flex-wrap xl:flex-nowrap items-center gap-3 w-full xl:w-auto">

                {/* Status */}

                <select
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className="
                        w-full
                        sm:w-[170px]
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        py-3
                        text-sm
                        outline-none
                        focus:border-[#0D3B8E]
                    "
                >

                    <option value="">All Status</option>

                    <option value="Open">Open</option>

                    <option value="In Progress">In Progress</option>

                    <option value="On Hold">On Hold</option>

                    <option value="Closed">Closed</option>

                    <option value="Cancelled">Cancelled</option>

                </select>

                {/* Service */}

                <select
                    value={service}
                    onChange={(e) => onServiceChange(e.target.value)}
                    className="
                        w-full
                        sm:w-[190px]
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        py-3
                        text-sm
                        outline-none
                        focus:border-[#0D3B8E]
                    "
                >

                    <option value="">All Services</option>

                    <option value="Recruitment">Recruitment</option>

                    <option value="Contract Staffing">Contract Staffing</option>

                    <option value="Payroll">Payroll</option>

                    <option value="Security">Security</option>

                    <option value="Housekeeping">Housekeeping</option>

                    <option value="Facility Management">Facility Management</option>

                    <option value="HR Outsourcing">HR Outsourcing</option>

                    <option value="Training">Training</option>

                    <option value="Compliance">Compliance</option>

                    <option value="Other">Other</option>

                </select>

                {/* Category */}

                <select
                    value={category}
                    onChange={(e) =>
                        onCategoryChange?.(e.target.value)
                    }
                    className="
                        w-full
                        sm:w-[170px]
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        py-3
                        text-sm
                        outline-none
                        focus:border-[#0D3B8E]
                    "
                >

                    <option value="">All Category</option>

                    <option value="Permanent">Permanent</option>

                    <option value="Contract">Contract</option>

                    <option value="Temporary">Temporary</option>

                    <option value="Outsource">Outsource</option>

                    <option value="Consultant">Consultant</option>

                    <option value="Intern">Intern</option>

                </select>

                {/* Reset */}

                <button
                    type="button"
                    onClick={resetFilters}
                    className="
                        inline-flex
                        w-full
                        sm:w-auto
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-5
                        py-3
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