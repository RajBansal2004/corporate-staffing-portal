"use client";

import { RotateCcw, Search } from "lucide-react";

export default function TestimonialFilters({
    filters,
    filterOptions,
    onChange,
    onReset,
}) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

                {/* Search */}

                <div className="flex-1">

                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 -translate-x-0.5 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search Client / Company / Designation"
                            value={filters.search}
                            onChange={(e) =>
                                onChange("search", e.target.value)
                            }
                            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />

                    </div>

                </div>

                {/* Status */}

                <div className="w-full lg:w-44">

                    <select
                        value={filters.status}
                        onChange={(e) =>
                            onChange("status", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    >
                        <option value="">All Status</option>

                        {filterOptions.statuses?.map((status) => (
                            <option
                                key={status}
                                value={status}
                            >
                                {status}
                            </option>
                        ))}

                    </select>

                </div>

                {/* Rating */}

                <div className="w-full lg:w-44">

                    <select
                        value={filters.rating}
                        onChange={(e) =>
                            onChange("rating", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    >
                        <option value="">All Ratings</option>

                        {filterOptions.ratings?.map((rating) => (
                            <option
                                key={rating}
                                value={rating}
                            >
                                {rating} Star
                            </option>
                        ))}

                    </select>

                </div>

                {/* Featured */}

                <div className="w-full lg:w-44">

                    <select
                        value={filters.featured}
                        onChange={(e) =>
                            onChange("featured", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    >
                        <option value="">All</option>

                        {filterOptions.featured?.map((item) => (
                            <option
                                key={item.value}
                                value={item.value}
                            >
                                {item.label}
                            </option>
                        ))}

                    </select>

                </div>

                {/* Reset */}

                <div className="w-full lg:w-auto">

                    <button
                        type="button"
                        onClick={onReset}
                        className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-5 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 lg:w-auto"
                    >
                        <RotateCcw size={16} />
                        Reset
                    </button>

                </div>

            </div>

        </div>
    );
}