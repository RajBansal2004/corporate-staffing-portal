"use client";

import {
    Search,
    RotateCcw,
} from "lucide-react";

export default function LeadFilters({

    filters,

    setFilters,

}) {

    const handleChange = (e) => {

        setFilters((prev) => ({

            ...prev,

            page: 1,

            [e.target.name]: e.target.value,

        }));

    };

    const resetFilters = () => {

        setFilters({

            search: "",

            status: "",

            priority: "",

            service: "",

            startDate: "",

            endDate: "",

            page: 1,

            limit: 10,

        });

    };

    return (

        <div
            className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-5
            shadow-sm
        "
        >

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-7">

                {/* Search */}

                <div className="xl:col-span-2 relative">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />

                    <input

                        type="text"

                        name="search"

                        value={filters.search}

                        onChange={handleChange}

                        placeholder="Search lead..."

                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            py-3
                            pl-11
                            pr-4
                            focus:border-blue-600
                            outline-none
                        "

                    />

                </div>

                {/* Status */}

                <select
                    name="status"
                    value={filters.status}
                    onChange={handleChange}
                    className="rounded-xl border border-slate-300 px-4 py-3"
                >
                    <option value="">Status</option>
                    <option value="New">New</option>
                    <option value="Assigned">Assigned</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal">Proposal</option>
                    <option value="Won">Won</option>
                    <option value="Lost">Lost</option>
                </select>

                {/* Priority */}

                <select
                    name="priority"
                    value={filters.priority}
                    onChange={handleChange}
                    className="rounded-xl border border-slate-300 px-4 py-3"
                >
                    <option value="">Priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                </select>

                {/* Service */}

                <input

                    type="text"

                    name="service"

                    value={filters.service}

                    onChange={handleChange}

                    placeholder="Service"

                    className="rounded-xl border border-slate-300 px-4 py-3"

                />

                {/* From */}

                <input

                    type="date"

                    name="startDate"

                    value={filters.startDate}

                    onChange={handleChange}

                    className="rounded-xl border border-slate-300 px-4 py-3"

                />

                {/* To */}

                <input

                    type="date"

                    name="endDate"

                    value={filters.endDate}

                    onChange={handleChange}

                    className="rounded-xl border border-slate-300 px-4 py-3"

                />

            </div>

            <div className="mt-5 flex justify-end">

                <button

                    onClick={resetFilters}

                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-300
                        px-5
                        py-3
                        hover:bg-slate-100
                    "

                >

                    <RotateCcw size={16} />

                    Reset Filters

                </button>

            </div>

        </div>

    );

}