"use client";

import Link from "next/link";

import {

    CalendarClock,

    Clock3,

    CheckCircle2,

    ArrowRight,

} from "lucide-react";

export default function LeaveDashboardHero() {

    return (

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-700 shadow-2xl">

            <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl"></div>

            <div className="relative flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-white">

                        <CalendarClock size={18} />

                        Leave Management

                    </div>

                    <h1 className="mt-5 text-4xl font-bold text-white">

                        Admin Leave Dashboard

                    </h1>

                    <p className="mt-4 max-w-2xl text-blue-100">

                        Monitor employee leave requests, approve pending applications,
                        review analytics and maintain leave records from one place.

                    </p>

                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                    <QuickCard

                        title="Pending"

                        value="18"

                        icon={<Clock3 size={22} />}

                    />

                    <QuickCard

                        title="Approved Today"

                        value="12"

                        icon={<CheckCircle2 size={22} />}

                    />

                </div>

            </div>

        </div>

    );

}

function QuickCard({

    title,

    value,

    icon,

}) {

    return (

        <div className="rounded-2xl bg-white/15 p-5 backdrop-blur-md">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-blue-100">

                        {title}

                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-white">

                        {value}

                    </h2>

                </div>

                <div className="rounded-xl bg-white/20 p-3 text-white">

                    {icon}

                </div>

            </div>

        </div>

    );

}