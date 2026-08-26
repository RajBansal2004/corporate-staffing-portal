"use client";

import {
    CalendarDays,
    Clock3,
    LogIn,
    LogOut,
    CheckCircle2,
} from "lucide-react";

export default function AttendanceHeader({
    today,
    submitting,
    onCheckIn,
    onCheckOut,
}) {
    const formatTime = (time) => {
        if (!time) return "--";
        return new Date(time).toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const todayDate = new Date().toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    return (
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#072352] via-[#0D3B8E] to-[#1651B5] p-6 sm:p-7 lg:p-8 text-white shadow-xl shadow-[#072352]/10">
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
                        fill="url(#attendance-wave-1)"
                    />
                    <defs>
                        <linearGradient id="attendance-wave-1" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0B3785" stopOpacity="0.4" />
                            <stop offset="50%" stopColor="#1E67DC" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#1250B8" stopOpacity="0.3" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="relative z-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                {/* Left: Title, Date & Subtitle */}
                <div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-semibold text-blue-100 mb-2.5 shadow-xs">
                        <CalendarDays size={13} className="text-blue-200" />
                        <span>{todayDate}</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        My Attendance
                    </h1>

                    <p className="mt-1 text-xs sm:text-sm text-blue-100/90 font-medium max-w-xl leading-relaxed">
                        Track your daily attendance, check-in time, and total working hours.
                    </p>
                </div>

                {/* Right: Glassmorphic Status boxes & Action button in single aligned horizontal row */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shrink-0">
                    {/* Status Box */}
                    <div className="h-[52px] rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 sm:px-4 flex flex-col justify-center min-w-[95px] sm:min-w-[105px] shadow-xs">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 leading-tight">
                            Status
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white flex items-center gap-1.5 leading-none">
                            <span
                                className={`h-2 w-2 rounded-full inline-block shrink-0 ${
                                    today?.status === "Present" ? "bg-emerald-400" : "bg-rose-400"
                                }`}
                            />
                            {today?.status || "Absent"}
                        </p>
                    </div>

                    {/* Check In Box */}
                    <div className="h-[52px] rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 sm:px-4 flex flex-col justify-center min-w-[95px] sm:min-w-[105px] shadow-xs">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 leading-tight">
                            Check In
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white leading-none">
                            {formatTime(today?.checkIn)}
                        </p>
                    </div>

                    {/* Hours Box */}
                    <div className="h-[52px] rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 px-3.5 sm:px-4 flex flex-col justify-center min-w-[95px] sm:min-w-[105px] shadow-xs">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200 leading-tight">
                            Hours
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white leading-none">
                            {today?.totalHours || 0} hrs
                        </p>
                    </div>

                    {/* Check In Button (Green) */}
                    {!today && (
                        <button
                            onClick={onCheckIn}
                            disabled={submitting}
                            className="h-[52px] px-5 sm:px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 whitespace-nowrap"
                        >
                            <LogIn size={17} />
                            {submitting ? "Checking In..." : "Check In"}
                        </button>
                    )}

                    {/* Check Out Button */}
                    {today && !today.checkOut && (
                        <button
                            onClick={onCheckOut}
                            disabled={submitting}
                            className="h-[52px] px-5 sm:px-6 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 whitespace-nowrap"
                        >
                            <LogOut size={17} />
                            {submitting ? "Checking Out..." : "Check Out"}
                        </button>
                    )}

                    {/* Completed Badge */}
                    {today?.checkOut && (
                        <div className="h-[52px] px-4 sm:px-5 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center gap-2 font-bold text-sm shadow-xs shrink-0 whitespace-nowrap">
                            <CheckCircle2 size={18} className="text-emerald-300" />
                            Completed
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}