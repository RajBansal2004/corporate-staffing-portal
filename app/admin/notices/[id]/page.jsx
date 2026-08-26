"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    CalendarDays,
    FileText,
    Pencil,
    ExternalLink,
    Tag,
    Clock,
} from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import {
    getNotice,
} from "../../../services/notice.service";

export default function NoticeViewPage() {

    const params = useParams();
    const router = useRouter();

    const id = params?.id;

    const [notice, setNotice] =
        useState(null);

    const [loading, setLoading] =
        useState(true);


    useEffect(() => {

        if (!id) return;

        loadNotice();

    }, [id]);


    const loadNotice = async () => {

        try {

            setLoading(true);

            const response =
                await getNotice(id);

            setNotice(
                response.data
            );

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load notice."
            );

            router.push(
                "/admin/notices"
            );

        } finally {

            setLoading(false);

        }

    };


    if (loading) {

        return (

            <div className="
                flex
                min-h-[400px]
                items-center
                justify-center
                text-sm
                text-slate-500
            ">
                Loading notice...
            </div>

        );

    }


    if (!notice) {

        return (

            <div className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-10
                text-center
            ">
                Notice not found.
            </div>

        );

    }


    return (

        <div className="space-y-6">

            <PageHeader

                title="Notice Details"

                description="View complete notice information."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Notices",
                        href: "/admin/notices",
                    },
                    {
                        label: "View",
                    },
                ]}

            />


            {/* =====================================================
                Actions
            ===================================================== */}

            <div className="
                flex
                flex-col
                gap-3
                sm:flex-row
                sm:justify-between
            ">

                <button
                    type="button"
                    onClick={() =>
                        router.back()
                    }
                    className="
                        inline-flex
                        h-10
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-4
                        text-sm
                        font-semibold
                        text-slate-600
                        hover:bg-slate-50
                    "
                >

                    <ArrowLeft
                        size={16}
                    />

                    Back

                </button>


                <button
                    type="button"
                    onClick={() =>
                        router.push(
                            `/admin/notices/${notice._id}/edit`
                        )
                    }
                    className="
                        inline-flex
                        h-10
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-[#0D3B8E]
                        px-4
                        text-sm
                        font-semibold
                        text-white
                        hover:bg-[#0a3178]
                    "
                >

                    <Pencil
                        size={16}
                    />

                    Edit Notice

                </button>

            </div>


            {/* =====================================================
                Main Card
            ===================================================== */}

            <div className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            ">

                {/* Header */}

                <div className="
                    border-b
                    border-slate-200
                    bg-slate-50/60
                    p-6
                    sm:p-8
                ">

                    <div className="
                        flex
                        flex-col
                        gap-5
                        lg:flex-row
                        lg:items-start
                        lg:justify-between
                    ">

                        <div>

                            <div className="
                                flex
                                flex-wrap
                                items-center
                                gap-2
                            ">

                                <span className="
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    rounded-full
                                    bg-blue-50
                                    px-3
                                    py-1
                                    text-xs
                                    font-semibold
                                    text-[#0D3B8E]
                                ">

                                    <Tag
                                        size={13}
                                    />

                                    {notice.type}

                                </span>


                                <span
                                    className={`
                                        inline-flex
                                        rounded-full
                                        px-3
                                        py-1
                                        text-xs
                                        font-semibold
                                        ${
                                            notice.status ===
                                            "Active"
                                                ? "bg-emerald-50 text-emerald-600"
                                                : "bg-slate-100 text-slate-500"
                                        }
                                    `}
                                >

                                    {notice.status}

                                </span>

                            </div>


                            <h1 className="
                                mt-4
                                text-2xl
                                font-bold
                                tracking-tight
                                text-slate-900
                                sm:text-3xl
                            ">

                                {notice.title}

                            </h1>


                            {notice.shortDescription && (

                                <p className="
                                    mt-3
                                    max-w-3xl
                                    text-sm
                                    leading-6
                                    text-slate-500
                                ">

                                    {
                                        notice.shortDescription
                                    }

                                </p>

                            )}

                        </div>


                        <div className="
                            shrink-0
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            px-4
                            py-3
                        ">

                            <p className="
                                text-[11px]
                                font-semibold
                                uppercase
                                tracking-wider
                                text-slate-400
                            ">
                                Sort Order
                            </p>

                            <p className="
                                mt-1
                                text-lg
                                font-bold
                                text-slate-800
                            ">
                                {notice.sortOrder ?? 0}
                            </p>

                        </div>

                    </div>

                </div>


                {/* Content */}

                <div className="
                    grid
                    grid-cols-1
                    lg:grid-cols-[1fr_300px]
                ">

                    <div className="
                        p-6
                        sm:p-8
                    ">

                        <div className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            font-semibold
                            text-slate-800
                        ">

                            <FileText
                                size={17}
                                className="text-[#0D3B8E]"
                            />

                            Notice Details

                        </div>


                        <div className="
                            mt-5
                            whitespace-pre-wrap
                            text-sm
                            leading-7
                            text-slate-600
                        ">

                            {notice.description ||
                                "No detailed description available."}

                        </div>

                    </div>


                    {/* Sidebar */}

                    <aside className="
                        border-t
                        border-slate-200
                        bg-slate-50/50
                        p-6
                        lg:border-l
                        lg:border-t-0
                    ">

                        <InfoItem
                            icon={
                                <CalendarDays
                                    size={17}
                                />
                            }
                            label="Publish Date"
                            value={
                                formatDate(
                                    notice.publishDate
                                )
                            }
                        />


                        <InfoItem
                            icon={
                                <Clock
                                    size={17}
                                />
                            }
                            label="Expiry Date"
                            value={
                                notice.expiryDate
                                    ? formatDate(
                                        notice.expiryDate
                                    )
                                    : "No expiry"
                            }
                        />


                        <InfoItem
                            icon={
                                <Tag
                                    size={17}
                                />
                            }
                            label="Slug"
                            value={
                                notice.slug ||
                                "-"
                            }
                        />


                        {/* Attachment */}

                        {notice.attachment && (

                            <div className="
                                mt-6
                                border-t
                                border-slate-200
                                pt-6
                            ">

                                <p className="
                                    text-xs
                                    font-semibold
                                    uppercase
                                    tracking-wide
                                    text-slate-400
                                ">
                                    Attachment
                                </p>


                                <a
                                    href={
                                        notice.attachment
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        mt-3
                                        flex
                                        items-center
                                        justify-between
                                        gap-3
                                        rounded-xl
                                        border
                                        border-slate-200
                                        bg-white
                                        p-3
                                        text-sm
                                        font-semibold
                                        text-[#0D3B8E]
                                        hover:bg-blue-50
                                    "
                                >

                                    <span className="
                                        flex
                                        items-center
                                        gap-2
                                    ">

                                        <FileText
                                            size={17}
                                        />

                                        View Attachment

                                    </span>


                                    <ExternalLink
                                        size={15}
                                    />

                                </a>

                            </div>

                        )}

                    </aside>

                </div>

            </div>

        </div>

    );

}


// =====================================================
// Info Item
// =====================================================

function InfoItem({
    icon,
    label,
    value,
}) {

    return (

        <div className="
            mb-5
            last:mb-0
        ">

            <div className="
                flex
                items-center
                gap-2
                text-xs
                font-semibold
                uppercase
                tracking-wide
                text-slate-400
            ">

                {icon}

                {label}

            </div>


            <p className="
                mt-2
                break-words
                text-sm
                font-semibold
                text-slate-700
            ">

                {value}

            </p>

        </div>

    );

}


// =====================================================
// Date
// =====================================================

function formatDate(
    value
) {

    if (!value)
        return "Not specified";

    const date =
        new Date(value);

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {
        return "Not specified";
    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }
    );

}