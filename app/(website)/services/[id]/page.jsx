"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
    ArrowLeft,
    ArrowRight,
    Briefcase,
    CheckCircle2,
    ShieldCheck,
    Users,
    Building2,
    FileText,
    ClipboardCheck,
    Globe,
    Phone,
    Mail,
    Loader2,
} from "lucide-react";

import PageBanner from "@/app/components/PageBanner";

import { getService } from "@/app/services/service.service";


// =====================================================
// ICON MAPPING
// =====================================================

const SERVICE_ICONS = {
    "Recruitment Services": Briefcase,
    "Contract Staffing": Users,
    "Payroll Management": FileText,
    "Security Services": ShieldCheck,
    "Facility Management": Building2,
    "Housekeeping Services": ClipboardCheck,
    "Property Management": Building2,
    "Parking Management": Building2,
    "Front Office Management": Users,
    "Cafeteria Management": Building2,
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

export default function ServiceDetailsPage() {

    const params = useParams();

    const id = params?.id;


    const [service, setService] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // FETCH SERVICE
    // =====================================================

    useEffect(() => {

        if (!id) {
            return;
        }


        let mounted = true;


        async function loadService() {

            try {

                setLoading(true);

                setError("");


                const response =
                    await getService(id);


                if (!mounted) {
                    return;
                }


                setService(
                    response?.data || null
                );


            } catch (err) {

                console.error(
                    "SERVICE DETAILS ERROR:",
                    err
                );


                if (!mounted) {
                    return;
                }


                setError(
                    err?.response?.data?.message ||
                    "Unable to load service."
                );


                setService(null);


            } finally {

                if (mounted) {
                    setLoading(false);
                }

            }

        }


        loadService();


        return () => {

            mounted = false;

        };

    }, [id]);


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="min-h-screen bg-[#F5F8FC]">

                <PageBanner
                    title="Service Details"
                    image="/about-image.jpg"
                    description="Loading service information..."
                    breadcrumbs={[
                        {
                            label: "Home",
                            href: "/",
                        },
                        {
                            label: "Services",
                            href: "/services",
                        },
                        {
                            label: "Details",
                        },
                    ]}
                />

                <div className="flex min-h-[400px] items-center justify-center">

                    <div className="flex items-center gap-3 text-slate-500">

                        <Loader2
                            size={22}
                            className="animate-spin"
                        />

                        <span className="text-sm font-medium">
                            Loading service...
                        </span>

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error || !service) {

        return (

            <div className="min-h-screen bg-[#F5F8FC]">

                <PageBanner
                    title="Service Details"
                    image="/about-image.jpg"
                    description="The requested service could not be found."
                    breadcrumbs={[
                        {
                            label: "Home",
                            href: "/",
                        },
                        {
                            label: "Services",
                            href: "/services",
                        },
                        {
                            label: "Details",
                        },
                    ]}
                />

                <div className="mx-auto max-w-5xl px-4 py-16">

                    <div
                        className="
                            rounded-3xl
                            border
                            border-slate-200
                            bg-white
                            px-6
                            py-14
                            text-center
                            shadow-sm
                        "
                    >

                        <div
                            className="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-red-50
                                text-red-500
                            "
                        >

                            <Briefcase size={28} />

                        </div>

                        <h2
                            className="
                                mt-5
                                text-xl
                                font-bold
                                text-slate-900
                            "
                        >
                            Service Not Found
                        </h2>

                        <p
                            className="
                                mx-auto
                                mt-2
                                max-w-md
                                text-sm
                                leading-6
                                text-slate-500
                            "
                        >
                            {error ||
                                "The service you are looking for is unavailable or may have been removed."}
                        </p>

                        <Link
                            href="/services"
                            className="
                                mt-6
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-[#0D3B8E]
                                px-6
                                py-3
                                text-sm
                                font-semibold
                                text-white
                                transition
                                hover:bg-[#0A2F75]
                            "
                        >

                            <ArrowLeft size={16} />

                            Back to Services

                        </Link>

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // SERVICE DATA
    // =====================================================

    const title =
        service.title ||
        service.name ||
        service.serviceName ||
        "Service";


    const description =
        service.description ||
        service.shortDescription ||
        "Professional service solutions tailored to meet your business requirements.";


    const Icon =
        SERVICE_ICONS[title] ||
        DefaultIcon;


    /*
     * These fields are read from the API if your
     * Service model already contains them.
     *
     * If they don't exist, the sections simply
     * won't be shown.
     */

    const features =
        Array.isArray(service.features)
            ? service.features
            : [];


    const benefits =
        Array.isArray(service.benefits)
            ? service.benefits
            : [];


    const process =
        Array.isArray(service.process)
            ? service.process
            : [];


    const image =
        service.image ||
        service.imageUrl ||
        service.bannerImage ||
        "/about-image.jpg";


    return (

        <div className="min-h-screen bg-[#F5F8FC]">


            {/* =====================================================
                BANNER
            ===================================================== */}

            <PageBanner

                title={title}

                image={image}

                description={description}

                breadcrumbs={[

                    {
                        label: "Home",
                        href: "/",
                    },

                    {
                        label: "Services",
                        href: "/services",
                    },

                    {
                        label: title,
                    },

                ]}

            />


            {/* =====================================================
                MAIN CONTENT
            ===================================================== */}

            <main className="mx-auto max-w-7xl px-4 py-10 lg:px-8 lg:py-14">


                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">


                    {/* =================================================
                        LEFT CONTENT
                    ================================================= */}

                    <div className="space-y-8 lg:col-span-2">


                        {/* =================================================
                            INTRO
                        ================================================= */}

                        <section
                            className="
                                rounded-3xl
                                border
                                border-slate-200
                                bg-white
                                p-6
                                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                sm:p-8
                            "
                        >

                            <div className="flex items-start gap-4">

                                <div
                                    className="
                                        flex
                                        h-14
                                        w-14
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-[#EEF4FF]
                                        text-[#0D3B8E]
                                    "
                                >

                                    <Icon size={28} />

                                </div>

                                <div>

                                    <p
                                        className="
                                            text-xs
                                            font-bold
                                            uppercase
                                            tracking-[0.16em]
                                            text-[#2563EB]
                                        "
                                    >
                                        Our Service
                                    </p>

                                    <h1
                                        className="
                                            mt-1
                                            text-2xl
                                            font-bold
                                            text-slate-900
                                            sm:text-3xl
                                        "
                                    >
                                        {title}
                                    </h1>

                                </div>

                            </div>


                            <div
                                className="
                                    mt-7
                                    text-[15px]
                                    leading-7
                                    text-slate-600
                                "
                            >

                                {description}

                            </div>

                        </section>


                        {/* =================================================
                            FEATURES
                        ================================================= */}

                        {features.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <div>

                                    <p
                                        className="
                                            text-xs
                                            font-bold
                                            uppercase
                                            tracking-[0.16em]
                                            text-[#2563EB]
                                        "
                                    >
                                        What We Provide
                                    </p>

                                    <h2
                                        className="
                                            mt-2
                                            text-2xl
                                            font-bold
                                            text-slate-900
                                        "
                                    >
                                        Service Features
                                    </h2>

                                </div>


                                <div
                                    className="
                                        mt-6
                                        grid
                                        grid-cols-1
                                        gap-4
                                        sm:grid-cols-2
                                    "
                                >

                                    {features.map(
                                        (feature, index) => {

                                            const text =
                                                typeof feature === "string"
                                                    ? feature
                                                    : feature?.title ||
                                                      feature?.name ||
                                                      feature?.description ||
                                                      "";


                                            if (!text) {
                                                return null;
                                            }


                                            return (

                                                <div
                                                    key={index}
                                                    className="
                                                        flex
                                                        items-start
                                                        gap-3
                                                        rounded-2xl
                                                        border
                                                        border-slate-100
                                                        bg-slate-50/70
                                                        p-4
                                                    "
                                                >

                                                    <CheckCircle2
                                                        size={19}
                                                        className="
                                                            mt-0.5
                                                            shrink-0
                                                            text-[#2563EB]
                                                        "
                                                    />

                                                    <span
                                                        className="
                                                            text-sm
                                                            font-medium
                                                            leading-6
                                                            text-slate-700
                                                        "
                                                    >
                                                        {text}
                                                    </span>

                                                </div>

                                            );

                                        }
                                    )}

                                </div>

                            </section>

                        )}


                        {/* =================================================
                            BENEFITS
                        ================================================= */}

                        {benefits.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <p
                                    className="
                                        text-xs
                                        font-bold
                                        uppercase
                                        tracking-[0.16em]
                                        text-[#2563EB]
                                    "
                                >
                                    Why Choose Us
                                </p>

                                <h2
                                    className="
                                        mt-2
                                        text-2xl
                                        font-bold
                                        text-slate-900
                                    "
                                >
                                    Key Benefits
                                </h2>


                                <div className="mt-6 space-y-4">

                                    {benefits.map(
                                        (benefit, index) => {

                                            const text =
                                                typeof benefit === "string"
                                                    ? benefit
                                                    : benefit?.title ||
                                                      benefit?.name ||
                                                      benefit?.description ||
                                                      "";


                                            if (!text) {
                                                return null;
                                            }


                                            return (

                                                <div
                                                    key={index}
                                                    className="
                                                        flex
                                                        items-start
                                                        gap-3
                                                    "
                                                >

                                                    <div
                                                        className="
                                                            mt-0.5
                                                            flex
                                                            h-7
                                                            w-7
                                                            shrink-0
                                                            items-center
                                                            justify-center
                                                            rounded-full
                                                            bg-[#EEF4FF]
                                                        "
                                                    >

                                                        <CheckCircle2
                                                            size={16}
                                                            className="text-[#0D3B8E]"
                                                        />

                                                    </div>

                                                    <p
                                                        className="
                                                            text-sm
                                                            leading-6
                                                            text-slate-600
                                                        "
                                                    >
                                                        {text}
                                                    </p>

                                                </div>

                                            );

                                        }
                                    )}

                                </div>

                            </section>

                        )}


                        {/* =================================================
                            PROCESS
                        ================================================= */}

                        {process.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <p
                                    className="
                                        text-xs
                                        font-bold
                                        uppercase
                                        tracking-[0.16em]
                                        text-[#2563EB]
                                    "
                                >
                                    Our Approach
                                </p>

                                <h2
                                    className="
                                        mt-2
                                        text-2xl
                                        font-bold
                                        text-slate-900
                                    "
                                >
                                    How We Work
                                </h2>


                                <div className="mt-7 space-y-5">

                                    {process.map(
                                        (item, index) => {

                                            const title =
                                                typeof item === "string"
                                                    ? item
                                                    : item?.title ||
                                                      item?.name ||
                                                      `Step ${index + 1}`;


                                            const description =
                                                typeof item === "string"
                                                    ? ""
                                                    : item?.description ||
                                                      "";


                                            return (

                                                <div
                                                    key={index}
                                                    className="
                                                        flex
                                                        gap-4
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
                                                            bg-[#0D3B8E]
                                                            text-sm
                                                            font-bold
                                                            text-white
                                                        "
                                                    >

                                                        {index + 1}

                                                    </div>


                                                    <div>

                                                        <h3
                                                            className="
                                                                font-semibold
                                                                text-slate-900
                                                            "
                                                        >
                                                            {title}
                                                        </h3>

                                                        {description && (

                                                            <p
                                                                className="
                                                                    mt-1
                                                                    text-sm
                                                                    leading-6
                                                                    text-slate-500
                                                                "
                                                            >
                                                                {description}
                                                            </p>

                                                        )}

                                                    </div>

                                                </div>

                                            );

                                        }
                                    )}

                                </div>

                            </section>

                        )}

                    </div>


                    {/* =====================================================
                        SIDEBAR
                    ===================================================== */}

                    <aside className="space-y-6">


                        {/* =================================================
                            CTA
                        ================================================= */}

                        <div
                            className="
                                overflow-hidden
                                rounded-3xl
                                bg-[#0D3B8E]
                                p-7
                                text-white
                                shadow-[0_18px_40px_rgba(13,59,142,0.18)]
                            "
                        >

                            <div
                                className="
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    bg-white/10
                                "
                            >

                                <Phone size={22} />

                            </div>


                            <h2
                                className="
                                    mt-5
                                    text-xl
                                    font-bold
                                "
                            >
                                Need This Service?
                            </h2>


                            <p
                                className="
                                    mt-2
                                    text-sm
                                    leading-6
                                    text-blue-100
                                "
                            >
                                Talk to our team and discuss your
                                manpower and operational requirements.
                            </p>


                            <Link
                                href="/contact-us"
                                className="
                                    mt-6
                                    flex
                                    h-11
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-white
                                    px-5
                                    text-sm
                                    font-bold
                                    text-[#0D3B8E]
                                    transition
                                    hover:bg-blue-50
                                "
                            >

                                Request Consultation

                                <ArrowRight size={16} />

                            </Link>

                        </div>


                        {/* =================================================
                            QUICK CONTACT
                        ================================================= */}

                        <div
                            className="
                                rounded-3xl
                                border
                                border-slate-200
                                bg-white
                                p-6
                                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                            "
                        >

                            <h3
                                className="
                                    text-lg
                                    font-bold
                                    text-slate-900
                                "
                            >
                                Get In Touch
                            </h3>


                            <div className="mt-5 space-y-4">


                                <Link
                                    href="/contact-us"
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        rounded-xl
                                        bg-slate-50
                                        p-3
                                        transition
                                        hover:bg-[#EEF4FF]
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            h-9
                                            w-9
                                            items-center
                                            justify-center
                                            rounded-lg
                                            bg-white
                                            text-[#0D3B8E]
                                        "
                                    >

                                        <Mail size={17} />

                                    </div>

                                    <span
                                        className="
                                            text-sm
                                            font-medium
                                            text-slate-700
                                        "
                                    >
                                        Contact Us
                                    </span>

                                </Link>


                                <Link
                                    href="/services"
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        rounded-xl
                                        bg-slate-50
                                        p-3
                                        transition
                                        hover:bg-[#EEF4FF]
                                    "
                                >

                                    <div
                                        className="
                                            flex
                                            h-9
                                            w-9
                                            items-center
                                            justify-center
                                            rounded-lg
                                            bg-white
                                            text-[#0D3B8E]
                                        "
                                    >

                                        <ArrowLeft size={17} />

                                    </div>

                                    <span
                                        className="
                                            text-sm
                                            font-medium
                                            text-slate-700
                                        "
                                    >
                                        View All Services
                                    </span>

                                </Link>

                            </div>

                        </div>

                    </aside>

                </div>

            </main>

        </div>

    );

}