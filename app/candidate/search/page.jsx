"use client";

import { useEffect, useState } from "react";
import {
    useSearchParams,
    useRouter,
} from "next/navigation";

import {
    Megaphone,
    ArrowRight,
    Loader2,
    FileSearch,
} from "lucide-react";

import { globalSearch } from "../../services/search.service";


export default function CandidateSearchPage() {

    const router =
        useRouter();

    const searchParams =
        useSearchParams();

    const query =
        searchParams.get("q") || "";


    const [loading, setLoading] =
        useState(true);

    const [notices, setNotices] =
        useState([]);


    useEffect(() => {

        if (!query.trim()) {

            setLoading(false);

            return;
        }


        loadSearch();

    }, [query]);


    const loadSearch = async () => {

        try {

            setLoading(true);


            const response =
                await globalSearch(
                    query
                );


            setNotices(
                Array.isArray(
                    response?.data?.notices
                )
                    ? response.data.notices
                    : []
            );

        } catch (error) {

            console.error(
                "CANDIDATE SEARCH ERROR:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="space-y-6">

            {/* HEADER */}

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


            {/* LOADING */}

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

            ) : notices.length === 0 ? (

                <EmptySearch />

            ) : (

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

                    {/* SECTION HEADER */}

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

                            <Megaphone
                                size={18}
                                className="
                                    text-[#0D3B8E]
                                "
                            />

                            <h2
                                className="
                                    text-sm
                                    font-bold
                                    text-slate-800
                                "
                            >
                                HR Notices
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
                            {notices.length}
                        </span>

                    </div>


                    {/* RESULTS */}

                    {notices.map(
                        (notice) => (

                            <button
                                key={
                                    notice._id
                                }
                                type="button"
                                onClick={() =>
                                    router.push(
                                        `/candidate/notices/${notice._id}`
                                    )
                                }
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

                                    <Megaphone
                                        size={18}
                                    />

                                </div>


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
                                        {
                                            notice.title
                                        }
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
                                        {
                                            notice.shortDescription ||
                                            notice.description
                                        }
                                    </p>


                                    <p
                                        className="
                                            mt-1.5
                                            text-[10px]
                                            font-medium
                                            text-slate-400
                                        "
                                    >
                                        HR Notice
                                    </p>

                                </div>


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

                        )
                    )}

                </section>

            )}

        </div>
    );
}


// =====================================================
// EMPTY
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

                <FileSearch
                    size={26}
                />

            </div>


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