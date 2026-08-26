"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
    ArrowRight,
    UserSearch,
    Users,
    Wallet,
    ShieldCheck,
    Building2,
    BrushCleaning,
    Building,
    Car,
    ConciergeBell,
    UtensilsCrossed,
    BriefcaseBusiness,
    GraduationCap,
    Loader2,
    AlertCircle,
} from "lucide-react";

import { getServices } from "@/app/services/service.service";


// =====================================================
// SERVICE ICONS
// =====================================================

const SERVICE_ICONS = {

    Recruitment:
        UserSearch,

    "Recruitment Services":
        UserSearch,

    "Contract Staffing":
        Users,

    "Payroll Management":
        Wallet,

    "Payroll Outsourcing":
        Wallet,

    "Security Services":
        ShieldCheck,

    "Facility Management":
        Building2,

    Housekeeping:
        BrushCleaning,

    "Housekeeping Services":
        BrushCleaning,

    "Property Management":
        Building,

    "Parking Management":
        Car,

    "Front Office Management":
        ConciergeBell,

    "Cafeteria Management":
        UtensilsCrossed,

    "HR Consulting":
        BriefcaseBusiness,

    Training:
        GraduationCap,

    "Training & Skill Development":
        GraduationCap,

};


// =====================================================
// DEFAULT ICON
// =====================================================

const DefaultIcon = BriefcaseBusiness;


// =====================================================
// SERVICES SECTION
// =====================================================

