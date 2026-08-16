"use client";

import { RotateCcw, Search } from "lucide-react";

export default function PayrollReportFilters({
    filters,
    filterOptions,
    onChange,
    onReset,
}) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end">


                <div className="w-full lg:flex-[6]">

                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            placeholder="Search Payroll No / Employee"
                            value={filters.search}
                            onChange={(e) => onChange("search", e.target.value)}
                            className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm shadow-sm transition-all duration-200 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                        />

                    </div>

                </div>

                {/* Month */}

                <div className="w-full lg:w-48">

                    <select
                        value={filters.month}
                        onChange={(e) => onChange("month", e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm shadow-sm transition-all duration-200 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                    >
                        <option value="">All Months</option>

                        {filterOptions.months?.map((month) => (
                            <option
                                key={month.value}
                                value={month.value}
                            >
                                {month.label}
                            </option>
                        ))}

                    </select>

                </div>

                {/* Payment Status */}

                <div className="w-full lg:w-32">

                    <select
                        value={filters.paymentStatus}
                        onChange={(e) => onChange("paymentStatus", e.target.value)}
                        className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm shadow-sm transition-all duration-200 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/10"
                    >
                        <option value="">All Status</option>

                        {filterOptions.paymentStatuses?.map((status) => (
                            <option
                                key={status}
                                value={status}
                            >
                                {status}
                            </option>
                        ))}

                    </select>

                </div>

                <div className="w-full lg:w-auto">

                    <button
                        type="button"
                        onClick={onReset}
                        className="flex h-11 w-full xl:w-auto items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-6 text-sm font-medium text-slate-700 shadow-sm transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                        <RotateCcw size={16} />
                        Reset
                    </button>

                </div>

            </div>

        </div>
    );
}