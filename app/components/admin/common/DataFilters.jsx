"use client";

import {
    Search,
    ChevronDown,
    Loader2,
} from "lucide-react";


export default function DataFilters({

    filters = [],

    searchPlaceholder = "Search...",

    searchValue = "",

    onSearch = () => {},

}) {

    return (

        <div
            className="
                rounded-2xl
                border
                border-[#E7EDF6]
                bg-white
                p-5
                shadow-sm
            "
        >

            <div
                className="
                    grid
                    grid-cols-1
                    gap-4
                    md:grid-cols-2
                    xl:grid-cols-4
                "
            >

                {/* =================================================
                    DYNAMIC FILTERS
                ================================================= */}

                {filters.map(
                    (
                        filter,
                        index
                    ) => {

                        const options =
                            Array.isArray(
                                filter.options
                            )
                                ? filter.options
                                : [];


                        const isLoading =
                            Boolean(
                                filter.loading
                            );


                        return (

                            <div
                                key={
                                    filter.key ||
                                    filter.name ||
                                    index
                                }
                                className="
                                    relative
                                "
                            >

                                <select

                                    value={
                                        filter.value ??
                                        ""
                                    }

                                    onChange={(
                                        event
                                    ) => {

                                        if (
                                            typeof filter.onChange ===
                                            "function"
                                        ) {

                                            filter.onChange(
                                                event
                                                    .target
                                                    .value
                                            );

                                        }

                                    }}

                                    disabled={
                                        isLoading ||
                                        filter.disabled
                                    }

                                    className="
                                        h-12
                                        w-full
                                        appearance-none
                                        rounded-xl
                                        border
                                        border-[#E4E7EC]
                                        bg-white
                                        px-4
                                        pr-11
                                        text-sm
                                        text-slate-700
                                        outline-none
                                        transition-all
                                        hover:border-[#0D3B8E]
                                        focus:border-[#0D3B8E]
                                        focus:ring-4
                                        focus:ring-[#0D3B8E]/10
                                        disabled:cursor-not-allowed
                                        disabled:bg-slate-50
                                        disabled:text-slate-400
                                    "
                                >

                                    <option value="">
                                        {isLoading
                                            ? `Loading ${
                                                filter.loadingLabel ||
                                                filter.placeholder ||
                                                "options"
                                            }...`
                                            : filter.placeholder
                                        }
                                    </option>


                                    {options.map(
                                        (
                                            option,
                                            optionIndex
                                        ) => {

                                            /*
                                             * Supports both:
                                             *
                                             * {
                                             *   label: "Technical",
                                             *   value: "123"
                                             * }
                                             *
                                             * and:
                                             *
                                             * "Technical"
                                             */

                                            const optionValue =
                                                typeof option ===
                                                "object"

                                                    ? option.value ??
                                                      option._id ??
                                                      ""

                                                    : option;


                                            const optionLabel =
                                                typeof option ===
                                                "object"

                                                    ? option.label ??
                                                      option.name ??
                                                      option.departmentName ??
                                                      option.branchName ??
                                                      option.location ??
                                                      optionValue

                                                    : option;


                                            return (

                                                <option
                                                    key={
                                                        optionValue ||
                                                        optionIndex
                                                    }
                                                    value={
                                                        optionValue
                                                    }
                                                >
                                                    {
                                                        optionLabel
                                                    }
                                                </option>

                                            );

                                        }
                                    )}

                                </select>


                                {isLoading ? (

                                    <Loader2
                                        size={17}
                                        className="
                                            absolute
                                            right-4
                                            top-1/2
                                            -translate-y-1/2
                                            animate-spin
                                            text-slate-400
                                        "
                                    />

                                ) : (

                                    <ChevronDown
                                        size={18}
                                        className="
                                            pointer-events-none
                                            absolute
                                            right-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-slate-400
                                        "
                                    />

                                )}

                            </div>

                        );

                    }
                )}


                {/* =================================================
                    SEARCH
                ================================================= */}

                <div
                    className="
                        relative
                    "
                >

                    <Search
                        size={18}
                        className="
                            pointer-events-none
                            absolute
                            left-4
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />


                    <input

                        type="text"

                        value={
                            searchValue
                        }

                        onChange={(
                            event
                        ) => {

                            onSearch(
                                event.target.value
                            );

                        }}

                        placeholder={
                            searchPlaceholder
                        }

                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-[#E4E7EC]
                            bg-white
                            pl-11
                            pr-4
                            text-sm
                            text-slate-700
                            outline-none
                            transition-all
                            placeholder:text-slate-400
                            hover:border-[#0D3B8E]
                            focus:border-[#0D3B8E]
                            focus:ring-4
                            focus:ring-[#0D3B8E]/10
                        "

                    />

                </div>

            </div>

        </div>

    );

}