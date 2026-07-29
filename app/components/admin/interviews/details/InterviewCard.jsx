"use client";

import {
    CalendarDays,
    Clock3,
    Video,
    MapPin,
    UserCheck,
    BadgeCheck,
    Timer,
} from "lucide-react";

export default function InterviewCard({

    interview,

}) {

    const formatDate = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleDateString(

            "en-IN",

            {

                day: "2-digit",

                month: "short",

                year: "numeric",

            }

        );

    };

    const formatTime = (date) => {

        if (!date) return "-";

        return new Date(date).toLocaleTimeString(

            "en-IN",

            {

                hour: "2-digit",

                minute: "2-digit",

            }

        );

    };

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Interview Details

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Schedule and interview information

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-5 p-7 md:grid-cols-2">

                <InfoItem

                    icon={<CalendarDays size={18}/>}

                    label="Interview Date"

                    value={formatDate(interview?.interviewDate)}

                />

                <InfoItem

                    icon={<Clock3 size={18}/>}

                    label="Interview Time"

                    value={formatTime(interview?.interviewDate)}

                />

                <InfoItem

                    icon={<Video size={18}/>}

                    label="Interview Mode"

                    value={interview?.interviewMode}

                />

                <InfoItem

                    icon={<BadgeCheck size={18}/>}

                    label="Round"

                    value={

                        interview?.round ||

                        "Round 1"

                    }

                />

                <InfoItem

                    icon={<UserCheck size={18}/>}

                    label="Interviewer"

                    value={

                        interview?.interviewer?.name ||

                        interview?.interviewer?.user?.name

                    }

                />

                <InfoItem

                    icon={<Timer size={18}/>}

                    label="Duration"

                    value={

                        interview?.duration

                            ? `${interview.duration} Minutes`

                            : "-"

                    }

                />

            </div>

            {/* Meeting Link / Address */}

            <div className="border-t border-slate-200 p-7">

                <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="mb-3 flex items-center gap-2">

                        {

                            interview?.interviewMode === "Online"

                            ?

                            <Video

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                            :

                            <MapPin

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                        }

                        <h3 className="font-semibold">

                            {

                                interview?.interviewMode === "Online"

                                ?

                                "Meeting Link"

                                :

                                "Interview Address"

                            }

                        </h3>

                    </div>

                    {

                        interview?.interviewLocation

                        ?

                        interview.interviewMode === "Online"

                        ?

                        <a

                            href={interview.interviewLocation}

                            target="_blank"

                            rel="noreferrer"

                            className="break-all text-blue-600 underline"

                        >

                            {interview.interviewLocation}

                        </a>

                        :

                        <p>

                            {interview.interviewLocation}

                        </p>

                        :

                        <p className="text-slate-400">

                            Not Available

                        </p>

                    }

                </div>

            </div>

        </div>

    );

}

function InfoItem({

    icon,

    label,

    value,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

            <div className="mb-2 flex items-center gap-2 text-[#0D3B8E]">

                {icon}

                <span className="text-sm font-medium">

                    {label}

                </span>

            </div>

            <p className="break-words font-semibold text-slate-800">

                {value || "-"}

            </p>

        </div>

    );

}