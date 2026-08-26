"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import PageBanner from "@/app/components/PageBanner";

import {
    Fingerprint,
    BadgeCheck,
    FileText,
    Award,
    Building2,
    Receipt,
    Store,
    Files,
    ShieldCheck,
    ArrowRight,
    Loader2,
    AlertCircle,
} from "lucide-react";

import {
    getCertifications,
} from "@/app/services/certification.service";


// =====================================================
// ICON MAPPING
// =====================================================

const CERTIFICATION_ICONS = {

    "PF Registration":
        Fingerprint,

    "ESIC Registration":
        BadgeCheck,

    "Labour License":
        FileText,

    "ISO Certification":
        Award,

    "MSME Registered":
        Building2,

    "GST Registration":
        Receipt,

    "Shop & Establishment":
        Store,

    "Other Certificates":
        Files,

};


// =====================================================
// DEFAULT ICON
// =====================================================

const DefaultIcon = Files;


// =====================================================
// PAGE
// =====================================================

export default function CompliancePage() {

    const [certifications, setCertifications] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // FETCH CERTIFICATIONS
    // =====================================================

    useEffect(() => {

        let mounted = true;


        async function loadCertifications() {

            try {

                setLoading(true);

                setError("");


                const response =
                    await getCertifications(
                        1,
                        100,
                        {
                            status: "Active",
                        }
                    );


                if (!mounted) {
                    return;
                }


                /*
                 * Supports:
                 *
                 * response.data
                 * response.data.data
                 *
                 * depending on backend response.
                 */

                const data =
                    Array.isArray(response?.data)
                        ? response.data
                        : Array.isArray(response?.data?.data)
                            ? response.data.data
                            : [];


                setCertifications(data);


            } catch (err) {

                console.error(
                    "CERTIFICATIONS FETCH ERROR:",
                    err
                );


                if (!mounted) {
                    return;
                }


                setError(
                    err?.response?.data?.message ||
                    "Unable to load certifications."
                );


                setCertifications([]);

            } finally {

                if (mounted) {
                    setLoading(false);
                }

            }

        }


        loadCertifications();


        return () => {

            mounted = false;

        };

    }, []);


    return (

        <div className="min-h-screen bg-[#F5F8FC]">


            {/* =====================================================
                PAGE BANNER
            ===================================================== */}

            <PageBanner

                title="Compliance & Certifications"

                image="/about-image.jpg"

                description="
                    Our certifications and compliance standards reflect
                    our commitment to quality, operational excellence,
                    legal compliance and trusted workforce management services.
                "

                breadcrumbs={[

                    {
                        label: "Home",
                        href: "/",
                    },

                    {
                        label: "Certifications",
                    },

                ]}

            />


            {/* =====================================================
                CERTIFICATIONS
            ===================================================== */}

            <div className="mx-auto max-w-7xl px-5 py-10">


                {/* =================================================
                    LOADING
                ================================================= */}

                {loading && (

                    <div
                        className="
                            flex
                            min-h-[300px]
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

                            <span className="text-sm font-medium">
                                Loading certifications...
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
                            rounded-2xl
                            border
                            border-red-100
                            bg-white
                            px-6
                            py-12
                            text-center
                        "
                    >

                        <div
                            className="
                                mx-auto
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-full
                                bg-red-50
                                text-red-500
                            "
                        >

                            <AlertCircle size={26} />

                        </div>


                        <h3
                            className="
                                mt-4
                                text-lg
                                font-bold
                                text-slate-900
                            "
                        >
                            Unable to Load Certifications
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
                    certifications.length === 0 && (

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                px-6
                                py-14
                                text-center
                            "
                        >

                            <div
                                className="
                                    mx-auto
                                    flex
                                    h-14
                                    w-14
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-[#EEF4FF]
                                    text-[#0D3B8E]
                                "
                            >

                                <ShieldCheck size={26} />

                            </div>


                            <h3
                                className="
                                    mt-4
                                    text-lg
                                    font-bold
                                    text-slate-900
                                "
                            >
                                No Certifications Available
                            </h3>


                            <p
                                className="
                                    mt-2
                                    text-sm
                                    text-slate-500
                                "
                            >
                                Certification information will be
                                displayed here once available.
                            </p>

                        </div>

                    )}


                {/* =================================================
                    GRID
                ================================================= */}

                {!loading &&
                    !error &&
                    certifications.length > 0 && (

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

                            {certifications.map(
                                (item, index) => {


                                    const title =
                                        item.title ||
                                        item.name ||
                                        item.certificationName ||
                                        "Certification";


                                    const Icon =
                                        CERTIFICATION_ICONS[
                                            title
                                        ] ||
                                        DefaultIcon;


                                    /*
                                     * Possible document/file
                                     * fields from backend.
                                     */

                                    const certificateUrl =
                                        item.documentUrl ||
                                        item.fileUrl ||
                                        item.certificateUrl ||
                                        item.document ||
                                        item.file ||
                                        item.url ||
                                        "";


                                    return (

                                        <div
                                            key={
                                                item._id ||
                                                item.id ||
                                                index
                                            }
                                            className="
                                                group
                                                relative
                                                overflow-hidden
                                                rounded-2xl
                                                border
                                                border-slate-200
                                                bg-white
                                                p-7
                                                shadow-sm
                                                transition-all
                                                duration-300
                                                hover:-translate-y-2
                                                hover:border-[#0D3B8E]
                                                hover:shadow-[0_18px_45px_rgba(13,59,142,.10)]
                                            "
                                        >


                                            {/* =================================
                                                TOP ACCENT
                                            ================================= */}

                                            <div
                                                className="
                                                    absolute
                                                    left-0
                                                    top-0
                                                    h-1
                                                    w-full
                                                    origin-left
                                                    scale-x-0
                                                    bg-[#0D3B8E]
                                                    transition-transform
                                                    duration-500
                                                    group-hover:scale-x-100
                                                "
                                            />


                                            {/* =================================
                                                ICON
                                            ================================= */}

                                            <div
                                                className="
                                                    mx-auto
                                                    flex
                                                    h-[72px]
                                                    w-[72px]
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
                                                    size={34}
                                                    strokeWidth={1.7}
                                                    className="
                                                        text-[#0D3B8E]
                                                        transition-all
                                                        duration-300
                                                        group-hover:text-white
                                                    "
                                                />

                                            </div>


                                            {/* =================================
                                                TITLE
                                            ================================= */}

                                            <h3
                                                className="
                                                    mt-5
                                                    min-h-[56px]
                                                    text-center
                                                    text-lg
                                                    font-bold
                                                    leading-7
                                                    text-[#1E293B]
                                                "
                                            >

                                                {title}

                                            </h3>


                                            {/* =================================
                                                TYPE / DESCRIPTION
                                            ================================= */}

                                            {(item.type ||
                                                item.description) && (

                                                <p
                                                    className="
                                                        mt-2
                                                        line-clamp-2
                                                        min-h-[40px]
                                                        text-center
                                                        text-xs
                                                        leading-5
                                                        text-slate-500
                                                    "
                                                >

                                                    {item.type ||
                                                        item.description}

                                                </p>

                                            )}


                                            {/* =================================
                                                VIEW CERTIFICATE
                                            ================================= */}

                                            <div
                                                className="
                                                    mt-5
                                                    flex
                                                    justify-center
                                                "
                                            >

                                                {certificateUrl ? (

                                                    <a
                                                        href={
                                                            certificateUrl
                                                        }
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="
                                                            inline-flex
                                                            items-center
                                                            gap-2
                                                            rounded-lg
                                                            border
                                                            border-[#D7E6FF]
                                                            px-5
                                                            py-2.5
                                                            text-sm
                                                            font-semibold
                                                            text-[#0D3B8E]
                                                            transition-all
                                                            duration-300
                                                            hover:bg-[#0D3B8E]
                                                            hover:text-white
                                                        "
                                                    >

                                                        View Certificate

                                                        <ArrowRight
                                                            size={15}
                                                            className="
                                                                transition-transform
                                                                duration-300
                                                                group-hover:translate-x-1
                                                            "
                                                        />

                                                    </a>

                                                ) : (

                                                    <span
                                                        className="
                                                            inline-flex
                                                            items-center
                                                            gap-2
                                                            rounded-lg
                                                            border
                                                            border-slate-200
                                                            px-5
                                                            py-2.5
                                                            text-sm
                                                            font-semibold
                                                            text-slate-400
                                                        "
                                                    >

                                                        Certificate
                                                        Unavailable

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    );

                                }
                            )}

                        </div>

                    )}

            </div>


            {/* =====================================================
                COMPLIANCE CTA
            ===================================================== */}

           <div className=" max-w-9xl mx-auto   bg-[#0D3B8E]     py-8  " >
                   <div
                     className="
                         flex
                         flex-col
                         md:flex-row
                         items-center
                         justify-start     
                         gap-4
                         text-center
                         px-12
                         "
                   >
                     <ShieldCheck
                       size={150}
                       strokeWidth={1}
                       className="text-white"
                     />
           
                     <div>
                       <h3
                         className="
                             text-white
                             text-[16px]
                             font-semibold
                             "
                       >
                         We are 100% Compliant with all Statutory Requirements
                       </h3>
           
                       <p
                         className="
                             text-white/80
                             text-sm
                             mt-1
                             "
                       >
                         Your business is safe with us.
                       </p>
                     </div>
                   </div>
                 </div>

        </div>

    );

}