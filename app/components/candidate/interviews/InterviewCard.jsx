"use client";

import Link from "next/link";

import {

    Calendar,

    Clock3,

    Video,

    MapPin,

    ArrowRight

} from "lucide-react";

import InterviewStatusBadge from "./InterviewStatusBadge";

import MeetingButton from "./MeetingButton";

import InterviewTimeline from "./InterviewTimeline";

export default function InterviewCard({
    interview
}) {
    return (
        <div
            className="
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-5
                sm:p-6
                shadow-xs
                transition-all
                duration-200
                hover:border-[#0D3B8E]/30
                hover:shadow-md
            "
        >

            <div className="flex flex-wrap items-start justify-between gap-6">

                <div>

                    <h2 className="text-2xl font-bold">

                        {interview.job?.title}

                    </h2>

                    <p className="mt-2 text-slate-500">

                        Round {interview.round}

                    </p>

                </div>

                <InterviewStatusBadge

                    status={interview.status}

                />

            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-4">

                <Info

                    icon={Calendar}

                    title="Interview Date"

                    value={new Date(

                        interview.interviewDate

                    ).toLocaleDateString()}

                />

                <Info

                    icon={Clock3}

                    title="Duration"

                    value={`${interview.duration} Min`}

                />

                <Info

                    icon={
                        interview.interviewMode === "Online"

                            ?

                            Video

                            :

                            MapPin

                    }

                    title="Mode"

                    value={interview.interviewMode}

                />

                <Info

                    icon={Clock3}

                    title="Interview Type"

                    value={interview.interviewType}

                />

            </div>

            <div className="mt-8">
                <InterviewTimeline
                    status={interview.application?.status || interview.status}
                    interviewDate={
                        interview.application?.joiningDate || interview.interviewDate
                    }
                    remarks={interview.feedback}
                />

            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

                {

                    interview.status === "Scheduled"

                    &&

                    <MeetingButton

                        interview={interview}

                    />

                }

                <Link

                    href={`/candidate/interviews/${interview._id}`}

                    className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-slate-200
                    px-5
                    py-3
                    font-semibold
                    transition
                    hover:bg-slate-100
                "

                >

                    View Details

                    <ArrowRight size={18} />

                </Link>

            </div>

        </div>

    );

}

function Info({

    icon: Icon,

    title,

    value

}) {

    return (

        <div>

            <div className="flex items-center gap-2">

                <Icon

                    size={18}

                    className="text-blue-600"

                />

                <span className="text-sm text-slate-500">

                    {title}

                </span>

            </div>

            <p className="mt-2 font-semibold">

                {value}

            </p>

        </div>

    );

}