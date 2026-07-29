"use client";

import {
    Search,
    RotateCcw,
    ChevronDown,
} from "lucide-react";

export default function LeaveReportFilters({
    filters,
    filterOptions,
    onChange,
}) {

    const clearFilters = () => {
        onChange("search", "");
        onChange("employee", "");
        onChange("leaveType", "");
        onChange("status", "");
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

                {/* Search */}

                <div className="">

                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={filters.search}
                            onChange={(e) =>
                                onChange("search", e.target.value)
                            }
                            placeholder="Search Leave No, Employee, Reason..."
                            className="
                                h-12
                                w-full
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                pl-11
                                pr-4
                                text-sm
                                text-slate-700
                                shadow-sm
                                transition-all

                                hover:border-slate-300

                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-blue-100
                                focus:outline-none
                            "
                        />

                    </div>

                </div>

                {/* Leave Type */}

                <div>
                    <div className="relative">

                        <select
                            value={filters.leaveType}
                            onChange={(e) =>
                                onChange("leaveType", e.target.value)
                            }
                            className="
                                h-12
                                w-full
                                appearance-none
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-4
                                pr-10
                                text-sm
                                text-slate-700
                                shadow-sm
                                transition-all

                                hover:border-slate-300

                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-blue-100
                                focus:outline-none
                            "
                        >
                            <option value="">
                                Select Leave Type
                            </option>

                            {filterOptions.leaveTypes?.map((item) => (
                                <option
                                    key={item.value || item}
                                    value={item.value || item}
                                >
                                    {item.label || item}
                                </option>
                            ))}

                        </select>

                        <ChevronDown
                            size={18}
                            className="
                                absolute
                                right-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                                pointer-events-none
                            "
                        />

                    </div>

                </div>

                {/* Status */}

                <div>

                    <div className="relative">

                        <select
                            value={filters.status}
                            onChange={(e) =>
                                onChange("status", e.target.value)
                            }
                            className="
                                h-12
                                w-full
                                appearance-none
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-4
                                pr-10
                                text-sm
                                text-slate-700
                                shadow-sm
                                transition-all

                                hover:border-slate-300

                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-blue-100
                                focus:outline-none
                            "
                        >
                            <option value="">
                                Select Status
                            </option>

                            {filterOptions.statuses?.map((item) => (
                                <option
                                    key={item.value || item}
                                    value={item.value || item}
                                >
                                    {item.label || item}
                                </option>
                            ))}

                        </select>

                        <ChevronDown
                            size={18}
                            className="
                                absolute
                                right-3
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                                pointer-events-none
                            "
                        />

                    </div>

                </div>
                      <div className="flex justify-end">

                <button
                    onClick={clearFilters}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-5
                        py-2.5
                        text-sm
                        font-medium
                        text-slate-700
                        shadow-sm
                        transition-all

                        hover:bg-slate-50
                        hover:border-slate-300
                    "
                >
                    <RotateCcw size={16} />

                    Clear Filters
                </button>

            </div>

            </div>

        </div>
    );
}