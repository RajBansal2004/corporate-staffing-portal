"use client";

import { Search, RotateCcw } from "lucide-react";

export default function CandidateSearch({

    value,

    onChange,

    status,

    onStatusChange,

}) {

    function reset() {

        onChange("");

        onStatusChange("");

    }

    return (

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Search */}

            <div className="relative w-full lg:max-w-lg">

                <Search

                    size={18}

                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"

                />

                <input

                    type="text"

                    value={value}

                    onChange={(e)=>onChange(e.target.value)}

                    placeholder="Search Name, Email, Mobile..."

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

            <div className="flex items-center gap-3">

                <select

                    value={status}

                    onChange={(e)=>onStatusChange(e.target.value)}

                    className="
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

                    <option value="New">

                        New

                    </option>

                    <option value="Shortlisted">

                        Shortlisted

                    </option>

                    <option value="Interview">

                        Interview

                    </option>

                    <option value="Selected">

                        Selected

                    </option>

                    <option value="Rejected">

                        Rejected

                    </option>

                </select>

                <button

                    type="button"

                    onClick={reset}

                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        py-3
                        text-sm
                        font-medium
                        text-slate-700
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