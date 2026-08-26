"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ExternalLink,
    FileText,
    Pencil,
} from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import {
    getCertification,
} from "../../../services/certification.service";


export default function CertificationViewPage() {

    const params = useParams();

    const router = useRouter();

    const [certification, setCertification] =
        useState(null);

    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        const load = async () => {

            try {

                const response =
                    await getCertification(
                        params.id
                    );

                setCertification(
                    response.data
                );

            } catch (error) {

                console.error(error);

                toast.error(
                    error.response?.data?.message ||
                    "Unable to load certification."
                );

                router.push(
                    "/admin/certifications"
                );

            } finally {

                setLoading(false);

            }

        };

        if (params.id) {
            load();
        }

    }, [params.id]);


    if (loading) {

        return (
            <div className="rounded-2xl bg-white p-12 text-center text-sm text-slate-500">
                Loading certification...
            </div>
        );

    }


    if (!certification) {
        return null;
    }


    return (

        <div className="space-y-6">

            <PageHeader

                title={certification.name}

                description="Certification details and compliance information."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Certifications",
                        href: "/admin/certifications",
                    },
                    {
                        label: "View",
                    },
                ]}

            />


            <div className="
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            ">

                <div className="
                    flex
                    flex-col
                    gap-4
                    border-b
                    border-slate-100
                    px-6
                    py-5
                    sm:flex-row
                    sm:items-center
                    sm:justify-between
                    sm:px-8
                ">

                    <div className="flex items-center gap-3">

                        <div className="
                            flex
                            h-12
                            w-12
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]/10
                            text-[#0D3B8E]
                        ">
                            <FileText size={22} />
                        </div>

                        <div>

                            <h2 className="
                                text-base
                                font-bold
                                text-slate-900
                            ">
                                {certification.name}
                            </h2>

                            <p className="
                                mt-1
                                text-xs
                                text-slate-400
                            ">
                                {certification.type}
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        onClick={() =>
                            router.push(
                                `/admin/certifications/${certification._id}/edit`
                            )
                        }
                        className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-[#0D3B8E]
                            px-4
                            py-2.5
                            text-sm
                            font-semibold
                            text-white
                            hover:bg-[#092f72]
                        "
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                </div>


                <div className="
                    grid
                    grid-cols-1
                    gap-6
                    p-6
                    sm:p-8
                    md:grid-cols-2
                ">

                    <Info
                        label="Certification Type"
                        value={
                            certification.type
                        }
                    />

                    <Info
                        label="Issuing Authority"
                        value={
                            certification.issuingAuthority ||
                            "—"
                        }
                    />

                    <Info
                        label="Certificate Number"
                        value={
                            certification.certificateNumber ||
                            "—"
                        }
                    />

                    <Info
                        label="Issue Date"
                        value={
                            formatDate(
                                certification.issueDate
                            )
                        }
                    />

                    <Info
                        label="Expiry Date"
                        value={
                            formatDate(
                                certification.expiryDate
                            )
                        }
                    />

                    <Info
                        label="Status"
                        value={
                            certification.status
                        }
                    />


                    <div className="md:col-span-2">

                        <p className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-400
                        ">
                            Description
                        </p>

                        <p className="
                            mt-2
                            whitespace-pre-line
                            text-sm
                            leading-7
                            text-slate-600
                        ">
                            {certification.description ||
                                "No description available."}
                        </p>

                    </div>


                    <div className="md:col-span-2">

                        <p className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wide
                            text-slate-400
                        ">
                            Certificate Document
                        </p>


                        {certification.document ? (

                            <a
                                href={
                                    certification.document
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    mt-3
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-xl
                                    border
                                    border-blue-100
                                    bg-blue-50
                                    px-4
                                    py-3
                                    text-sm
                                    font-semibold
                                    text-blue-600
                                    hover:bg-blue-100
                                "
                            >

                                <FileText size={17} />

                                Open Certificate

                                <ExternalLink
                                    size={15}
                                />

                            </a>

                        ) : (

                            <p className="
                                mt-2
                                text-sm
                                text-slate-400
                            ">
                                No document uploaded.
                            </p>

                        )}

                    </div>

                </div>


                <div className="
                    border-t
                    border-slate-100
                    px-6
                    py-5
                    sm:px-8
                ">

                    <button
                        type="button"
                        onClick={() =>
                            router.back()
                        }
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            px-4
                            py-2.5
                            text-sm
                            font-semibold
                            text-slate-600
                            hover:bg-slate-50
                        "
                    >

                        <ArrowLeft size={16} />

                        Back

                    </button>

                </div>

            </div>

        </div>
    );
}


function Info({
    label,
    value,
}) {

    return (

        <div>

            <p className="
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-slate-400
            ">
                {label}
            </p>

            <p className="
                mt-1.5
                text-sm
                font-medium
                text-slate-700
            ">
                {value}
            </p>

        </div>

    );
}


function formatDate(date) {

    if (!date) return "No expiry";

    return new Date(date).toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );
}