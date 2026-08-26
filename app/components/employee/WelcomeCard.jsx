"use client";

import {
    FileText,
    CalendarDays,
    Fingerprint,
    Wallet,
    IdCard,
} from "lucide-react";

export default function WelcomeCard({
    employee,
    dashboard,
    loading
}) {
    if (loading) {
        return (
            <div className="space-y-6 animate-pulse">
                {/* Banner Skeleton */}
                <div className="h-44 sm:h-48 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-slate-200 to-slate-300" />

                {/* 4 Stat Cards Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {[1, 2, 3, 4].map((item) => (
                        <div
                            key={item}
                            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
                        >
                            <div className="flex items-start justify-between">
                                <div className="h-11 w-11 rounded-xl bg-slate-200" />
                                <div className="h-4 w-20 bg-slate-200 rounded" />
                            </div>
                            <div className="h-7 w-16 bg-slate-300 rounded mt-4" />
                            <div className="h-3 w-24 bg-slate-100 rounded mt-3" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const stats = [
        {
            title: "HR Notices",
            value: dashboard?.notices?.unread ?? 0,
            sub: "Unread",
            icon: FileText,
            iconBg: "bg-purple-50",
            iconBorder: "border-purple-100",
            iconColor: "text-purple-600",
            dotColor: "bg-purple-600",
            hoverBorder: "hover:border-purple-200",
        },
        {
            title: "Approved Leave",
            value: dashboard?.leave?.approved ?? 0,
            sub: "Approved",
            icon: CalendarDays,
            iconBg: "bg-orange-50",
            iconBorder: "border-orange-100",
            iconColor: "text-orange-500",
            dotColor: "bg-orange-500",
            hoverBorder: "hover:border-orange-200",
        },
        {
            title: "Attendance",
            value: dashboard?.attendance?.today ?? "Absent",
            sub: dashboard?.attendance?.totalHours
                ? `${dashboard.attendance.totalHours} Hours`
                : "Today",
            icon: Fingerprint,
            iconBg: "bg-emerald-50",
            iconBorder: "border-emerald-100",
            iconColor: "text-emerald-600",
            dotColor: "bg-emerald-600",
            hoverBorder: "hover:border-emerald-200",
        },
        {
            title: "Payroll",
            value: dashboard?.payroll?.latestSalary
                ? `₹${dashboard.payroll.latestSalary.toLocaleString()}`
                : "-",
            sub: dashboard?.payroll?.month ?? "No Data",
            icon: Wallet,
            iconBg: "bg-teal-50",
            iconBorder: "border-teal-100",
            iconColor: "text-teal-600",
            dotColor: "bg-slate-400",
            hoverBorder: "hover:border-teal-200",
        },
    ];

    const employeeName = employee?.user?.name || "test user";
    const designation = employee?.designation || "Executive";
    const department = employee?.department || "HR";
    const employeeCode = employee?.employeeCode || "EMP001";

    return (
        <div className="space-y-6">
            {/* ========================================================================= */}
            {/* 1. PREMIUM DEEP BLUE GRADIENT WELCOME BANNER                              */}
            {/* ========================================================================= */}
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
                    p-6
                    sm:p-8
                    lg:p-9
                    text-white
                    shadow-xl
                    shadow-[#072352]/10
                "
            >
                {/* Decorative Subtle Glowing Circles */}
                <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                <div className="absolute right-40 -bottom-10 h-48 w-48 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />

                {/* Subtle Curved Wave Vector Background Layers */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
                    <svg
                        viewBox="0 0 1000 240"
                        fill="none"
                        preserveAspectRatio="none"
                        className="w-full h-full opacity-35"
                    >
                        <path
                            d="M0,80 C200,160 380,30 600,120 C820,210 920,40 1000,90 L1000,240 L0,240 Z"
                            fill="url(#wave-gradient-1)"
                        />
                        <path
                            d="M0,140 C280,60 520,200 760,110 C900,60 960,130 1000,110 L1000,240 L0,240 Z"
                            fill="url(#wave-gradient-2)"
                            fillOpacity="0.5"
                        />
                        <defs>
                            <linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#0B3785" stopOpacity="0.4" />
                                <stop offset="50%" stopColor="#1E67DC" stopOpacity="0.7" />
                                <stop offset="100%" stopColor="#1250B8" stopOpacity="0.3" />
                            </linearGradient>
                            <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#072352" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#1651B5" stopOpacity="0.8" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Right Side: Stylized Modern Workspace / Office Vector Illustration */}
                <div className="hidden md:block absolute right-4 lg:right-8 bottom-0 w-[240px] lg:w-[320px] xl:w-[360px] h-[170px] lg:h-[200px] pointer-events-none select-none">
                    <svg
                        viewBox="0 0 380 220"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                    >
                        {/* Floor Shadow */}
                        <ellipse cx="230" cy="205" rx="140" ry="10" fill="#05193B" fillOpacity="0.3" />

                        {/* Desk Top */}
                        <path
                            d="M70 145 L290 145 L275 153 L85 153 Z"
                            fill="#0A2C68"
                        />
                        <rect x="75" y="142" width="210" height="7" rx="2" fill="#E2E8F0" fillOpacity="0.95" />

                        {/* Desk Legs */}
                        <rect x="90" y="149" width="5" height="56" rx="1" fill="#082352" />
                        <rect x="270" y="149" width="5" height="56" rx="1" fill="#082352" />
                        <line x1="90" y1="180" x2="275" y2="180" stroke="#082352" strokeWidth="3" />

                        {/* Ergonomic Office Chair */}
                        {/* Chair Backrest */}
                        <rect x="200" y="80" width="40" height="56" rx="8" fill="#2563EB" />
                        <rect x="205" y="85" width="30" height="46" rx="5" fill="#1D4ED8" />
                        {/* Chair Seat */}
                        <path d="M190 136 C190 136 195 148 245 148 C255 148 260 136 260 136 Z" fill="#1E40AF" />
                        <rect x="192" y="134" width="66" height="8" rx="3" fill="#2563EB" />
                        {/* Chair Armrests */}
                        <path d="M192 110 L188 126 L196 126" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
                        <path d="M258 110 L262 126 L254 126" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
                        {/* Chair Stand / Wheels */}
                        <rect x="223" y="144" width="5" height="42" fill="#0F172A" />
                        <ellipse cx="225" cy="186" rx="22" ry="5" fill="#0F172A" />
                        <circle cx="205" cy="189" r="3" fill="#334155" />
                        <circle cx="225" cy="190" r="3" fill="#334155" />
                        <circle cx="245" cy="189" r="3" fill="#334155" />

                        {/* Laptop on Desk */}
                        {/* Screen */}
                        <rect x="110" y="98" width="56" height="38" rx="3" fill="#0F172A" />
                        <rect x="113" y="101" width="50" height="32" rx="1.5" fill="#EEF4FF" />
                        {/* Code lines trace on laptop */}
                        <rect x="118" y="107" width="22" height="2" rx="1" fill="#3B82F6" />
                        <rect x="118" y="112" width="34" height="2" rx="1" fill="#93C5FD" />
                        <rect x="118" y="117" width="28" height="2" rx="1" fill="#93C5FD" />
                        <rect x="118" y="122" width="16" height="2" rx="1" fill="#60A5FA" />
                        {/* Laptop Base */}
                        <path d="M104 138 L172 138 L166 142 L110 142 Z" fill="#94A3B8" />

                        {/* Coffee Mug */}
                        <rect x="178" y="128" width="10" height="14" rx="2" fill="#F8FAFC" />
                        <path d="M188 131 C192 131 192 139 188 139" stroke="#F8FAFC" strokeWidth="1.8" fill="none" />
                        <ellipse cx="183" cy="128" rx="5" ry="1.5" fill="#CBD5E1" />

                        {/* Potted Floor Plant (Right) */}
                        {/* Pot */}
                        <path d="M312 155 L332 155 L328 190 L316 190 Z" fill="#FFFFFF" />
                        <ellipse cx="322" cy="155" rx="10" ry="2.5" fill="#E2E8F0" />
                        {/* Plant Stem & Lush Green Leaves */}
                        <path d="M322 155 C322 130 318 100 310 82" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M322 155 C322 135 328 110 338 90" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
                        {/* Leaves */}
                        <ellipse cx="308" cy="80" rx="8" ry="14" transform="rotate(-25 308 80)" fill="#22C55E" />
                        <ellipse cx="338" cy="88" rx="8" ry="14" transform="rotate(25 338 88)" fill="#16A34A" />
                        <ellipse cx="316" cy="105" rx="7" ry="13" transform="rotate(-40 316 105)" fill="#4ADE80" />
                        <ellipse cx="330" cy="115" rx="7" ry="13" transform="rotate(35 330 115)" fill="#22C55E" />
                        <ellipse cx="310" cy="130" rx="6" ry="11" transform="rotate(-30 310 130)" fill="#15803D" />
                        <ellipse cx="334" cy="135" rx="6" ry="11" transform="rotate(28 334 135)" fill="#16A34A" />

                        {/* Small Desk Plant (Left) */}
                        <path d="M52 135 L62 135 L60 144 L54 144 Z" fill="#3B82F6" />
                        <path d="M57 135 C57 125 54 118 50 114" stroke="#16A34A" strokeWidth="1.5" />
                        <path d="M57 135 C57 127 60 120 64 116" stroke="#16A34A" strokeWidth="1.5" />
                        <ellipse cx="49" cy="113" rx="4" ry="7" transform="rotate(-30 49 113)" fill="#22C55E" />
                        <ellipse cx="64" cy="115" rx="4" ry="7" transform="rotate(30 64 115)" fill="#4ADE80" />
                    </svg>
                </div>

                {/* Left Content Area */}
                <div className="relative z-10 max-w-xl">
                    {/* Welcome Greeting */}
                    <p className="flex items-center gap-1.5 text-blue-100/90 text-xs sm:text-sm font-medium tracking-wide">
                        <span className="text-sm sm:text-base">👋</span>
                        <span>Welcome Back,</span>
                    </p>

                    {/* Employee Name */}
                    <h1 className="mt-1 text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight leading-tight">
                        {employeeName}
                    </h1>

                    {/* Designation & Department Pill */}
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                bg-white/15
                                backdrop-blur-sm
                                border
                                border-white/20
                                px-3.5
                                py-1
                                text-xs
                                font-semibold
                                text-white
                                shadow-xs
                            "
                        >
                            {designation} • {department}
                        </span>
                    </div>

                    {/* Employee Code */}
                    <div className="mt-3.5 flex items-center gap-2 text-xs sm:text-[13px] text-blue-100/90 font-medium">
                        <span>Employee Code :</span>
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-lg
                                bg-white/15
                                backdrop-blur-sm
                                border
                                border-white/20
                                px-2.5
                                py-1
                                text-xs
                                font-bold
                                text-white
                                tracking-wide
                                shadow-2xs
                            "
                        >
                            <IdCard size={14} className="text-blue-200" />
                            {employeeCode}
                        </span>
                    </div>
                </div>
            </div>

            {/* ========================================================================= */}
            {/* 2. 4 STATISTIC CARDS ROW (Matching Reference Layout & Hierarchy)          */}
            {/* ========================================================================= */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {stats.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={index}
                            className={`
                                group
                                relative
                                rounded-2xl
                                border
                                border-slate-200/80
                                bg-white
                                p-5
                                shadow-xs
                                transition-all
                                duration-200
                                ${item.hoverBorder}
                                hover:shadow-md
                            `}
                        >
                            <div className="flex items-start gap-3.5">
                                {/* Left Icon Container */}
                                <div
                                    className={`
                                        flex
                                        h-12
                                        w-12
                                        items-center
                                        justify-center
                                        rounded-xl
                                        border
                                        ${item.iconBg}
                                        ${item.iconBorder}
                                        ${item.iconColor}
                                        shrink-0
                                        shadow-2xs
                                        group-hover:scale-105
                                        transition-transform
                                        duration-200
                                    `}
                                >
                                    <Icon size={22} />
                                </div>

                                {/* Right Content */}
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                        {item.title}
                                    </p>

                                    <h2 className="mt-1 text-2xl sm:text-[26px] font-extrabold text-slate-900 tracking-tight leading-tight">
                                        {item.value}
                                    </h2>

                                    {/* Status Footer */}
                                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                        <span className={`h-2 w-2 rounded-full ${item.dotColor} shrink-0`} />
                                        <span className="truncate">{item.sub}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}