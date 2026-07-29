"use client";

import { Search, X } from "lucide-react";

export default function InterviewSearch({

    search,
    onSearch,

    status,
    onStatus,

    type,
    onType,

    onClear,

}) {

    return (

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}

            <div className="relative w-full lg:w-96">

                <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input

                    value={search}

                    onChange={(e)=>onSearch(e.target.value)}

                    placeholder="Search candidate, client..."

                    className="
                    h-12
                    w-full

                    rounded-xl

                    border
                    border-slate-200

                    bg-white

                    pl-11
                    pr-10

                    outline-none

                    transition

                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "

                />

                {search && (

                    <button

                        type="button"

                        onClick={()=>onSearch("")}

                        className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        hover:text-red-500
                        "

                    >

                        <X size={16}/>

                    </button>

                )}

            </div>

            {/* Right */}

            <div className="flex flex-wrap gap-3">

                {/* Status */}

                <select

                    value={status}

                    onChange={(e)=>onStatus(e.target.value)}

                    className="
                    h-12
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    outline-none
                    focus:border-[#0D3B8E]
                    "

                >

                    <option value="">

                        All Status

                    </option>

                    <option value="Scheduled">

                        Scheduled

                    </option>

                    <option value="Completed">

                        Completed

                    </option>

                    <option value="Selected">

                        Selected

                    </option>

                    <option value="Rejected">

                        Rejected

                    </option>

                    <option value="Cancelled">

                        Cancelled

                    </option>

                    <option value="Rescheduled">

                        Rescheduled

                    </option>

                </select>

                {/* Type */}

                <select

                    value={type}

                    onChange={(e)=>onType(e.target.value)}

                    className="
                    h-12
                    rounded-xl
                    border
                    border-slate-200
                    px-4
                    outline-none
                    focus:border-[#0D3B8E]
                    "

                >

                    <option value="">

                        All Types

                    </option>

                    <option value="HR">

                        HR

                    </option>

                    <option value="Technical">

                        Technical

                    </option>

                    <option value="Manager">

                        Manager

                    </option>

                    <option value="Final">

                        Final

                    </option>

                </select>

                <button

                    onClick={onClear}

                    className="
                    rounded-xl
                    border
                    border-slate-300
                    px-5
                    hover:bg-slate-100
                    "

                >

                    Clear

                </button>

            </div>

        </div>

    );

}