"use client";

import {
    Search,
    X,
} from "lucide-react";

const NOTICE_TYPES = [
    "General",
    "Announcement",
    "Recruitment",
    "Holiday",
    "Policy",
    "Compliance",
    "Event",
    "Other",
];

export default function NoticeSearch({
    value,
    type,
    status,
    onChange,
    onTypeChange,
    onStatusChange,
}) {

    const hasFilters =
        value ||
        type ||
        status;

    const clearFilters = () => {

        onChange("");
        onTypeChange("");
        onStatusChange("");

    };

    return (

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">

            {/* Search */}

            <div className="flex-1">

                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Search Notices
                </label>

                <div className="relative">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-3.5
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />

                    <input
                        type="text"
                        value={value}
                        onChange={(e) =>
                            onChange(e.target.value)
                        }
                        placeholder="Search by title, slug or description..."
                        className="
                            h-11
                            w-full
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            pl-10
                            pr-4
                            text-sm
                            text-slate-700
                            outline-none
                            placeholder:text-slate-400
                            focus:border-[#0D3B8E]
                            focus:ring-4
                            focus:ring-blue-50
                        "
                    />

                </div>

            </div>


            {/* Type */}

            <div className="w-full lg:w-52">

                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Type
                </label>

                <select
                    value={type}
                    onChange={(e) =>
                        onTypeChange(e.target.value)
                    }
                    className="
                        h-11
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-3
                        text-sm
                        text-slate-700
                        outline-none
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-50
                    "
                >

                    <option value="">
                        All Types
                    </option>

                    {NOTICE_TYPES.map(
                        (item) => (

                            <option
                                key={item}
                                value={item}
                            >
                                {item}
                            </option>

                        )
                    )}

                </select>

            </div>


            {/* Status */}

            <div className="w-full lg:w-44">

                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                </label>

                <select
                    value={status}
                    onChange={(e) =>
                        onStatusChange(e.target.value)
                    }
                    className="
                        h-11
                        w-full
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-3
                        text-sm
                        text-slate-700
                        outline-none
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-50
                    "
                >

                    <option value="">
                        All Status
                    </option>

                    <option value="Active">
                        Active
                    </option>

                    <option value="Inactive">
                        Inactive
                    </option>

                </select>

            </div>


            {/* Clear */}

            {hasFilters && (

                <button
                    type="button"
                    onClick={clearFilters}
                    className="
                        inline-flex
                        h-11
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-4
                        text-sm
                        font-medium
                        text-slate-600
                        hover:bg-slate-50
                    "
                >

                    <X size={16} />

                    Clear

                </button>

            )}

        </div>

    );

}