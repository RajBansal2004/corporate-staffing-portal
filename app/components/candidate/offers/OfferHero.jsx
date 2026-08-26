"use client";

import {
    BriefcaseBusiness,
    Clock3,
    CheckCircle2,
    XCircle,
} from "lucide-react";

export default function OfferHero({ stats }) {
    return (
        <div className="relative">
            {/* Short, Wide Blue Banner */}
            <div
                className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    sm:rounded-3xl
                    bg-gradient-to-r
                    from-[#072352]
                    via-[#0D3B8E]
                    to-[#1651B5]
                    px-5
                    pt-4.5
                    pb-11
                    sm:px-7
                    sm:pt-5
                    sm:pb-12
                    lg:px-8
                    lg:pt-5
                    lg:pb-13
                    text-white
                    shadow-xl
                "
            >
                {/* Subtle Ambient Decorative Glows */}
                <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                <div className="absolute right-48 -bottom-10 h-44 w-44 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />

                {/* Subtle Wave Vector Trace */}
                <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-10 overflow-hidden">
                    <svg viewBox="0 0 500 200" fill="none" className="w-full h-full object-cover">
                        <path d="M0 120 C150 40 320 180 500 60 L500 200 L0 200 Z" fill="white" />
                    </svg>
                </div>

                {/* Banner Content Layout: Left Copy + Right Current Status */}
                <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    {/* Left: Banner Copy */}
                    <div className="max-w-xl">
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                bg-white/15
                                border
                                border-white/20
                                px-2.5
                                py-0.5
                                text-[11px]
                                sm:text-xs
                                font-medium
                                text-white
                                backdrop-blur-sm
                                shadow-2xs
                            "
                        >
                            📄 Offer Portal
                        </span>

                        <h1 className="mt-1.5 text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-tight leading-tight">
                            My Job Offers
                        </h1>

                        <p className="mt-1 text-blue-100/90 text-xs sm:text-[12.5px] leading-snug">
                            Track all your job offers, review offer letters, accept or reject offers, and stay updated with your joining process.
                        </p>
                    </div>

                    {/* Right: Current Status Card */}
                    <div
                        className="
                            shrink-0
                            rounded-2xl
                            border
                            border-white/15
                            bg-white/10
                            px-4.5
                            py-3.5
                            sm:px-5
                            sm:py-4
                            backdrop-blur-md
                            shadow-inner
                            min-w-[180px]
                        "
                    >
                        <p className="text-[11px] sm:text-xs font-medium text-blue-100/90 leading-tight">
                            Current Status
                        </p>

                        <div className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none">
                            {stats?.pending || 0}
                        </div>

                        <p className="mt-1 text-[10.5px] sm:text-[11px] font-medium text-blue-200/90 leading-tight">
                            Offer(s) Awaiting Action
                        </p>
                    </div>
                </div>
            </div>

            {/* 4 Small Floating Compact Statistic Cards Row (Overlapping Banner Edge) */}
            <div className="relative z-20 -mt-7 sm:-mt-8 px-3 sm:px-5 lg:px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4.5">
                    <MiniCard
                        title="Total Offers"
                        value={stats?.total || 0}
                        subtitle="Received"
                        icon={BriefcaseBusiness}
                    />

                    <MiniCard
                        title="Pending"
                        value={stats?.pending || 0}
                        subtitle="Awaiting Action"
                        icon={Clock3}
                    />

                    <MiniCard
                        title="Accepted"
                        value={stats?.accepted || 0}
                        subtitle="Confirmed"
                        icon={CheckCircle2}
                    />

                    <MiniCard
                        title="Rejected"
                        value={stats?.rejected || 0}
                        subtitle="Declined"
                        icon={XCircle}
                    />
                </div>
            </div>
        </div>
    );
}

function MiniCard({ title, value, subtitle, icon: Icon }) {
    return (
        <div
            className="
                bg-white
                rounded-2xl
                p-3
                sm:p-3.5
                border
                border-slate-100
                shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                hover:shadow-[0_8px_30px_rgba(13,59,142,0.10)]
                hover:-translate-y-0.5
                transition-all
                duration-200
                flex
                items-center
                gap-3
                min-h-[80px]
                sm:min-h-[86px]
            "
        >
            <div className="w-9 h-9 sm:w-9.5 sm:h-9.5 rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] flex items-center justify-center shrink-0 shadow-2xs">
                <Icon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] text-[#0D3B8E]" />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate leading-none">
                    {title}
                </p>

                <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-800 tracking-tight leading-tight">
                    {value}
                </h3>

                <p className="text-[10.5px] sm:text-[11px] font-medium text-slate-400 truncate leading-none mt-0.5">
                    {subtitle}
                </p>
            </div>
        </div>
    );
}