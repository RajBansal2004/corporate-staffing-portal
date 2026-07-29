"use client";

import { Search, RotateCcw } from "lucide-react";

export default function OfferSearch({

    search,
    onSearch,

    status,
    onStatus,

    client,
    onClient,

    onClear,

}) {

    return (

        <div className="grid gap-4 lg:grid-cols-12">

            {/* Search */}

            <div className="relative lg:col-span-5">

                <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input

                    value={search}

                    onChange={(e)=>

                        onSearch(e.target.value)

                    }

                    placeholder="Search Offer No, Candidate, Designation..."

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

            {/* Status */}

            <div className="lg:col-span-2">

                <select

                    value={status}

                    onChange={(e)=>

                        onStatus(e.target.value)

                    }

                    className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    px-4
                    outline-none
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "
                >

                    <option value="">

                        All Status

                    </option>

                    <option value="Draft">

                        Draft

                    </option>

                    <option value="Sent">

                        Sent

                    </option>

                    <option value="Accepted">

                        Accepted

                    </option>

                    <option value="Rejected">

                        Rejected

                    </option>

                    <option value="Expired">

                        Expired

                    </option>

                    <option value="Joined">

                        Joined

                    </option>

                </select>

            </div>

            {/* Client */}

            <div className="lg:col-span-3">

                <input

                    value={client}

                    onChange={(e)=>

                        onClient(e.target.value)

                    }

                    placeholder="Client Name"

                    className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    px-4
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-100
                    "
                />

            </div>

            {/* Clear */}

            <div className="lg:col-span-2">

                <button

                    onClick={onClear}

                    className="
                    flex
                    h-12
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-slate-300
                    font-medium
                    hover:bg-slate-100
                    "

                >

                    <RotateCcw size={17} />

                    Clear

                </button>

            </div>

        </div>

    );

}