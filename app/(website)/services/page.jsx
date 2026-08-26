"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import PageBanner from "@/app/components/PageBanner";

import {
    Briefcase,
    Users,
    FileText,
    Shield,
    Building2,
    ClipboardList,
    UserCheck,
    Home,
    Truck,
    Factory,
    Globe,
    ArrowRight,
} from "lucide-react";

import { getServices } from "@/app/services/service.service";


// =====================================================
// ICON MAPPING
// =====================================================

const SERVICE_ICONS = {
    "Recruitment Services": Briefcase,
    "Contract Staffing": Users,
    "Payroll Management": FileText,
    "Security Services": Shield,
    "Facility Management": Building2,
    "Housekeeping Services": ClipboardList,
    "Property Management": Home,
    "Parking Management": Truck,
    "Front Office Management": UserCheck,
    "Cafeteria Management": Factory,
    "Training & Skill Development": Globe,
    "Workforce Management": Users,
};


// =====================================================
// DEFAULT ICON
// =====================================================

const DefaultIcon = Briefcase;


// =====================================================
// PAGE
// =====================================================

export default function ServicesPage() {

    const [services, setServices] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =================================================
    // FETCH SERVICES
    // =================================================

    useEffect(() => {

        let mounted = true;


        async function loadServices() {

            try {

                setLoading(true);

                setError("");


                const response =
                    await getServices(
                        1,
                        100,
                        {
                            status: "Active",
                        }
                    );


                if (!mounted) {
                    return;
                }


                setServices(
                    response?.data || []
                );


            } catch (err) {

                console.error(
                    "Services fetch error:",
                    err
                );


                if (!mounted) {
                    return;
                }


                setError(
                    err?.response?.data?.message ||
                    "Unable to load services."
                );


                setServices([]);


            } finally {

                if (mounted) {
                    setLoading(false);
                }

            }

        }


        loadServices();


        return () => {

            mounted = false;

        };

    }, []);


    // =================================================
    // GET ICON
    // =================================================

    const getServiceIcon = (service) => {

        const title =
            service?.title ||
            service?.name ||
            service?.serviceName ||
            "";


        return (
            SERVICE_ICONS[title] ||
            DefaultIcon
        );

    };


    // =================================================
    // RENDER
    // =================================================

    return (

        <section className="bg-white min-h-screen">

            <div className="max-w-8xl mx-auto">


                {/* =================================================
                    PAGE BANNER
                ================================================= */}

                <PageBanner

                    title="Services"

                    image="/about-image.jpg"

                    description="
                        Comprehensive manpower, staffing and facility
                        management services tailored to your business needs.
                    "

                    breadcrumbs={[

                        {
                            label: "Home",
                            href: "/",
                        },

                        {
                            label: "Services",
                        },

                    ]}

                />


                {/* =================================================
                    SERVICES
                ================================================= */}

                <div
                    className="
                        mt-8
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-4
                        gap-6
                        px-4
                        lg:px-10
                        pb-8
                    "
                >


                    {/* =================================================
                        LOADING
                    ================================================= */}

                    {loading && (

                        Array.from({
                            length: 8,
                        }).map((_, index) => (

                            <div
                                key={index}
                                className="
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-sm
                                    animate-pulse
                                "
                            >

                                <div
                                    className="
                                        h-14
                                        w-14
                                        rounded-xl
                                        bg-slate-200
                                    "
                                />

                                <div
                                    className="
                                        mt-6
                                        h-5
                                        w-3/4
                                        rounded
                                        bg-slate-200
                                    "
                                />

                                <div
                                    className="
                                        mt-4
                                        h-4
                                        w-full
                                        rounded
                                        bg-slate-100
                                    "
                                />

                                <div
                                    className="
                                        mt-2
                                        h-4
                                        w-5/6
                                        rounded
                                        bg-slate-100
                                    "
                                />

                                <div
                                    className="
                                        mt-6
                                        h-px
                                        bg-slate-100
                                    "
                                />

                                <div
                                    className="
                                        mt-5
                                        h-4
                                        w-24
                                        rounded
                                        bg-slate-200
                                    "
                                />

                            </div>

                        ))

                    )}


                    {/* =================================================
                        ERROR
                    ================================================= */}

                    {!loading &&
                        error && (

                            <div
                                className="
                                    md:col-span-2
                                    xl:col-span-4
                                    rounded-2xl
                                    border
                                    border-red-200
                                    bg-red-50
                                    px-6
                                    py-12
                                    text-center
                                "
                            >

                                <p className="text-sm font-medium text-red-600">

                                    {error}

                                </p>

                            </div>

                        )}


                    {/* =================================================
                        EMPTY
                    ================================================= */}

                    {!loading &&
                        !error &&
                        services.length === 0 && (

                            <div
                                className="
                                    md:col-span-2
                                    xl:col-span-4
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    bg-slate-50
                                    px-6
                                    py-12
                                    text-center
                                "
                            >

                                <p
                                    className="
                                        text-sm
                                        font-medium
                                        text-slate-500
                                    "
                                >
                                    No services available.
                                </p>

                            </div>

                        )}


                    {/* =================================================
                        SERVICE CARDS
                    ================================================= */}

                    {!loading &&
                        !error &&
                        services.map(
                            (service) => {

                                const Icon =
                                    getServiceIcon(
                                        service
                                    );


                                const title =
                                    service?.title ||
                                    service?.name ||
                                    service?.serviceName ||
                                    "Service";


                                const description =
                                    service?.description ||
                                    service?.shortDescription ||
                                    "Professional services tailored to your business requirements.";


                                return (

                                    <div
                                        key={
                                            service?._id ||
                                            service?.id ||
                                            title
                                        }
                                        className="
                                            group
                                            relative
                                            flex
                                            flex-col
                                            rounded-2xl
                                            border
                                            border-slate-400
                                            shadow-lg
                                            bg-white
                                            p-6
                                            transition-all
                                            duration-300
                                            hover:-translate-y-2
                                            hover:border-[#1E3A8A]
                                            hover:shadow-[0_18px_40px_rgba(30,58,138,.10)]
                                        "
                                    >


                                        {/* =================================================
                                            TOP
                                        ================================================= */}

                                        <div
                                            className="
                                                flex
                                                items-start
                                                justify-between
                                            "
                                        >

                                            <div
                                                className="
                                                    flex
                                                    h-14
                                                    w-14
                                                    items-center
                                                    justify-center
                                                    rounded-xl
                                                    bg-[#EEF4FF]
                                                    transition-all
                                                    duration-300
                                                    group-hover:bg-[#1E3A8A]
                                                "
                                            >

                                                <Icon
                                                    size={28}
                                                    className="
                                                        text-[#1E3A8A]
                                                        transition-all
                                                        duration-300
                                                        group-hover:text-white
                                                    "
                                                />

                                            </div>


                                            <div
                                                className="
                                                    flex
                                                    h-10
                                                    w-10
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    bg-[#F8FAFD]
                                                    text-[#1E3A8A]
                                                    transition-all
                                                    duration-300
                                                    group-hover:bg-[#1E3A8A]
                                                    group-hover:text-white
                                                "
                                            >

                                                <ArrowRight
                                                    size={17}
                                                />

                                            </div>

                                        </div>


                                        {/* =================================================
                                            TITLE
                                        ================================================= */}

                                        <h3
                                            className="
                                                mt-6
                                                text-[19px]
                                                font-bold
                                                leading-7
                                                text-[#1E293B]
                                            "
                                        >

                                            {title}

                                        </h3>


                                        {/* =================================================
                                            DESCRIPTION
                                        ================================================= */}

                                        <p
                                            className="
                                                mt-3
                                                text-[14px]
                                                leading-6
                                                text-slate-500
                                                line-clamp-3
                                            "
                                        >

                                            {description}

                                        </p>


                                        {/* =================================================
                                            DIVIDER
                                        ================================================= */}

                                        <div
                                            className="
                                                my-5
                                                h-px
                                                bg-[#EEF2F7]
                                            "
                                        />


                                        {/* =================================================
                                            BOTTOM
                                        ================================================= */}

                                        <Link
                                            href={
                                                service?._id
                                                    ? `/services/${service._id}`
                                                    : "#"
                                            }
                                            className="
                                                inline-flex
                                                items-center
                                                gap-2
                                                text-sm
                                                font-semibold
                                                text-[#1E3A8A]
                                                transition-all
                                                duration-300
                                                group-hover:gap-4
                                            "
                                        >

                                            Learn More

                                            <ArrowRight
                                                size={16}
                                                className="
                                                    transition-transform
                                                    duration-300
                                                    group-hover:translate-x-1
                                                "
                                            />

                                        </Link>

                                    </div>

                                );

                            }
                        )}

                </div>


                {/* =================================================
                    CTA
                ================================================= */}

                {!loading &&
                    services.length > 0 && (

                        <div
                            className="
                                flex
                                justify-center
                                mt-2
                                mb-8
                                px-4
                            "
                        >

                            <Link
                                href="/contact-us"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-[#1E3A8A]
                                    px-9
                                    py-4
                                    text-white
                                    font-semibold
                                    shadow-lg
                                    shadow-[#1E3A8A]/20
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:bg-[#17306F]
                                    hover:shadow-[0_18px_40px_rgba(30,58,138,.25)]
                                "
                            >

                                Request Consultation

                            </Link>

                        </div>

                    )}

            </div>

        </section>

    );

}