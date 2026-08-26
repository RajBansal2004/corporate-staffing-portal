"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    ChevronDown,
    Globe,
    Loader2,
} from "lucide-react";

import VisitorsChart
    from "./VisitorsChart";

import {
    getWebsiteVisitors,
} from "../../../services/analytics.service";


// =====================================================
// RANGE OPTIONS
// =====================================================

const RANGE_OPTIONS = [
    {
        label: "This Week",
        value: "week",
    },

    {
        label: "This Month",
        value: "month",
    },

    {
        label: "This Quarter",
        value: "quarter",
    },

    {
        label: "This Year",
        value: "year",
    },
];


export default function WebsiteVisitors() {

    // =====================================================
    // RANGE
    // =====================================================

    const [
        range,
        setRange
    ] = useState(
        "month"
    );


    const [
        rangeOpen,
        setRangeOpen
    ] = useState(false);


    const rangeRef =
        useRef(null);


    // =====================================================
    // DATA
    // =====================================================

    const [
        visitors,
        setVisitors
    ] = useState(0);


    const [
        chartData,
        setChartData
    ] = useState([]);


    const [
        todayVisitors,
        setTodayVisitors
    ] = useState(0);


    const [
        activeVisitors,
        setActiveVisitors
    ] = useState(0);


    const [
        pageViews,
        setPageViews
    ] = useState(0);


    // =====================================================
    // LOADING
    // =====================================================

    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        error,
        setError
    ] = useState("");


    // =====================================================
    // FETCH ANALYTICS
    // =====================================================

    const fetchAnalytics =
        async (
            selectedRange = range,
            showLoader = true
        ) => {

            try {

                if (showLoader) {

                    setLoading(true);

                }


                setError("");


                const response =
                    await getWebsiteVisitors(
                        selectedRange
                    );


                const data =
                    response?.data ||
                    {};


                setVisitors(
                    Number(
                        data.totalVisitors ||
                        0
                    )
                );


                setTodayVisitors(
                    Number(
                        data.todayVisitors ||
                        0
                    )
                );


                setActiveVisitors(
                    Number(
                        data.activeVisitors ||
                        0
                    )
                );


                setPageViews(
                    Number(
                        data.totalPageViews ||
                        0
                    )
                );


                setChartData(
                    Array.isArray(
                        data.chartData
                    )
                        ? data.chartData
                        : []
                );

            } catch (error) {

                console.error(
                    "WEBSITE VISITOR ANALYTICS ERROR:",
                    error
                );


                setError(
                    error?.response?.data?.message ||
                    "Unable to load visitor analytics."
                );


                /*
                 * Real production dashboard:
                 * API fail hone par dummy data
                 * nahi dikhayenge.
                 */

                setVisitors(0);

                setTodayVisitors(0);

                setActiveVisitors(0);

                setPageViews(0);

                setChartData([]);

            } finally {

                setLoading(false);

            }

        };


    // =====================================================
    // INITIAL LOAD
    // =====================================================

    useEffect(() => {

        fetchAnalytics(
            range,
            true
        );

    }, [range]);


    // =====================================================
    // LIVE REFRESH
    // =====================================================

    useEffect(() => {

        const interval =
            setInterval(() => {

                fetchAnalytics(
                    range,
                    false
                );

            }, 60 * 1000);


        return () => {

            clearInterval(
                interval
            );

        };

    }, [range]);


    // =====================================================
    // CLOSE DROPDOWN
    // =====================================================

    useEffect(() => {

        const handleClickOutside =
            (event) => {

                if (
                    rangeRef.current &&
                    !rangeRef.current.contains(
                        event.target
                    )
                ) {

                    setRangeOpen(
                        false
                    );

                }

            };


        document.addEventListener(
            "mousedown",
            handleClickOutside
        );


        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);


    // =====================================================
    // CURRENT RANGE LABEL
    // =====================================================

    const currentRange =
        RANGE_OPTIONS.find(
            (item) =>
                item.value === range
        );


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div
            className="
                h-full
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-6
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(15,61,46,0.14)]
            "
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <div
                className="
                    mb-6
                    flex
                    items-start
                    justify-between
                    gap-3
                "
            >

                <div
                    className="
                        flex
                        min-w-0
                        items-start
                        gap-3
                    "
                >

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-2xl
                            bg-gradient-to-br
                            from-[#EEF4FF]
                            to-[#DCE8FF]
                        "
                    >

                        <Globe
                            size={20}
                            className="text-[#0D3B8E]"
                        />

                    </div>


                    <div
                        className="
                            min-w-0
                        "
                    >

                        <h3
                            className="
                                truncate
                                text-[15px]
                                font-bold
                                leading-snug
                                tracking-tight
                                text-slate-900
                            "
                        >
                            Website Visitors
                        </h3>


                        <p
                            className="
                                mt-0.5
                                truncate
                                text-xs
                                leading-snug
                                text-slate-500
                            "
                        >
                            Visitor analytics overview
                        </p>

                    </div>

                </div>


                {/* =================================================
                    RANGE DROPDOWN
                ================================================= */}

                <div
                    className="
                        relative
                        shrink-0
                    "
                    ref={rangeRef}
                >

                    <button
                        type="button"
                        onClick={() =>
                            setRangeOpen(
                                (value) =>
                                    !value
                            )
                        }
                        className="
                            flex
                            h-8
                            shrink-0
                            items-center
                            gap-1.5
                            whitespace-nowrap
                            rounded-full
                            border
                            border-slate-200
                            bg-slate-50/60
                            px-3
                            text-xs
                            font-medium
                            text-slate-600
                            transition
                            hover:border-[#2563EB]/40
                            hover:bg-[#EEF4FF]
                            hover:text-[#0D3B8E]
                        "
                    >

                        {
                            currentRange?.label ||
                            "This Month"
                        }


                        <ChevronDown
                            size={14}
                            className={`
                                transition-transform
                                ${
                                    rangeOpen
                                        ? "rotate-180"
                                        : ""
                                }
                            `}
                        />

                    </button>


                    {rangeOpen && (

                        <div
                            className="
                                absolute
                                right-0
                                top-full
                                z-10
                                mt-2
                                w-44
                                max-w-[calc(100vw-2rem)]
                                overflow-hidden
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                py-1.5
                                shadow-xl
                            "
                        >

                            {RANGE_OPTIONS.map(
                                (option) => (

                                    <button
                                        key={
                                            option.value
                                        }
                                        type="button"
                                        onClick={() => {

                                            setRange(
                                                option.value
                                            );

                                            setRangeOpen(
                                                false
                                            );

                                        }}
                                        className={`
                                            block
                                            w-full
                                            px-3.5
                                            py-2
                                            text-left
                                            text-xs
                                            font-medium
                                            transition
                                            ${
                                                option.value ===
                                                range
                                                    ? "bg-[#EEF4FF] text-[#0D3B8E]"
                                                    : "text-slate-600 hover:bg-slate-50"
                                            }
                                        `}
                                    >
                                        {
                                            option.label
                                        }
                                    </button>

                                )
                            )}

                        </div>

                    )}

                </div>

            </div>


            {/* =================================================
                TOTAL
            ================================================= */}

            <div
                className="
                    flex
                    flex-wrap
                    items-end
                    gap-3
                "
            >

                <h2
                    className="
                        text-[2rem]
                        font-extrabold
                        leading-none
                        tracking-tight
                        text-slate-900
                    "
                >

                    {loading
                        ? "—"
                        : Number(
                            visitors
                        ).toLocaleString()
                    }

                </h2>


                <span
                    className="
                        mb-1.5
                        inline-flex
                        items-center
                        gap-1.5
                        rounded-full
                        bg-blue-50
                        px-3
                        py-1
                        text-xs
                        font-bold
                        text-[#0D3B8E]
                    "
                >

                    <span
                        className="
                            h-1.5
                            w-1.5
                            rounded-full
                            bg-[#2563EB]
                        "
                    />

                    Total Visitors

                </span>

            </div>


            {/* =================================================
                STATS
            ================================================= */}

            <div
                className="
                    mt-4
                    grid
                    grid-cols-3
                    gap-2
                "
            >

                <div
                    className="
                        rounded-xl
                        bg-slate-50
                        px-3
                        py-2.5
                    "
                >

                    <p
                        className="
                            text-[10px]
                            font-medium
                            uppercase
                            tracking-wide
                            text-slate-400
                        "
                    >
                        Today
                    </p>


                    <p
                        className="
                            mt-0.5
                            text-sm
                            font-bold
                            text-slate-800
                        "
                    >
                        {Number(
                            todayVisitors
                        ).toLocaleString()}
                    </p>

                </div>


                <div
                    className="
                        rounded-xl
                        bg-slate-50
                        px-3
                        py-2.5
                    "
                >

                    <p
                        className="
                            text-[10px]
                            font-medium
                            uppercase
                            tracking-wide
                            text-slate-400
                        "
                    >
                        Active
                    </p>


                    <p
                        className="
                            mt-0.5
                            text-sm
                            font-bold
                            text-[#0D3B8E]
                        "
                    >
                        {Number(
                            activeVisitors
                        ).toLocaleString()}
                    </p>

                </div>


                <div
                    className="
                        rounded-xl
                        bg-slate-50
                        px-3
                        py-2.5
                    "
                >

                    <p
                        className="
                            text-[10px]
                            font-medium
                            uppercase
                            tracking-wide
                            text-slate-400
                        "
                    >
                        Page Views
                    </p>


                    <p
                        className="
                            mt-0.5
                            text-sm
                            font-bold
                            text-slate-800
                        "
                    >
                        {Number(
                            pageViews
                        ).toLocaleString()}
                    </p>

                </div>

            </div>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div
                    className="
                        mt-4
                        rounded-xl
                        border
                        border-red-100
                        bg-red-50
                        px-3
                        py-2
                        text-xs
                        font-medium
                        text-red-600
                    "
                >
                    {error}
                </div>

            )}


            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (

                <div
                    className="
                        mt-6
                        flex
                        h-[200px]
                        items-center
                        justify-center
                        rounded-2xl
                        bg-slate-50/50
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

            ) : (

                <VisitorsChart
                    data={chartData}
                />

            )}

        </div>

    );

}