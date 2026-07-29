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

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Left */}

                <div>

                    <h1 className="text-2xl font-bold text-slate-800">

                        My Attendance

                    </h1>

                    <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">

                        <CalendarDays size={15} />

                        {todayDate}

                    </div>

                    <p className="text-sm text-slate-500 mt-3">

                        Track your attendance, check-in and working hours.

                    </p>

                </div>

                {/* Right */}

                <div className="flex flex-wrap items-center gap-3">

                    <div className="rounded-xl bg-green-50 px-4 py-3 min-w-[110px]">

                        <p className="text-xs text-slate-500">

                            Status

                        </p>

                        <p className="font-semibold text-green-600">

                            {today?.status || "Absent"}

                        </p>

                    </div>

                    <div className="rounded-xl bg-blue-50 px-4 py-3 min-w-[110px]">

                        <p className="text-xs text-slate-500">

                            Check In

                        </p>

                        <p className="font-semibold">

                            {formatTime(today?.checkIn)}

                        </p>

                    </div>

                    <div className="rounded-xl bg-orange-50 px-4 py-3 min-w-[110px]">

                        <p className="text-xs text-slate-500">

                            Hours

                        </p>

                        <p className="font-semibold">

                            {today?.totalHours || 0} hrs

                        </p>

                    </div>

                    {!today && (

                        <button
                            onClick={onCheckIn}
                            disabled={submitting}
                            className="h-11 px-5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium flex items-center gap-2 transition"
                        >
                            <LogIn size={18} />
                            Check In
                        </button>

                    )}

                    {today && !today.checkOut && (

                        <button
                            onClick={onCheckOut}
                            disabled={submitting}
                            className="h-11 px-5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium flex items-center gap-2 transition"
                        >
                            <LogOut size={18} />
                            Check Out
                        </button>

                    )}

                    {today?.checkOut && (

                        <div className="h-11 px-5 rounded-xl bg-green-100 text-green-700 flex items-center gap-2 font-medium">

                            <CheckCircle2 size={18} />

                            Completed

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}