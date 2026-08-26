"use client";

import { useEffect, useState } from "react";

import {
    Megaphone,
    ArrowRight,
    Loader2,
    FileSearch,
} from "lucide-react";

import {
    useSearchParams,
    useRouter,
} from "next/navigation";

import { globalSearch } from "../../services/search.service";


export default function EmployeeSearchPage() {

    const router = useRouter();

    const searchParams =
        useSearchParams();

    const query =
        searchParams.get("q") || "";


    // =====================================================
    // STATE
    // =====================================================

    const [loading, setLoading] =
        useState(true);

    const [results, setResults] = useState({

        notices: [],

    });


    // =====================================================
    // SEARCH
    // =====================================================

    useEffect(() => {

        if (!query.trim()) {

            setResults({
                notices: [],
            });

            setLoading(false);

            return;

        }


        loadSearch();

    }, [query]);


    // =====================================================
    // LOAD SEARCH
    // =====================================================

    async function loadSearch() {

        try {

            setLoading(true);


            const response =
                await globalSearch(query);


            console.log(
                "EMPLOYEE GLOBAL SEARCH =>",
                response
            );


            setResults({

                notices:
                    response?.data?.notices || [],

            });


        } catch (error) {

            console.error(
                "EMPLOYEE SEARCH ERROR =>",
                error
            );


            setResults({

                notices: [],

            });

        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // TOTAL
    // =====================================================

    const total =
        results.notices.length;


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="space-y-6">


            {/* =================================================
                HEADER
            ================================================= */}

            <div>

                <h1
                    className="
                        text-2xl
                        font-bold
                        tracking-tight
                        text-slate-900
                    "
                >
                    Search
                </h1>


                <p
                    className="
                        mt-1
                        text-sm
                        text-slate-500
                    "
                >

                    Search results for{" "}

                    <span
                        className="
                            font-semibold
                            text-[#0D3B8E]
                        "
                    >
                        "{query}"
                    </span>

                </p>

            </div>


            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (

                <div
                    className="
                        flex
                        min-h-[350px]
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                    "
                >

                    <Loader2
                        size={24}
                        className="
                            animate-spin
                            text-[#0D3B8E]
                        "
                    />

                </div>


            ) : total === 0 ? (

                <EmptySearch />


            ) : (

                <div className="space-y-5">


                    {/* =================================================
                        HR NOTICES
                    ================================================= */}

                    <SearchSection

                        title="HR Notices"

                        icon={Megaphone}

                        count={total}

                    >

                        {results.notices.map(
                            (notice) => (

                                <SearchItem

                                    key={
                                        notice._id
                                    }

                                    title={
                                        notice.title ||
                                        "HR Notice"
                                    }

                                    description={
                                        notice.shortDescription ||
                                        notice.description ||
                                        "No description available."
                                    }

                                    meta={
                                        notice.status ||
                                        "HR Notice"
                                    }

                                    icon={
                                        Megaphone
                                    }

                                    onClick={() =>
                                        router.push(
                                            `/employee/notices/${notice._id}`
                                        )
                                    }

                                />

                            )
                        )}

                    </SearchSection>


                </div>

            )}

        </div>

    );

}


// =====================================================
// SECTION
// =====================================================

function SearchSection({

    title,

    icon: Icon,

    count,

    children,

}) {

    return (

        <section
            className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                shadow-[0_2px_14px_rgba(15,23,42,0.04)]
            "
        >


            {/* HEADER */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    border-b
                    border-slate-100
                    px-5
                    py-4
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                    "
                >

                    <Icon
                        size={18}
                        className="text-[#0D3B8E]"
                    />


                    <h2
                        className="
                            text-sm
                            font-bold
                            text-slate-800
                        "
                    >
                        {title}
                    </h2>

                </div>


                <span
                    className="
                        rounded-full
                        bg-slate-100
                        px-2.5
                        py-1
                        text-[10px]
                        font-bold
                        text-slate-500
                    "
                >
                    {count}
                </span>

            </div>


            {/* RESULTS */}

            <div>

                {children}

            </div>


        </section>

    );

}


// =====================================================
// ITEM
// =====================================================

function SearchItem({

    title,

    description,

    meta,

    icon: Icon,

    onClick,

}) {

    return (

        <button
            type="button"

            onClick={onClick}

            className="
                group
                flex
                w-full
                items-center
                gap-4
                border-b
                border-slate-100
                px-5
                py-4
                text-left
                transition
                last:border-b-0
                hover:bg-[#EEF4FF]/50
            "
        >


            {/* ICON */}

            <div
                className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-50
                    text-[#0D3B8E]
                "
            >

                <Icon size={18} />

            </div>


            {/* CONTENT */}

            <div
                className="
                    min-w-0
                    flex-1
                "
            >

                <h3
                    className="
                        truncate
                        text-sm
                        font-semibold
                        text-slate-800
                        group-hover:text-[#0D3B8E]
                    "
                >
                    {title}
                </h3>


                <p
                    className="
                        mt-1
                        line-clamp-2
                        text-xs
                        leading-5
                        text-slate-500
                    "
                >
                    {description}
                </p>


                {meta && (

                    <p
                        className="
                            mt-1.5
                            text-[10px]
                            font-medium
                            text-slate-400
                        "
                    >
                        {meta}
                    </p>

                )}

            </div>


            {/* ARROW */}

            <ArrowRight
                size={17}
                className="
                    shrink-0
                    text-slate-300
                    transition
                    group-hover:translate-x-1
                    group-hover:text-[#0D3B8E]
                "
            />


        </button>

    );

}


// =====================================================
// EMPTY SEARCH
// =====================================================

function EmptySearch() {

    return (

        <div
            className="
                flex
                min-h-[350px]
                flex-col
                items-center
                justify-center
                rounded-2xl
                border
                border-slate-200
                bg-white
                px-6
                text-center
            "
        >


            {/* ICON */}

            <div
                className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-slate-100
                    text-slate-400
                "
            >

                <FileSearch size={26} />

            </div>


            {/* TITLE */}

            <h2
                className="
                    mt-4
                    text-base
                    font-bold
                    text-slate-800
                "
            >
                No results found
            </h2>


            {/* DESCRIPTION */}

            <p
                className="
                    mt-1
                    max-w-sm
                    text-sm
                    text-slate-500
                "
            >
                Try searching with another keyword.
            </p>


        </div>

    );

}