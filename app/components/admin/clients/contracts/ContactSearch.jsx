"use client";

import { Search, X } from "lucide-react";

export default function ContactSearch({

    value,

    onChange,

}) {

    return (

        <div className="relative w-full lg:w-96">

            <Search

                size={18}

                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"

            />

            <input

                value={value}

                onChange={(e) =>

                    onChange(e.target.value)

                }

                placeholder="Search by name, phone, email..."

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

            {

                value && (

                    <button

                        type="button"

                        onClick={() =>

                            onChange("")

                        }

                        className="
                        absolute

                        right-3

                        top-1/2

                        -translate-y-1/2

                        text-slate-400

                        hover:text-red-500
                        "

                    >

                        <X size={16} />

                    </button>

                )

            }

        </div>

    );

}