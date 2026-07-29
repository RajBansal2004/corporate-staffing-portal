"use client";

import {
    Calendar,
    ShieldAlert,
    HeartPulse,
    Briefcase,
    ChevronRight,
} from "lucide-react";

const icons = [
    Calendar,
    ShieldAlert,
    HeartPulse,
    Briefcase,
];

export default function LatestNoticeCard({

    notices = [],

    loading

}) {

    if (loading) {

        return (

            <div className="bg-white border border-[#E6EBF5] rounded-2xl p-5 animate-pulse">

                <div className="h-6 w-52 bg-gray-200 rounded"></div>

                <div className="space-y-4 mt-6">

                    {[1, 2, 3, 4].map((item) => (

                        <div
                            key={item}
                            className="flex items-center gap-3"
                        >

                            <div className="h-11 w-11 rounded-xl bg-gray-200"></div>

                            <div className="flex-1">

                                <div className="h-4 bg-gray-200 rounded w-3/4"></div>

                                <div className="h-3 bg-gray-100 rounded w-1/3 mt-2"></div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        );

    }

    return (

        <div
            className="
            bg-white
            border
            border-[#E6EBF5]
            rounded-2xl
            p-5
            shadow-[0_8px_30px_rgb(0,0,0,0.04)]
            h-full
            "
        >

            <div className="flex items-center justify-between mb-5">

                <div>

                    <h3 className="text-[18px] font-bold text-[#0B2A66]">

                        Latest HR Notices

                    </h3>

                    <p className="text-xs text-gray-500 mt-1">

                        Recent company announcements

                    </p>

                </div>

                <button
                    className="
                    text-[#0A4BAF]
                    text-sm
                    font-semibold
                    hover:text-[#083B89]
                    transition
                    "
                >

                    View All

                </button>

            </div>

            <div className="space-y-3">

                {

                    notices.length === 0 ? (

                        <div className="text-center py-10 text-gray-500">

                            No notices available.

                        </div>

                    ) :

                        notices.map((notice, index) => {

                            const Icon = icons[index % icons.length];

                            return (

                                <div

                                    key={notice._id || index}

                                    className="
                                    group
                                    flex
                                    items-center
                                    justify-between
                                    p-3
                                    rounded-xl
                                    border
                                    border-transparent
                                    hover:border-[#DCE5F5]
                                    hover:bg-[#F8FAFF]
                                    transition-all
                                    duration-300
                                    cursor-pointer
                                    "

                                >

                                    <div className="flex items-center gap-3">

                                        <div
                                            className="
                                            h-11
                                            w-11
                                            rounded-xl
                                            bg-[#EEF4FF]
                                            flex
                                            items-center
                                            justify-center
                                            shadow-sm
                                            "
                                        >

                                            <Icon
                                                size={18}
                                                className="text-[#0A4BAF]"
                                            />

                                        </div>

                                        <div>

                                            <h4 className="text-sm font-semibold text-[#111827]">

                                                {notice.title}

                                            </h4>

                                            <p className="text-xs text-gray-500 mt-1">

                                                {

                                                    new Date(

                                                        notice.publishDate

                                                    ).toLocaleDateString(

                                                        "en-IN",

                                                        {

                                                            day: "2-digit",

                                                            month: "short",

                                                            year: "numeric"

                                                        }

                                                    )

                                                }

                                            </p>

                                        </div>

                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="
                                        text-gray-400
                                        opacity-0
                                        group-hover:opacity-100
                                        group-hover:translate-x-1
                                        transition-all
                                        "
                                    />

                                </div>

                            );

                        })

                }

            </div>

        </div>

    );

}