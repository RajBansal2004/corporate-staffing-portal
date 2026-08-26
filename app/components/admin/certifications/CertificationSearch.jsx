"use client";

import { Search, RotateCcw } from "lucide-react";

const TYPES = [
    "PF Registration",
    "ESIC Registration",
    "Labour License",
    "ISO Certification",
    "MSME",
    "GST",
    "Other",
];

export default function CertificationSearch({
    value = "",
    status = "",
    type = "",
    onChange,
    onStatusChange,
    onTypeChange,
    onReset,
}) {
    return (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_220px_220px_auto]">

            {/* Search */}

            <div className="relative">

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
                    placeholder="Search certification, number or authority..."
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
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-2
                        focus:ring-[#0D3B8E]/10
                    "
                />

            </div>


            {/* Type */}

            <select
                value={type}
                onChange={(e) =>
                    onTypeChange(e.target.value)
                }
                className="
                    h-11
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-3
                    text-sm
                    text-slate-600
                    outline-none
                    focus:border-[#0D3B8E]
                "
            >

                <option value="">
                    All Types
                </option>

                {TYPES.map((item) => (
                    <option
                        key={item}
                        value={item}
                    >
                        {item}
                    </option>
                ))}

            </select>


            {/* Status */}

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
                    px-3
                    text-sm
                    text-slate-600
                    outline-none
                    focus:border-[#0D3B8E]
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


            {/* Reset */}

            <button
                type="button"
                onClick={onReset}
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