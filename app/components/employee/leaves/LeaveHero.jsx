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

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                {/* Left */}

                <div className="flex-1">

                    <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">

                        Leave Management
                    </span>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">

                        Welcome back,

                        <span className="text-blue-600">

                            {" "}

                            {employee?.user?.name || "Employee"}

                        </span>

                    </h1>

                    <p className="mt-3 max-w-2xl text-slate-500 leading-7">

                        Manage leave applications, monitor approvals,
                        check available leave balance and access your
                        complete leave history from one place.

                    </p>

                    <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">

                        <CalendarDays size={18} />

                        {today}

                    </div>

                </div>

                {/* Right */}

                <div className="flex flex-col gap-5 lg:w-[340px]">

                    <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">

                        <div className="flex items-center gap-5">

                            <div className="rounded-2xl bg-blue-600 p-4 text-white">

                                <Plane size={24} />

                            </div>

                            <div>

                                <p className="text-sm font-medium text-slate-500">

                                    Available Leave

                                </p>

                                <h2 className="mt-1 text-4xl font-bold text-slate-900">

                                    {balance}

                                    <span className="ml-2 text-lg font-medium text-slate-500">

                                        Days

                                    </span>

                                </h2>

                            </div>

                        </div>

                    </div>

                    <Link
                        href="/employee/leaves/apply"
                        className="inline-flex items-center justify-center gap-3 rounded-2xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
                    >

                        <Plus size={20} />

                        Apply Leave

                        <ArrowRight size={18} />

                    </Link>

                </div>

            </div>

        </div>

    );

}