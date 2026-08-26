"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import PageBanner from "@/app/components/PageBanner";

import {
    getIndustries,
    getIndustryDashboard,
} from "@/app/services/industry.service";


export default function IndustriesPage() {

    // =====================================================
    // INDUSTRIES
    // =====================================================

    const [industries, setIndustries] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // STATISTICS
    // =====================================================

    const [stats, setStats] = useState({

        activeClients: 0,

        employeesDeployed: 0,

        locations: 0,

        totalIndustries: 0,

    });

    const [statsLoading, setStatsLoading] =
        useState(true);


    // =====================================================
    // FETCH DATA
    // =====================================================

    useEffect(() => {

        fetchIndustries();

        fetchIndustryStats();

    }, []);


    // =====================================================
    // FETCH INDUSTRIES
    // =====================================================

    const fetchIndustries = async () => {

        try {

            setLoading(true);

            setError("");


            const response =
                await getIndustries(

                    1,

                    100,

                    {
                        status: "Active",
                    }

                );


            const data =
                Array.isArray(response?.data)
                    ? response.data
                    : [];


            setIndustries(data);


        } catch (error) {

            console.error(
                "PUBLIC INDUSTRIES ERROR:",
                error
            );


            setIndustries([]);


            setError(

                error?.response?.data?.message ||

                "Unable to load industries."

            );


        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // FETCH INDUSTRY STATISTICS
    // =====================================================

    const fetchIndustryStats = async () => {

        try {

            setStatsLoading(true);


            const response =
                await getIndustryDashboard();


            const data =
                response?.data || {};


            setStats({

                activeClients:
                    Number(
                        data.activeClients || 0
                    ),

                employeesDeployed:
                    Number(
                        data.employeesDeployed || 0
                    ),

                locations:
                    Number(
                        data.locations || 0
                    ),

                totalIndustries:
                    Number(
                        data.totalIndustries ??
                        data.industries ??
                        0
                    ),

            });


        } catch (error) {

            console.error(
                "INDUSTRY STATISTICS ERROR:",
                error
            );


            setStats({

                activeClients: 0,

                employeesDeployed: 0,

                locations: 0,

                totalIndustries:
                    industries.length,

            });


        } finally {

            setStatsLoading(false);

        }

    };


    // =====================================================
    // IMAGE URL
    // =====================================================

    const getImageUrl = (industry) => {

        return (

            industry?.image?.url ||

            industry?.imageUrl ||

            industry?.image ||

            industry?.thumbnail ||

            "/about-image.jpg"

        );

    };


    // =====================================================
    // NUMBER FORMAT
    // =====================================================

    const formatNumber = (value) => {

        return Number(
            value || 0
        ).toLocaleString("en-IN");

    };


    // =====================================================
    // LOADING SKELETON
    // =====================================================

    const industrySkeletons =
        Array.from({
            length: 10,
        });


    return (

        <div className="min-h-screen bg-[#f5f8fc]">

            {/* =================================================
                PAGE BANNER
            ================================================= */}

            <PageBanner

                title="Industries"

                image="/about-image.jpg"

                description="
                    Delivering specialized manpower, staffing,
                    payroll and facility management solutions
                    across diverse industries with a commitment
                    to quality, compliance and operational excellence.
                "

                breadcrumbs={[

                    {
                        label: "Home",
                        href: "/",
                    },

                    {
                        label: "Industries",
                    },

                ]}

            />


            <div className="mx-auto max-w-9xl">

                <div className="overflow-hidden">


                    {/* =================================================
                        INDUSTRIES GRID
                    ================================================= */}

                    <div className="bg-white p-4 lg:p-12">

                        {loading ? (

                            <div
                                className="
                                    grid
                                    grid-cols-2
                                    gap-5
                                    md:grid-cols-3
                                    lg:grid-cols-5
                                "
                            >

                                {industrySkeletons.map(
                                    (_, index) => (

                                        <div
                                            key={index}
                                            className="
                                                overflow-hidden
                                                rounded-md
                                                border
                                                border-[#E2E8F0]
                                                bg-white
                                            "
                                        >

                                            <div
                                                className="
                                                    h-[110px]
                                                    animate-pulse
                                                    bg-slate-200
                                                "
                                            />

                                            <div
                                                className="
                                                    h-[42px]
                                                    animate-pulse
                                                    border-t
                                                    border-[#E2E8F0]
                                                    bg-slate-100
                                                "
                                            />

                                        </div>

                                    )
                                )}

                            </div>

                        ) : industries.length > 0 ? (

                            <div
                                className="
                                    grid
                                    grid-cols-2
                                    gap-5
                                    md:grid-cols-3
                                    lg:grid-cols-5
                                "
                            >

                                {industries.map(
                                    (item) => {

                                        const imageUrl =
                                            getImageUrl(
                                                item
                                            );


                                        return (

                                            <div
                                                key={
                                                    item._id
                                                }
                                                className="
                                                    overflow-hidden
                                                    rounded-md
                                                    border
                                                    border-[#E2E8F0]
                                                    bg-white
                                                    transition-all
                                                    duration-300
                                                    hover:-translate-y-1
                                                    hover:shadow-xl
                                                "
                                            >

                                                {/* IMAGE */}

                                                <div
                                                    className="
                                                        relative
                                                        h-[110px]
                                                        overflow-hidden
                                                    "
                                                >

                                                    <Image
                                                        src={
                                                            imageUrl
                                                        }
                                                        alt={
                                                            item?.name ||
                                                            "Industry"
                                                        }
                                                        fill
                                                        unoptimized
                                                        className="
                                                            object-cover
                                                            transition-transform
                                                            duration-500
                                                            hover:scale-110
                                                        "
                                                    />

                                                </div>


                                                {/* TITLE */}

                                                <div
                                                    className="
                                                        border-t
                                                        border-[#E2E8F0]
                                                        bg-[#F8FAFC]
                                                        py-3
                                                        text-center
                                                    "
                                                >

                                                    <p
                                                        className="
                                                            text-[12px]
                                                            font-medium
                                                            text-[#374151]
                                                        "
                                                    >

                                                        {
                                                            item?.name ||
                                                            "Industry"
                                                        }

                                                    </p>

                                                </div>

                                            </div>

                                        );

                                    }
                                )}

                            </div>

                        ) : (

                            <div
                                className="
                                    py-16
                                    text-center
                                "
                            >

                                <h3
                                    className="
                                        text-xl
                                        font-semibold
                                        text-slate-700
                                    "
                                >

                                    No Industries Found

                                </h3>


                                <p
                                    className="
                                        mt-2
                                        text-sm
                                        text-slate-500
                                    "
                                >

                                    {error ||
                                        "No active industries are currently available."
                                    }

                                </p>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        DYNAMIC STATISTICS
                    ================================================= */}

                    <div
                        className="
                            bg-[#0D3B8E]
                            px-6
                            py-5
                            text-white
                        "
                    >

                        <div
                            className="
                                grid
                                grid-cols-2
                                md:grid-cols-4
                            "
                        >


                            {/* =================================================
                                ACTIVE CLIENTS
                            ================================================= */}

                            <div
                                className="
                                    border-r
                                    border-white/20
                                    text-center
                                "
                            >

                                <h3
                                    className="
                                        text-[26px]
                                        font-bold
                                    "
                                >

                                    {statsLoading
                                        ? "..."
                                        : `${formatNumber(
                                            stats.activeClients
                                        )}+`
                                    }

                                </h3>


                                <p
                                    className="
                                        text-[12px]
                                    "
                                >

                                    Active Clients

                                </p>

                            </div>


                            {/* =================================================
                                INDUSTRIES
                            ================================================= */}

                            <div
                                className="
                                    border-r
                                    border-white/20
                                    text-center
                                "
                            >

                                <h3
                                    className="
                                        text-[26px]
                                        font-bold
                                    "
                                >

                                    {statsLoading
                                        ? "..."
                                        : `${formatNumber(
                                            stats.totalIndustries
                                        )}+`
                                    }

                                </h3>


                                <p
                                    className="
                                        text-[12px]
                                    "
                                >

                                    Industries

                                </p>

                            </div>


                            {/* =================================================
                                EMPLOYEES DEPLOYED
                            ================================================= */}

                            <div
                                className="
                                    border-r
                                    border-white/20
                                    text-center
                                "
                            >

                                <h3
                                    className="
                                        text-[26px]
                                        font-bold
                                    "
                                >

                                    {statsLoading
                                        ? "..."
                                        : `${formatNumber(
                                            stats.employeesDeployed
                                        )}+`
                                    }

                                </h3>


                                <p
                                    className="
                                        text-[12px]
                                    "
                                >

                                    Employees Deployed

                                </p>

                            </div>


                            {/* =================================================
                                LOCATIONS
                            ================================================= */}

                            <div
                                className="
                                    text-center
                                "
                            >

                                <h3
                                    className="
                                        text-[26px]
                                        font-bold
                                    "
                                >

                                    {statsLoading
                                        ? "..."
                                        : `${formatNumber(
                                            stats.locations
                                        )}+`
                                    }

                                </h3>


                                <p
                                    className="
                                        text-[12px]
                                    "
                                >

                                    Locations

                                </p>

                            </div>


                        </div>

                    </div>


                    {/* =================================================
                        BOTTOM CONTENT
                    ================================================= */}

                    <div
                        className="
                            px-6
                            py-8
                            lg:px-12
                        "
                    >

                        <h2
                            className="
                                text-[20px]
                                font-semibold
                                text-[#111827]
                            "
                        >

                            Our Industry Expertise

                        </h2>


                        <p
                            className="
                                mt-3
                                max-w-[700px]
                                text-[14px]
                                leading-7
                                text-[#6B7280]
                            "
                        >

                            We understand the unique challenges
                            of each industry and deliver customized
                            workforce solutions that improve
                            efficiency and growth.

                        </p>


                        <button
                            type="button"
                            className="
                                mt-6
                                rounded-md
                                bg-[#0D3B8E]
                                px-5
                                py-2.5
                                text-[14px]
                                font-medium
                                text-white
                                transition-all
                                hover:bg-[#0A2F75]
                            "
                        >

                            Get In Touch

                        </button>

                    </div>


                </div>

            </div>

        </div>

    );

}