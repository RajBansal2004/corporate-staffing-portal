"use client";

import {
    Megaphone,
    Calendar,
    FileText,
    ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";

const noticeColors = [
    {
        icon: Megaphone,
        bg: "bg-purple-50",
        border: "border-purple-100",
        color: "text-purple-600",
    },
    {
        icon: Calendar,
        bg: "bg-emerald-50",
        border: "border-emerald-100",
        color: "text-emerald-600",
    },
    {
        icon: FileText,
        bg: "bg-orange-50",
        border: "border-orange-100",
        color: "text-orange-500",
    },
];

export default function LatestNoticeCard({
    notices = [],
    loading,
}) {
    const router = useRouter();
    // =====================================================
    // Support New Dashboard Structure
    // =====================================================

    const noticeList = Array.isArray(notices)
        ? notices
        : Array.isArray(notices?.latest)
            ? notices.latest
            : [];


    // =====================================================
    // Loading
    // =====================================================

    if (loading) {

        return (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs animate-pulse h-full">

                <div className="flex items-center justify-between mb-5">

                    <div>

                        <div className="h-5 w-44 bg-slate-200 rounded" />

                        <div className="h-3 w-56 bg-slate-100 rounded mt-2" />

                    </div>

                    <div className="h-4 w-16 bg-slate-200 rounded" />

                </div>


                <div className="space-y-3 mt-4">

                    {[1, 2, 3].map((item) => (

                        <div
                            key={item}
                            className="
                                flex
                                items-center
                                gap-3.5
                                p-3
                                rounded-xl
                                border
                                border-slate-100
                                bg-slate-50/50
                            "
                        >

                            <div className="h-10 w-10 rounded-xl bg-slate-200 shrink-0" />

                            <div className="flex-1 min-w-0">

                                <div className="h-4 bg-slate-200 rounded w-2/3" />

                                <div className="h-3 bg-slate-100 rounded w-1/3 mt-2" />

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        );

    }


    // =====================================================
    // Render
    // =====================================================

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-5
                sm:p-6
                shadow-xs
                h-full
                flex
                flex-col
                justify-between
            "
        >

            <div>

                {/* =================================================
                    Header
                ================================================= */}

                <div className="flex items-center justify-between mb-5">

                    <div className="flex items-center gap-3">

                        <div
                            className="
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-xl
                                bg-[#EEF4FF]
                                border
                                border-[#0D3B8E]/15
                                text-[#0D3B8E]
                                shrink-0
                                shadow-2xs
                            "
                        >

                            <Megaphone
                                size={20}
                                className="text-[#0D3B8E]"
                            />

                        </div>


                        <div>

                            <h2
                                className="
                                    text-lg
                                    font-bold
                                    text-slate-900
                                    tracking-tight
                                    leading-tight
                                "
                            >
                                Latest HR Notices
                            </h2>

                            <p
                                className="
                                    text-xs
                                    text-slate-500
                                    font-medium
                                    mt-0.5
                                "
                            >
                                Recent company announcements
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        onClick={() => router.push("/employee/notifications")}
                        className="
        text-xs
        sm:text-sm
        font-semibold
        text-[#0D3B8E]
        hover:text-[#092B6B]
        hover:underline
        transition-colors
    "
                    >
                        View All
                    </button>

                </div>


                {/* =================================================
                    Notices
                ================================================= */}

                <div className="space-y-3">

                    {noticeList.length === 0 ? (

                        <div
                            className="
                                text-center
                                py-10
                                text-slate-500
                                text-sm
                                font-medium
                            "
                        >
                            No notices available.
                        </div>

                    ) : (

                        noticeList.map(
                            (notice, index) => {

                                const style =
                                    noticeColors[
                                    index %
                                    noticeColors.length
                                    ];

                                const Icon =
                                    style.icon;


                                const subtitle =
                                    notice.publishDate

                                        ? `HR Department • ${new Date(
                                            notice.publishDate
                                        ).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}`

                                        : "HR Department";


                                return (

                                    <div
                                        key={notice._id || index}
                                        onClick={() => {
                                            if (!notice._id) return;

                                            router.push(
                                                `/employee/notifications?noticeId=${notice._id}`
                                            );
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (
                                                e.key === "Enter" ||
                                                e.key === " "
                                            ) {
                                                e.preventDefault();

                                                if (!notice._id) return;

                                                router.push(
                                                    `/employee/notifications?noticeId=${notice._id}`
                                                );
                                            }
                                        }}
                                        className="
        group
        flex
        items-center
        justify-between
        p-3.5
        rounded-xl
        border
        border-slate-100
        bg-slate-50/40
        hover:bg-[#EEF4FF]/50
        hover:border-blue-200
        transition-all
        duration-200
        cursor-pointer
    "
                                    >

                                        <div
                                            className="
                                                flex
                                                items-center
                                                gap-3.5
                                                min-w-0
                                            "
                                        >

                                            <div
                                                className={`
                                                    flex
                                                    h-10
                                                    w-10
                                                    items-center
                                                    justify-center
                                                    rounded-xl
                                                    border
                                                    ${style.bg}
                                                    ${style.border}
                                                    ${style.color}
                                                    shrink-0
                                                    shadow-2xs
                                                    group-hover:scale-105
                                                    transition-transform
                                                    duration-200
                                                `}
                                            >

                                                <Icon
                                                    size={19}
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
                                                        text-sm
                                                        font-bold
                                                        text-slate-800
                                                        group-hover:text-[#0D3B8E]
                                                        transition-colors
                                                        truncate
                                                    "
                                                >
                                                    {
                                                        notice.title
                                                    }
                                                </h3>


                                                <p
                                                    className="
                                                        text-xs
                                                        text-slate-500
                                                        font-medium
                                                        mt-0.5
                                                        truncate
                                                    "
                                                >
                                                    {
                                                        subtitle
                                                    }
                                                </p>

                                            </div>

                                        </div>


                                        <ChevronRight
                                            size={18}
                                            className="
                                                text-slate-400
                                                group-hover:text-[#0D3B8E]
                                                group-hover:translate-x-1
                                                transition-all
                                                shrink-0
                                                ml-2
                                            "
                                        />

                                    </div>

                                );

                            }
                        )

                    )}

                </div>

            </div>

        </div>

    );

}