export default function ServicesSection() {

    const [services, setServices] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // FETCH SERVICES
    // =====================================================

    useEffect(() => {

        let mounted = true;


        async function loadServices() {

            try {

                setLoading(true);

                setError("");


                const response =
                    await getServices(
                        1,
                        12,
                        {
                            status: "Active",
                        }
                    );


                if (!mounted) {
                    return;
                }


                /*
                 * Backend response:
                 *
                 * {
                 *   success: true,
                 *   data: [...]
                 * }
                 *
                 * Also supports:
                 *
                 * {
                 *   data: {
                 *      data: [...]
                 *   }
                 * }
                 */

                const data =
                    Array.isArray(response?.data)
                        ? response.data
                        : Array.isArray(
                              response?.data?.data
                          )
                            ? response.data.data
                            : [];


                setServices(data);


            } catch (err) {

                console.error(
                    "SERVICES FETCH ERROR:",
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


    // =====================================================
    // GET SERVICE ICON
    // =====================================================

    function getServiceIcon(service) {

        const title =
            service?.title ||
            service?.name ||
            service?.serviceName ||
            "";


        return (
            SERVICE_ICONS[title] ||
            DefaultIcon
        );

    }


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <section
            className="
                relative
                overflow-hidden
                bg-white
                py-12
            "
        >

            {/* =================================================
                BACKGROUND
            ================================================= */}

            <div className="absolute inset-0" />

            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-80
                    w-80
                    rounded-full
                "
            />

            <div
                className="
                    absolute
                    bottom-0
                    right-0
                    h-96
                    w-96
                    rounded-full
                "
            />


            <div
                className="
                    relative
                    mx-auto
                    max-w-7xl
                    px-5
                "
            >

                {/* =================================================
                    SECTION HEADER
                ================================================= */}

                <div
                    className="
                        mx-auto
                        mb-12
                        max-w-3xl
                        text-center
                    "
                >

                    <h2
                        className="
                            text-4xl
                            font-bold
                            leading-tight
                            text-[#0D3B8E]
                            md:text-5xl
                        "
                    >
                        OUR SERVICES
                    </h2>


                    {/* Underline */}

                    <div
                        className="
                            mt-3
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <span
                            className="
                                h-[2px]
                                w-40
                                rounded-full
                                bg-[#0D3B8E]/30
                            "
                        />

                        <span
                            className="
                                mx-3
                                h-3
                                w-3
                                rounded-full
                                bg-[#0D3B8E]
                            "
                        />

                        <span
                            className="
                                h-[2px]
                                w-40
                                rounded-full
                                bg-[#0D3B8E]/30
                            "
                        />

                    </div>

                </div>


                {/* =================================================
                    LOADING
                ================================================= */}

                {loading && (

                    <div
                        className="
                            flex
                            min-h-[220px]
                            items-center
                            justify-center
                        "
                    >

                        <div
                            className="
                                flex
                                items-center
                                gap-3
                                text-slate-500
                            "
                        >

                            <Loader2
                                size={22}
                                className="animate-spin"
                            />

                            <span
                                className="
                                    text-sm
                                    font-medium
                                "
                            >
                                Loading services...
                            </span>

                        </div>

                    </div>

                )}


                {/* =================================================
                    ERROR
                ================================================= */}

                {!loading && error && (

                    <div
                        className="
                            flex
                            min-h-[220px]
                            flex-col
                            items-center
                            justify-center
                            rounded-2xl
                            border
                            border-red-100
                            bg-white
                            px-6
                            text-center
                        "
                    >

                        <div
                            className="
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-full
                                bg-red-50
                                text-red-500
                            "
                        >

                            <AlertCircle size={24} />

                        </div>


                        <h3
                            className="
                                mt-4
                                text-lg
                                font-bold
                                text-slate-900
                            "
                        >
                            Unable to Load Services
                        </h3>


                        <p
                            className="
                                mt-2
                                text-sm
                                text-slate-500
                            "
                        >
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
                                flex
                                min-h-[220px]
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
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-[#EEF4FF]
                                    text-[#0D3B8E]
                                "
                            >

                                <BriefcaseBusiness
                                    size={24}
                                />

                            </div>


                            <h3
                                className="
                                    mt-4
                                    text-lg
                                    font-bold
                                    text-slate-900
                                "
                            >
                                No Services Available
                            </h3>


                            <p
                                className="
                                    mt-2
                                    text-sm
                                    text-slate-500
                                "
                            >
                                Services will appear here once
                                they are added from the admin panel.
                            </p>

                        </div>

                    )}


                {/* =================================================
                    SERVICES GRID
                ================================================= */}

                {!loading &&
                    !error &&
                    services.length > 0 && (

                        <div
                            className="
                                grid
                                grid-cols-1
                                gap-6
                                sm:grid-cols-2
                                lg:grid-cols-3
                                xl:grid-cols-4
                            "
                        >

                            {services.map(
                                (service, index) => {

                                    const Icon =
                                        getServiceIcon(
                                            service
                                        );


                                    const serviceId =
                                        service?._id ||
                                        service?.id;


                                    const title =
                                        service?.title ||
                                        service?.name ||
                                        service?.serviceName ||
                                        "Service";


                                    return (

                                        <div
                                            key={
                                                serviceId ||
                                                index
                                            }
                                            className="
                                                group
                                                relative
                                                flex
                                                min-h-[205px]
                                                flex-col
                                                rounded-xl
                                                border
                                                border-slate-400
                                                bg-white
                                                p-4
                                                shadow-lg
                                                transition-all
                                                duration-300
                                                hover:-translate-y-2
                                                hover:border-[#0D3B8E]
                                                hover:shadow-[0_18px_45px_rgba(13,59,142,.10)]
                                            "
                                        >

                                            {/* =================================================
                                                ICON
                                            ================================================= */}

                                            <div
                                                className="
                                                    flex
                                                    justify-center
                                                "
                                            >

                                                <div
                                                    className="
                                                        flex
                                                        h-16
                                                        w-16
                                                        items-center
                                                        justify-center
                                                        rounded-full
                                                        bg-[#EEF4FF]
                                                        transition-all
                                                        duration-300
                                                        group-hover:bg-[#0D3B8E]
                                                    "
                                                >

                                                    <Icon
                                                        size={30}
                                                        className="
                                                            text-[#0D3B8E]
                                                            transition-all
                                                            duration-300
                                                            group-hover:text-white
                                                        "
                                                    />

                                                </div>

                                            </div>


                                            {/* =================================================
                                                TITLE
                                            ================================================= */}

                                            <h3
                                                className="
                                                    mt-5
                                                    flex
                                                    min-h-[56px]
                                                    items-center
                                                    justify-center
                                                    text-center
                                                    text-[18px]
                                                    font-bold
                                                    text-[#1E293B]
                                                    transition-all
                                                    duration-300
                                                    group-hover:text-[#0D3B8E]
                                                "
                                            >

                                                {title}

                                            </h3>


                                            {/* =================================================
                                                SPACER
                                            ================================================= */}

                                            <div className="flex-1" />


                                            {/* =================================================
                                                LEARN MORE
                                            ================================================= */}

                                            <div
                                                className="
                                                    mt-3
                                                    flex
                                                    justify-end
                                                "
                                            >

                                                {serviceId ? (

                                                    <Link
                                                        href={`/services/${serviceId}`}
                                                        className="
                                                            inline-flex
                                                            items-center
                                                            gap-2
                                                            text-sm
                                                            font-semibold
                                                            text-[#0D3B8E]
                                                            transition-all
                                                            duration-300
                                                            group-hover:gap-3
                                                        "
                                                    >

                                                        Learn More

                                                        <ArrowRight
                                                            size={17}
                                                            className="
                                                                transition-all
                                                                duration-300
                                                                group-hover:translate-x-1
                                                            "
                                                        />

                                                    </Link>

                                                ) : (

                                                    <span
                                                        className="
                                                            inline-flex
                                                            items-center
                                                            gap-2
                                                            text-sm
                                                            font-semibold
                                                            text-[#0D3B8E]
                                                        "
                                                    >

                                                        Learn More

                                                        <ArrowRight
                                                            size={17}
                                                        />

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    )}


                {/* =================================================
                    EXPLORE ALL SERVICES
                ================================================= */}

                {!loading &&
                    !error &&
                    services.length > 0 && (

                        <div
                            className="
                                mt-12
                                flex
                                justify-center
                            "
                        >

                            <Link
                                href="/services"
                                className="
                                    inline-flex
                                    items-center
                                    gap-3
                                    rounded-xl
                                    bg-[#0D3B8E]
                                    px-8
                                    py-4
                                    font-semibold
                                    text-white
                                    shadow-lg
                                    shadow-[#0D3B8E]/20
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:bg-[#0A3277]
                                    hover:shadow-xl
                                "
                            >

                                Explore All Services

                                <ArrowRight
                                    size={20}
                                />

                            </Link>

                        </div>

                    )}

            </div>

        </section>

    );

}