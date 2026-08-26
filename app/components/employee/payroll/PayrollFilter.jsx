"use client";

import { RotateCcw } from "lucide-react";

export default function PayrollFilter({
    month,
    year,
    status,
    onMonthChange,
    onYearChange,
    onStatusChange,
}) {
    const months = [
        { value: "", label: "All Months" },
        { value: 1, label: "January" },
        { value: 2, label: "February" },
        { value: 3, label: "March" },
        { value: 4, label: "April" },
        { value: 5, label: "May" },
        { value: 6, label: "June" },
        { value: 7, label: "July" },
        { value: 8, label: "August" },
        { value: 9, label: "September" },
        { value: 10, label: "October" },
        { value: 11, label: "November" },
        { value: 12, label: "December" },
    ];

    const currentYear = new Date().getFullYear();
    const years = [];

    for (let i = currentYear; i >= currentYear - 10; i--) {
        years.push(i);
    }

    const resetFilters = () => {
        onMonthChange("");
        onYearChange("");
        onStatusChange("");
    };

    return (
        <div className="bg-white rounded-2xl sm:rounded-[20px] border border-slate-200/80 shadow-xs p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 items-center">
                {/* Month */}
                <select
                    value={month}
                    onChange={(e) => onMonthChange(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-[#0D3B8E] focus:bg-white focus:ring-2 focus:ring-[#0D3B8E]/20"
                >
                    {months.map((item) => (
                        <option
                            key={item.value}
                            value={item.value}
                        >
                            {item.label}
                        </option>
                    ))}
                </select>

                {/* Year */}
                <select
                    value={year}
                    onChange={(e) => onYearChange(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-[#0D3B8E] focus:bg-white focus:ring-2 focus:ring-[#0D3B8E]/20"
                >
                    <option value="">
                        All Years
                    </option>
                    {years.map((item) => (
                        <option
                            key={item}
                            value={item}
                        >
                            {item}
                        </option>
                    ))}
                </select>

                {/* Status */}
                <select
                    value={status}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-[#0D3B8E] focus:bg-white focus:ring-2 focus:ring-[#0D3B8E]/20"
                >
                    <option value="">
                        All Status
                    </option>
                    <option value="Draft">
                        Draft
                    </option>
                    <option value="Approved">
                        Approved
                    </option>
                    <option value="Paid">
                        Paid
                    </option>
                </select>

                {/* Reset */}
                <button
                    onClick={resetFilters}
                    className="h-11 w-full rounded-xl border border-rose-200 bg-rose-50/40 text-rose-600 hover:bg-rose-50 active:scale-[0.98] text-sm font-bold flex items-center justify-center gap-2 transition shadow-2xs"
                >
                    <RotateCcw size={16} />
                    Reset
                </button>
            </div>
        </div>
    );
}