"use client";

import { Search, X } from "lucide-react";

export default function ServiceSearch({
    value,
    status,
    onChange,
    onStatusChange,
}) {

    return (

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

            <div className="relative w-full lg:max-w-md">

                <Search
                    size={18}
                    className="
                    absolute
                    left-3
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
                    placeholder="Search services..."
                    className="
                    h-11
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    pl-10
                    pr-10
                    text-sm
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-2
                    focus:ring-[#0D3B8E]/10
                    "
                />

                {value && (

                    <button
                        type="button"
                        onClick={() => onChange("")}
                        className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-slate-400
                        hover:text-slate-700
                        "
                    >

                        <X size={16} />

                    </button>

                )}

            </div>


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
                px-4
                text-sm
                text-slate-700
                outline-none
                focus:border-[#0D3B8E]
                focus:ring-2
                focus:ring-[#0D3B8E]/10
                lg:w-44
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

    );
}