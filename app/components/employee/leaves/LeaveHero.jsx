"use client";

import Link from "next/link";
import {
    CalendarDays,
    Plus,
    Plane,
    ArrowRight,
} from "lucide-react";

export default function LeaveHero({
    employee,
    balance = 0,
}) {
    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#071A45] via-[#123E91] to-[#1F5ED8] p-6 sm:p-7 lg:p-8 text-white shadow-xl shadow-[#071A45]/10">
            {/* Ambient Lighting & Glow Accents */}
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute right-40 -bottom-10 h-48 w-48 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />

            {/* Subtle Curved Wave Vector Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
                <svg
                    viewBox="0 0 1000 240"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-full opacity-30"
                >
                    <path
                        d="M0,80 C200,160 380,30 600,120 C820,210 920,40 1000,90 L1000,240 L0,240 Z"
                        fill="url(#leave-wave-1)"
                    />
                    <defs>
                        <linearGradient id="leave-wave-1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0B3785" stopOpacity="0.4" />
                            <stop offset="50%" stopColor="#1E67DC" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#1250B8" stopOpacity="0.3" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                {/* Left: Info, Title, Description, Date */}
                <div className="flex-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-semibold text-blue-100 shadow-xs">
                        Leave Management
                    </span>

                    <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                        Welcome back,
                        <span className="text-blue-200">
                            {" "}
                            {employee?.user?.name || "Employee"}
                        </span>
                    </h1>

                    <p className="mt-2 max-w-2xl text-xs sm:text-sm text-blue-100/90 font-medium leading-relaxed">
                        Manage leave applications, monitor approvals, check available leave balance and access your complete leave history from one place.
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-blue-100 bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full shadow-2xs">
                        <CalendarDays size={14} className="text-blue-200" />
                        <span>{today}</span>
                    </div>
                </div>

                {/* Right: Available Leave panel and Apply Leave button */}
                <div className="flex flex-col gap-3 w-full lg:w-[320px] shrink-0">
                    <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-4 sm:p-4.5 shadow-xs">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#123E91] shadow-xs">
                                <Plane size={22} />
                            </div>

                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                                    Available Leave
                                </p>

                                <h2 className="mt-0.5 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                                    {balance}
                                    <span className="ml-1 text-xs sm:text-sm font-semibold text-blue-200">
                                        Days
                                    </span>
                                </h2>
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/employee/leaves/apply"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-blue-50 active:scale-[0.98] px-5 py-3 text-sm font-bold text-[#123E91] shadow-md hover:shadow-lg transition-all duration-200"
                    >
                        <Plus size={18} />
                        Apply Leave
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}