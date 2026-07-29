"use client";

import {

    Search,

    Filter,

    RotateCcw,

} from "lucide-react";

export default function JoiningSearch({

    search,

    onSearch,

    status,

    onStatus,

    onClear,

}) {

    return (

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Search */}

            <div className="relative w-full lg:max-w-md">

                <Search

                    size={18}

                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"

                />

                <input

                    value={search}

                    onChange={(e) =>

                        onSearch(e.target.value)

                    }

                    placeholder="Search candidate or client..."

                    className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    pl-11
                    pr-4
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "

                />

            </div>

            {/* Filters */}

            <div className="flex flex-wrap items-center gap-3">

                <div className="relative">

                    <Filter

                        size={16}

                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"

                    />

                    <select

                        value={status}

                        onChange={(e) =>

                            onStatus(e.target.value)

                        }

                        className="
                        h-12
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        pl-10
                        pr-8
                        outline-none
                        focus:border-[#0D3B8E]
                        "

                    >

                        <option value="">

                            All Status

                        </option>

                        <option value="Pending">

                            Pending

                        </option>

                        <option value="Documents Pending">

                            Documents Pending

                        </option>

                        <option value="KYC Pending">

                            KYC Pending

                        </option>

                        <option value="Approved">

                            Approved

                        </option>

                        <option value="Joined">

                            Joined

                        </option>

                        <option value="Cancelled">

                            Cancelled

                        </option>

                    </select>

                </div>

                <button

                    onClick={onClear}

                    className="
                    inline-flex
                    h-12
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    px-5
                    font-medium
                    hover:bg-slate-100
                    "

                >

                    <RotateCcw size={16} />

                    Clear

                </button>

            </div>

        </div>

    );

}