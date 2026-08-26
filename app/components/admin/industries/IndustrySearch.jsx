"use client";

import { Search, RotateCcw } from "lucide-react";

export default function IndustrySearch({
    value,
    status,
    onChange,
    onStatusChange,
}) {
    const reset = () => {
        onChange("");
        onStatusChange("");
    };

    return (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={value}
                    onChange={(e) =>
                        onChange(e.target.value)
                    }
                    placeholder="Search industries..."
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
                        outline-none
                        transition
                        placeholder:text-slate-400
                        focus:border-[#0D3B8E]
                        focus:ring-2
                        focus:ring-[#0D3B8E]/10
                    "
                />
            </div>

            <select
                value={status}
                onChange={(e) =>
                    onStatusChange(e.target.value)
                }
                className="
                    h-11
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    text-sm
                    text-slate-600
                    outline-none
                    focus:border-[#0D3B8E]
                "
            >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>

            <button
                type="button"
                onClick={reset}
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
                    transition
                    hover:bg-slate-50
                "
            >
                <RotateCcw size={16} />
                Reset
            </button>
        </div>
    );
}