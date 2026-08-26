"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    Pencil,
    Image as ImageIcon,
    FileText,
    Hash,
    Activity,
    CalendarDays,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import { getIndustry } from "../../../services/industry.service";

export default function IndustryDetailsPage() {

    const params = useParams();

    const router = useRouter();

    const [industry, setIndustry] = useState(null);

    const [loading, setLoading] = useState(true);

    const [imageError, setImageError] = useState(false);


    // =====================================================
    // Load Industry
    // =====================================================

    useEffect(() => {

        const loadIndustry = async () => {

            try {

                setLoading(true);

                const response =
                    await getIndustry(params.id);

                setIndustry(
                    response?.data || null
                );

            } catch (error) {

                console.error(
                    "Industry details error:",
                    error
                );

                toast.error(
                    error?.response?.data?.message ||
                    "Unable to load industry."
                );

                router.push(
                    "/admin/industries"
                );

            } finally {

                setLoading(false);

            }

        };

        if (params?.id) {
            loadIndustry();
        }

    }, [params?.id, router]);


    // =====================================================
    // Loading
    // =====================================================

    if (loading) {

        return (

            <div className="space-y-6">

                <PageHeader
                    title="Industry Details"
                    description="View industry information."
                    breadcrumb={[
                        {
                            label: "Dashboard",
                            href: "/admin/dashboard",
                        },
                        {
                            label: "Industries",
                            href: "/admin/industries",
                        },
                        {
                            label: "View",
                        },
                    ]}
                />

                <div
                    className="
                        flex
                        min-h-[400px]
                        items-center
                        justify-center
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                    "
                >

                    <div className="flex items-center gap-3 text-sm text-slate-500">

                        <Loader2
                            size={20}
                            className="animate-spin"
                        />

                        Loading industry...

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // Not Found
    // =====================================================

    if (!industry) {

        return (

            <div className="space-y-6">

                <PageHeader
                    title="Industry Not Found"
                    description="The requested industry could not be found."
                    breadcrumb={[
                        {
                            label: "Dashboard",
                            href: "/admin/dashboard",
                        },
                        {
                            label: "Industries",
                            href: "/admin/industries",
                        },
                    ]}
                />

                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">

                    <p className="text-sm text-slate-500">
                        Industry does not exist or has been deleted.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            router.push(
                                "/admin/industries"
                            )
                        }
                        className="
                            mt-5
                            inline-flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-[#0D3B8E]
                            px-5
                            py-2.5
                            text-sm
                            font-semibold
                            text-white
                            hover:bg-[#092d6d]
                        "
                    >

                        <ArrowLeft size={16} />

                        Back to Industries

                    </button>

                </div>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* =================================================
                Header
            ================================================= */}

            <PageHeader

                title={industry.name}

                description={
                    industry.shortDescription ||
                    "Industry details"
                }

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Industries",
                        href: "/admin/industries",
                    },
                    {
                        label: industry.name,
                    },
                ]}

            />


            {/* =================================================
                Top Actions
            ================================================= */}

            <div className="flex flex-wrap items-center gap-3">

                <button
                    type="button"
                    onClick={() =>
                        router.push(
                            "/admin/industries"
                        )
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
                        transition
                        hover:bg-slate-50
                    "
                >

                    <ArrowLeft size={17} />

                    Back

                </button>


                <button
                    type="button"
                    onClick={() =>
                        router.push(
                            `/admin/industries/${industry._id}/edit`
                        )
                    }
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-[#0D3B8E]
                        px-4
                        py-2.5
                        text-sm
                        font-semibold
                        text-white
                        shadow-sm
                        transition
                        hover:bg-[#092d6d]
                    "
                >

                    <Pencil size={16} />

                    Edit Industry

                </button>

            </div>


            {/* =================================================
                Main Grid
            ================================================= */}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">


                {/* =================================================
                    Image Card
                ================================================= */}

                <div
                    className="
                        overflow-hidden
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                        shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                    "
                >

                    <div
                        className="
                            flex
                            aspect-[4/3]
                            items-center
                            justify-center
                            overflow-hidden
                            bg-slate-100
                        "
                    >

                        {industry.image &&
                        !imageError ? (

                            <img
                                src={industry.image}
                                alt={industry.name}
                                className="
                                    h-full
                                    w-full
                                    object-cover
                                "
                                onError={() =>
                                    setImageError(true)
                                }
                            />

                        ) : (

                            <div
                                className="
                                    flex
                                    flex-col
                                    items-center
                                    justify-center
                                    gap-3
                                    text-slate-400
                                "
                            >

                                <div
                                    className="
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-white
                                    "
                                >

                                    <ImageIcon
                                        size={30}
                                    />

                                </div>

                                <span className="text-sm">
                                    No image available
                                </span>

                            </div>

                        )}

                    </div>


                    <div className="border-t border-slate-100 p-5">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-xs font-medium text-slate-400">
                                    Status
                                </p>

                                <span
                                    className={`
                                        mt-1
                                        inline-flex
                                        items-center
                                        gap-1.5
                                        rounded-full
                                        px-3
                                        py-1
                                        text-xs
                                        font-semibold
                                        ${
                                            industry.status === "Active"
                                                ? "bg-emerald-50 text-emerald-600"
                                                : "bg-slate-100 text-slate-500"
                                        }
                                    `}
                                >

                                    <span
                                        className={`
                                            h-1.5
                                            w-1.5
                                            rounded-full
                                            ${
                                                industry.status === "Active"
                                                    ? "bg-emerald-500"
                                                    : "bg-slate-400"
                                            }
                                        `}
                                    />

                                    {industry.status}

                                </span>

                            </div>


                            <div className="text-right">

                                <p className="text-xs font-medium text-slate-400">
                                    Display Order
                                </p>

                                <p className="mt-1 text-lg font-bold text-slate-800">
                                    {industry.sortOrder ?? 0}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    Information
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

                    <div className="mb-6">

                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D3B8E]">
                            Industry Information
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            {industry.name}
                        </h2>

                    </div>


                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">


                        <InfoCard
                            icon={Hash}
                            label="Slug"
                            value={
                                industry.slug ||
                                "-"
                            }
                        />


                        <InfoCard
                            icon={Activity}
                            label="Status"
                            value={
                                industry.status ||
                                "-"
                            }
                        />


                        <InfoCard
                            icon={CalendarDays}
                            label="Created"
                            value={
                                formatDate(
                                    industry.createdAt
                                )
                            }
                        />


                        <InfoCard
                            icon={CalendarDays}
                            label="Last Updated"
                            value={
                                formatDate(
                                    industry.updatedAt
                                )
                            }
                        />

                    </div>


                    {/* =================================================
                        Short Description
                    ================================================= */}

                    <div className="mt-6">

                        <div className="mb-2 flex items-center gap-2">

                            <FileText
                                size={17}
                                className="text-[#0D3B8E]"
                            />

                            <h3 className="text-sm font-semibold text-slate-800">
                                Short Description
                            </h3>

                        </div>

                        <div
                            className="
                                rounded-2xl
                                bg-slate-50
                                p-4
                                text-sm
                                leading-6
                                text-slate-600
                            "
                        >

                            {industry.shortDescription ||
                                "No short description available."}

                        </div>

                    </div>


                    {/* =================================================
                        Full Description
                    ================================================= */}

                    <div className="mt-6">

                        <div className="mb-2 flex items-center gap-2">

                            <FileText
                                size={17}
                                className="text-[#0D3B8E]"
                            />

                            <h3 className="text-sm font-semibold text-slate-800">
                                Description
                            </h3>

                        </div>

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-100
                                p-4
                                text-sm
                                leading-7
                                text-slate-600
                            "
                        >

                            {industry.description ||
                                "No description available."}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}


// =====================================================
// Info Card
// =====================================================

function InfoCard({
    icon: Icon,
    label,
    value,
}) {

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-100
                bg-slate-50/70
                p-4
            "
        >

            <div className="flex items-center gap-3">

                <div
                    className="
                        flex
                        h-10
                        w-10
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#0D3B8E]/10
                        text-[#0D3B8E]
                    "
                >

                    <Icon size={18} />

                </div>

                <div className="min-w-0">

                    <p className="text-xs text-slate-400">
                        {label}
                    </p>

                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-700">
                        {value}
                    </p>

                </div>

            </div>

        </div>

    );

}


// =====================================================
// Date Formatter
// =====================================================

function formatDate(date) {

    if (!date) {
        return "-";
    }

    try {

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );

    } catch {

        return "-";

    }

}