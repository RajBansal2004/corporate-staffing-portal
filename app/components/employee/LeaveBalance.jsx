"use client";

import Link from "next/link";

export default function LeaveBalance({

    leave,

    loading

}) {

    if (loading) {

        return (

            <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">

                <div className="h-6 w-40 bg-gray-200 rounded animate-pulse"></div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

                    {[1, 2, 3, 4].map((item) => (

                        <div
                            key={item}
                            className="border border-[#E5EAF3] rounded-xl p-4 animate-pulse"
                        >

                            <div className="h-3 bg-gray-200 rounded"></div>

                            <div className="h-8 bg-gray-300 rounded mt-4"></div>

                            <div className="h-3 bg-gray-200 rounded mt-4"></div>

                        </div>

                    ))}

                </div>

            </div>

        );

    }

    const leaveCards = [

        {
            title: "Casual Leave",
            value: leave?.casual ?? 0,
        },

        {
            title: "Sick Leave",
            value: leave?.sick ?? 0,
        },

        {
            title: "Earned Leave",
            value: leave?.earned ?? 0,
        },

        {
            title: "Emergency Leave",
            value: leave?.emergency ?? 0,
        },

    ];

    return (

        <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">

            <div className="flex items-center justify-between mb-5">

                <h3 className="font-bold text-[#0B2A66]">

                    Leave Balance

                </h3>

                <Link
                    href="/employee/leaves"
                    className="text-sm text-[#0A4BAF] font-medium hover:underline"
                >

                    View Details

                </Link>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                {leaveCards.map((item) => (

                    <div
                        key={item.title}
                        className="
                            border
                            border-[#E5EAF3]
                            rounded-xl
                            p-4
                            text-center
                            hover:shadow-md
                            transition
                        "
                    >

                        <p className="text-xs text-gray-500">

                            {item.title}

                        </p>

                        <h3 className="text-3xl font-bold text-[#0B2A66] mt-2">

                            {item.value}

                        </h3>

                        <p className="text-xs text-gray-400">

                            Days

                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}