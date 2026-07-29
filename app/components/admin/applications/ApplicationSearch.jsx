"use client";

import {
    Search,
    RotateCcw,
} from "lucide-react";

export default function ApplicationSearch({

    value,
    onChange,

    status,
    onStatusChange,

    interviewMode,
    onInterviewModeChange,

}) {

    function resetFilters() {

        onChange("");

        onStatusChange("");

        onInterviewModeChange("");

    }

    return (

        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

            {/* Search */}

            <div className="relative w-full xl:w-[350px] xl:flex-shrink-0">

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

                    placeholder="Search Candidate, Job..."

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

                    onChange={(e) =>
                        onStatusChange(e.target.value)
                    }

                    className="
                        w-full
                        sm:w-[220px]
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

                    <option value="">

                        All Status

                    </option>

                    <option value="Applied">

                        Applied

                    </option>

                    <option value="Under Review">

                        Under Review

                    </option>

                    <option value="Shortlisted">

                        Shortlisted

                    </option>

                    <option value="Interview Scheduled">

                        Interview Scheduled

                    </option>

                    <option value="Interview Completed">

                        Interview Completed

                    </option>

                    <option value="Selected">

                        Selected

                    </option>

                    <option value="Offered">

                        Offered

                    </option>

                    <option value="Joined">

                        Joined

                    </option>

                    <option value="Rejected">

                        Rejected

                    </option>

                </select>

                {/* Interview Mode */}

                <select

                    value={interviewMode}

                    onChange={(e) =>
                        onInterviewModeChange(
                            e.target.value
                        )
                    }

                    className="
                        w-full
                        sm:w-[180px]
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

                    <option value="">

                        Interview Mode

                    </option>

                    <option value="Online">

                        Online

                    </option>

                    <option value="Offline">

                        Offline

                    </option>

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