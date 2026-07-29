"use client";

import {

    BriefcaseBusiness,
    Clock3,
    CheckCircle2,
    XCircle,
    Sparkles

} from "lucide-react";

export default function OfferHero({ stats }) {

    const cards = [

        {
            title: "Total Offers",
            value: stats?.total || 0,
            icon: BriefcaseBusiness,
            bg: "bg-blue-500"
        },

        {
            title: "Pending",
            value: stats?.pending || 0,
            icon: Clock3,
            bg: "bg-amber-500"
        },

        {
            title: "Accepted",
            value: stats?.accepted || 0,
            icon: CheckCircle2,
            bg: "bg-green-500"
        },

        {
            title: "Rejected",
            value: stats?.rejected || 0,
            icon: XCircle,
            bg: "bg-red-500"
        }

    ];

    return (

        <div
            className="
                relative
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-blue-700
                via-blue-600
                to-indigo-700
                p-8
                text-white
                shadow-xl
            "
        >

            {/* Decorative Blur */}

            <div
                className="
                    absolute
                    -top-24
                    -right-24
                    h-72
                    w-72
                    rounded-full
                    bg-white/10
                    blur-3xl
                "
            />

            <div
                className="
                    absolute
                    -bottom-20
                    left-0
                    h-52
                    w-52
                    rounded-full
                    bg-cyan-400/20
                    blur-3xl
                "
            />

            <div className="relative z-10">

                {/* Header */}

                <div
                    className="
                        flex
                        flex-col
                        gap-5
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                    "
                >

                    <div>

                        <div
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-white/10
                                px-4
                                py-2
                                backdrop-blur
                            "
                        >

                            <Sparkles size={18} />

                            <span
                                className="
                                    text-sm
                                    font-medium
                                "
                            >

                                Candidate Dashboard

                            </span>

                        </div>

                        <h1
                            className="
                                mt-5
                                text-4xl
                                font-bold
                            "
                        >

                            My Job Offers

                        </h1>

                        <p
                            className="
                                mt-3
                                max-w-2xl
                                text-blue-100
                                leading-7
                            "
                        >

                            Track all your job offers, review offer
                            letters, accept or reject offers, and
                            stay updated with your joining process.

                        </p>

                    </div>

                    <div
                        className="
                            rounded-2xl
                            bg-white/10
                            px-6
                            py-5
                            backdrop-blur
                        "
                    >

                        <div
                            className="
                                text-sm
                                text-blue-100
                            "
                        >

                            Current Status

                        </div>

                        <div
                            className="
                                mt-2
                                text-3xl
                                font-bold
                            "
                        >

                            {stats?.pending || 0}

                        </div>

                        <div
                            className="
                                mt-2
                                text-sm
                                text-blue-100
                            "
                        >

                            Offer(s) Awaiting Action

                        </div>

                    </div>

                </div>

                {/* Statistics */}

                <div
                    className="
                        mt-10
                        grid
                        gap-5
                        sm:grid-cols-2
                        xl:grid-cols-4
                    "
                >

                    {

                        cards.map((item) => {

                            const Icon = item.icon;

                            return (

                                <div

                                    key={item.title}

                                    className="
                                        rounded-2xl
                                        border
                                        border-white/10
                                        bg-white/10
                                        p-5
                                        backdrop-blur
                                        transition
                                        duration-300
                                        hover:bg-white/20
                                    "

                                >

                                    <div
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                        "
                                    >

                                        <div>

                                            <p
                                                className="
                                                    text-sm
                                                    text-blue-100
                                                "
                                            >

                                                {item.title}

                                            </p>

                                            <h2
                                                className="
                                                    mt-3
                                                    text-3xl
                                                    font-bold
                                                "
                                            >

                                                {item.value}

                                            </h2>

                                        </div>

                                        <div
                                            className={`
                                                ${item.bg}
                                                rounded-2xl
                                                p-4
                                                shadow-lg
                                            `}
                                        >

                                            <Icon size={26} />

                                        </div>

                                    </div>

                                </div>

                            );

                        })

                    }

                </div>

            </div>

        </div>

    );

}