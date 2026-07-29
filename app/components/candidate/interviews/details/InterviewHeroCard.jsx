"use client";

import {

    Calendar,

    Clock3,

    User,

    Briefcase,

    MapPin,

    Video

} from "lucide-react";

import CountdownBadge from "../CountdownBadge";

import MeetingButton from "../MeetingButton";

export default function InterviewHeroCard({

    interview

}) {

    return (

        <div
            className="
            rounded-3xl
            bg-gradient-to-r
            from-[#0B2A66]
            via-[#1447b8]
            to-[#2563EB]
            p-8
            text-white
            shadow-xl
        "
        >

            <div className="flex flex-wrap items-start justify-between gap-8">

                <div>

                    <p className="uppercase tracking-widest text-blue-200">

                        Interview Details

                    </p>

                    <h1 className="mt-3 text-4xl font-bold">

                        {interview.job?.title}

                    </h1>

                    <p className="mt-2 text-blue-100">

                        Round {interview.round}

                    </p>

                </div>

                <CountdownBadge
                    interviewDate={interview.interviewDate}
                />

            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">

                <Info

                    icon={Calendar}

                    title="Interview Date"

                    value={

                        new Date(

                            interview.interviewDate

                        ).toLocaleString()

                    }

                />

                <Info

                    icon={Clock3}

                    title="Duration"

                    value={`${interview.duration} Minutes`}

                />

                <Info

                    icon={Briefcase}

                    title="Interview Type"

                    value={interview.interviewType}

                />

                <Info

                    icon={User}

                    title="Interviewer"

                    value={

                        interview.interviewer?.name ||

                        "HR Team"

                    }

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

                    icon={MapPin}

                    title="Location"

                    value={

                        interview.location ||

                        "Online Meeting"

                    }

                />

            </div>

            <div className="mt-10">

                <MeetingButton

                    interview={interview}

                />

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

        <div
            className="
            rounded-2xl
            bg-white/10
            p-5
            backdrop-blur
        "
        >

            <div className="flex items-center gap-2">

                <Icon size={18} />

                <span className="text-blue-100">

                    {title}

                </span>

            </div>

            <h3 className="mt-3 font-semibold">

                {value}

            </h3>

        </div>

    );

}