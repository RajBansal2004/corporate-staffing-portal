"use client";

import {
    Search,
    Download,
    RotateCcw,
    Filter,
    ChevronDown,
} from "lucide-react";

export default function LeaveToolbar({
    filters,
    onChange,
    onReset,
    onExport,
    departments = [],
    leaveTypes = [],
}) {

    function handleChange(key, value) {
        onChange?.({
            ...filters,
            [key]: value,
        });
    }

    const inputClass = `
h-12
w-full
rounded-2xl
border
border-slate-200
bg-white
px-4
text-sm
text-slate-700
shadow-sm
outline-none
transition-all
duration-300
appearance-none
hover:border-[#0D3B8E]
focus:border-[#0D3B8E]
focus:ring-2
focus:ring-blue-100
`;

    return (

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="p-6">

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">

                    {/* Search */}

                    <div className="relative">

                        <Search
                            size={18}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={filters.search}
                            placeholder="Search employee, leave ID..."
                            onChange={(e) =>
                                handleChange("search", e.target.value)
                            }
                            className={`${inputClass} pl-11`}
                        />

                    </div>

                    {/* Status */}

                    <div className="relative">

                        <select
                            value={filters.status}
                            onChange={(e) =>
                                handleChange("status", e.target.value)
                            }
                            className={`${inputClass} appearance-none pr-10`}
                        >

                            <option value="">
                                All Status
                            </option>

                            <option value="Pending">
                                Pending
                            </option>

                            <option value="Approved">
                                Approved
                            </option>

                            <option value="Rejected">
                                Rejected
                            </option>

                            <option value="Cancelled">
                                Cancelled
                            </option>

                        </select>

                        <ChevronDown
                            size={18}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                    </div>

                    {/* Department */}

                    <div className="relative">

                        <select
                            value={filters.department}
                            onChange={(e) =>
                                handleChange("department", e.target.value)
                            }
                            className={`${inputClass} appearance-none pr-10`}
                        >

                            <option value="">
                                All Departments
                            </option>

                            {departments.map((item) => (

                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>

                            ))}

                        </select>

                        <ChevronDown
                            size={18}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                    </div>

                    {/* Leave Type */}

                    <div className="relative">

                        <select
                            value={filters.leaveType}
                            onChange={(e) =>
                                handleChange("leaveType", e.target.value)
                            }
                            className={`${inputClass} appearance-none pr-10`}
                        >

                            <option value="">
                                All Leave Types
                            </option>

                            {leaveTypes.map((item) => (

                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>

                            ))}

                        </select>

                        <ChevronDown
                            size={18}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
                        />

                    </div>

                    {/* Export Button */}

                    <button
                        onClick={onExport}
                        className="
                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-2xl
                    bg-[#0D3B8E]
                    px-5
                    text-sm
                    font-semibold
                    text-white
                    shadow-md
                    transition-all
                    duration-300
                    hover:bg-[#0A3178]
                    hover:shadow-lg
                    active:scale-[0.98]
                "
                    >

                        <Download size={18} />

                        Export

                    </button>

                </div>

            </div>

        </div>

    );

}