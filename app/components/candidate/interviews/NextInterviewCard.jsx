"use client";

import {

    Calendar,

    Clock3,

    User,

    Video,

    MapPin,

    Briefcase

} from "lucide-react";

import CountdownBadge from "./CountdownBadge";

import MeetingButton from "./MeetingButton";

export default function NextInterviewCard({

    interview

}) {

    return (

        <div
            className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-blue-200
            bg-gradient-to-r
            from-blue-50
            to-white
            p-8
            shadow-lg
        "
        >

            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-100 blur-3xl"/>

            <div className="relative z-10">

                <div className="flex flex-wrap items-start justify-between gap-6">

                    <div>

                        <p className="text-sm font-semibold text-blue-600">

                            NEXT INTERVIEW

                        </p>

                        <h2 className="mt-2 text-3xl font-bold">

                            {interview.job?.title}

                        </h2>

                        <p className="mt-2 text-slate-500">

                            Round {interview.round}

                        </p>

                    </div>

                    <CountdownBadge

                        interviewDate={interview.interviewDate}

                    />

                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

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

                        value={`${interview.duration} Minutes`}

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

                        icon={Briefcase}

                        title="Interview Type"

                        value={interview.interviewType}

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

                </div>

                <div className="mt-8">

                    <MeetingButton

                        interview={interview}

                    />

                </div>

            </div>

        </div>

    );

}

function Info({

    icon: Icon,

    title,

    value

}){

    return(

        <div className="rounded-2xl border bg-white p-5">

            <div className="flex items-center gap-3">

                <Icon

                    size={18}

                    className="text-blue-600"

                />

                <p className="font-medium text-slate-500">

                    {title}

                </p>

            </div>

            <h3 className="mt-3 text-lg font-bold">

                {value}

            </h3>

        </div>

    );

}