"use client";

import { Search, RotateCcw } from "lucide-react";

export default function PayrollFilters({

    filters,

    onChange,

    onSearch,

    onReset,

}) {

    const years = [];

    const currentYear = new Date().getFullYear();

    for (let i = currentYear; i >= 2020; i--) {

        years.push(i);

    }

    const months = [

        "January",

        "February",

        "March",

        "April",

        "May",

        "June",

        "July",

        "August",

        "September",

        "October",

        "November",

        "December"

    ];

    return (

        <div
            className="
                mb-8
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
            "
        >

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

                {/* Employee */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-600">

                        Employee

                    </label>

                    <input

                        type="text"

                        placeholder="Search Employee"

                        value={filters.employee}

                        onChange={(e) =>

                            onChange(

                                "employee",

                                e.target.value

                            )

                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "

                    />

                </div>

                {/* Month */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-600">

                        Month

                    </label>

                    <select

                        value={filters.month}

                        onChange={(e)=>

                            onChange(

                                "month",

                                e.target.value

                            )

                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "

                    >

                        <option value="">

                            All Months

                        </option>

                        {

                            months.map(

                                (month,index)=>(

                                    <option

                                        key={month}

                                        value={index+1}

                                    >

                                        {month}

                                    </option>

                                )

                            )

                        }

                    </select>

                </div>

                {/* Year */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-600">

                        Year

                    </label>

                    <select

                        value={filters.year}

                        onChange={(e)=>

                            onChange(

                                "year",

                                e.target.value

                            )

                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "

                    >

                        <option value="">

                            All Years

                        </option>

                        {

                            years.map(

                                year=>(

                                    <option

                                        key={year}

                                        value={year}

                                    >

                                        {year}

                                    </option>

                                )

                            )

                        }

                    </select>

                </div>

                {/* Payment Status */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-600">

                        Status

                    </label>

                    <select

                        value={filters.paymentStatus}

                        onChange={(e)=>

                            onChange(

                                "paymentStatus",

                                e.target.value

                            )

                        }

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "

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

                </div>

            </div>

        </div>

    );

}