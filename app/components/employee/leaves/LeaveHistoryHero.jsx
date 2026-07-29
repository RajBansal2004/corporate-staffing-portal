"use client";

import Link from "next/link";

import {
    History,
    ArrowLeft,
    CalendarDays,
} from "lucide-react";

export default function LeaveHistoryHero({

    total = 0,

}) {

    return (

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-blue-700 to-cyan-700 shadow-xl">

            <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

            <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"></div>

            <div className="relative flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm text-white">

                        <History size={16} />

                        Leave History

                    </div>

                    <h1 className="mt-5 text-4xl font-bold text-white">

                        My Leave Records

                    </h1>

                    <p className="mt-3 max-w-2xl text-blue-100">

                        View every leave request submitted throughout your employment, including approval status, duration and supporting documents.

                    </p>

                    <div className="mt-6 flex items-center gap-3 text-blue-100">

                        <CalendarDays size={18} />

                        Total Records :

                        <span className="font-bold text-white">

                            {total}

                        </span>

                    </div>

                </div>

                <div className="flex gap-3">

                    <Link

                        href="/employee/leaves"

                        className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:-translate-y-1"

                    >

                        <ArrowLeft size={18} />

                        Back Dashboard

                    </Link>

                </div>

            </div>

        </div>

    );

}