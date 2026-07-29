"use client";

import {
    CalendarCheck2,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import InterviewStats from "./InterviewStats";

export default function InterviewHero({

    interviews

}) {

    const upcoming = interviews.filter(

        item =>

            item.status === "Scheduled"

    ).length;

    const completed = interviews.filter(

        item =>

            item.status === "Completed"

    ).length;

    const selected = interviews.filter(

        item =>

            item.status === "Selected"

    ).length;

    return (

        <div
            className="
            relative
            overflow-hidden
            rounded-3xl
            bg-gradient-to-r
            from-[#0B2A66]
            via-[#0D3B8E]
            to-[#2563EB]
            p-8
            text-white
            shadow-xl
        "
        >

            <div className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-white/10 blur-3xl"/>

            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-blue-300/10 blur-3xl"/>

            <div className="relative z-10">

                <h1 className="text-4xl font-bold">

                    My Interviews

                </h1>

                <p className="mt-3 max-w-2xl text-blue-100">

                    Track your interview schedule,
                    join meetings, monitor recruitment
                    progress and stay updated with
                    every interview round.

                </p>

                <div className="mt-8 grid gap-5 md:grid-cols-3">

                    <InterviewStats

                        icon={CalendarCheck2}

                        title="Upcoming"

                        value={upcoming}

                    />

                    <InterviewStats

                        icon={Clock3}

                        title="Completed"

                        value={completed}

                    />

                    <InterviewStats

                        icon={CheckCircle2}

                        title="Selected"

                        value={selected}

                    />

                </div>

            </div>

        </div>

    );

}