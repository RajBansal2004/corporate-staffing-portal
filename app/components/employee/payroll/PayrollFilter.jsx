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

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

                {/* Month */}

                <select

                    value={month}

                    onChange={(e) => onMonthChange(e.target.value)}

                    className="h-11 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"

                >

                    {

                        months.map((item) => (

                            <option

                                key={item.value}

                                value={item.value}

                            >

                                {item.label}

                            </option>

                        ))

                    }

                </select>

                {/* Year */}

                <select

                    value={year}

                    onChange={(e) => onYearChange(e.target.value)}

                    className="h-11 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"

                >

                    <option value="">

                        All Years

                    </option>

                    {

                        years.map((item) => (

                            <option

                                key={item}

                                value={item}

                            >

                                {item}

                            </option>

                        ))

                    }

                </select>

                {/* Status */}

                <select

                    value={status}

                    onChange={(e) => onStatusChange(e.target.value)}

                    className="h-11 rounded-xl border border-gray-300 px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"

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

                    className="h-11 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 flex items-center justify-center gap-2 transition"

                >

                    <RotateCcw size={18} />

                    Reset

                </button>

            </div>

        </div>

    );

}