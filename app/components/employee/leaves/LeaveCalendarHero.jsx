"use client";

import Link from "next/link";

import {

    CalendarDays,

    ArrowLeft,

} from "lucide-react";

export default function LeaveCalendarHero(){

    return(

        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-700 shadow-xl">

            <div className="p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                <div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-white">

                        <CalendarDays size={18}/>

                        Leave Calendar

                    </div>

                    <h1 className="mt-5 text-4xl font-bold text-white">

                        My Leave Calendar

                    </h1>

                    <p className="mt-3 max-w-2xl text-blue-100">

                        View all approved, pending and rejected leaves
                        in a monthly calendar.

                    </p>

                </div>

                <Link

                    href="/employee/leaves"

                    className="rounded-2xl bg-white px-6 py-3 font-semibold text-blue-700"

                >

                    <span className="flex items-center gap-2">

                        <ArrowLeft size={18}/>

                        Dashboard

                    </span>

                </Link>

            </div>

        </div>

    )

}