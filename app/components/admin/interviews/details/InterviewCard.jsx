"use client";

import {
    CalendarDays,
    Clock3,
    Video,
    MapPin,
    UserCheck,
    BadgeCheck,
    Timer,
    ExternalLink,
} from "lucide-react";

export default function InterviewCard({
    interview,
}) {

    const formatDate = (date) => {

        if (!date) return "-";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return "-";
        }

        return parsedDate.toLocaleDateString(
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

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return "-";
        }

        return parsedDate.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
            }
        );

    };


    /*
    |--------------------------------------------------------------------------
    | Meeting Link
    |--------------------------------------------------------------------------
    |
    | Backend field:
    |
    | interview.meetingLink
    |
    | Offline:
    |
    | interview.location
    |
    */

    const meetingLink =
        interview?.meetingLink?.trim() || "";

    const interviewLocation =
        interview?.location?.trim() || "";


    const isOnline =
        interview?.interviewMode === "Online";


    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* =====================================================
                HEADER
            ===================================================== */}

            <div className="border-b border-slate-200 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Interview Details

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Schedule and interview information

                </p>

            </div>


            {/* =====================================================
                INTERVIEW INFORMATION
            ===================================================== */}

            <div className="grid gap-5 p-7 md:grid-cols-2">

                <InfoItem
                    icon={<CalendarDays size={18} />}
                    label="Interview Date"
                    value={formatDate(
                        interview?.interviewDate
                    )}
                />


                <InfoItem
                    icon={<Clock3 size={18} />}
                    label="Interview Time"
                    value={formatTime(
                        interview?.interviewDate
                    )}
                />


                <InfoItem
                    icon={<Video size={18} />}
                    label="Interview Mode"
                    value={
                        interview?.interviewMode || "-"
                    }
                />


                <InfoItem
                    icon={<BadgeCheck size={18} />}
                    label="Round"
                    value={
                        interview?.round
                            ? `Round ${interview.round}`
                            : "Round 1"
                    }
                />


                <InfoItem
                    icon={<UserCheck size={18} />}
                    label="Interviewer"
                    value={
                        interview?.interviewer?.name ||
                        interview?.interviewer?.user?.name ||
                        "HR Team"
                    }
                />


                <InfoItem
                    icon={<Timer size={18} />}
                    label="Duration"
                    value={
                        interview?.duration
                            ? `${interview.duration} Minutes`
                            : "-"
                    }
                />

            </div>


            {/* =====================================================
                MEETING LINK / ADDRESS
            ===================================================== */}

            <div className="border-t border-slate-200 p-7">

                <div className="rounded-2xl bg-slate-50 p-5">

                    {/* Header */}

                    <div className="mb-3 flex items-center gap-2">

                        {isOnline ? (

                            <Video
                                size={18}
                                className="text-[#0D3B8E]"
                            />

                        ) : (

                            <MapPin
                                size={18}
                                className="text-[#0D3B8E]"
                            />

                        )}


                        <h3 className="font-semibold text-slate-800">

                            {isOnline
                                ? "Meeting Link"
                                : "Interview Address"
                            }

                        </h3>

                    </div>


                    {/* =================================================
                        ONLINE
                    ================================================= */}

                    {isOnline ? (

                        meetingLink ? (

                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                <a
                                    href={meetingLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        min-w-0
                                        break-all
                                        text-blue-600
                                        underline
                                        hover:text-[#0D3B8E]
                                    "
                                >

                                    {meetingLink}

                                </a>


                                <a
                                    href={meetingLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        inline-flex
                                        shrink-0
                                        items-center
                                        justify-center
                                        gap-2
                                        rounded-xl
                                        bg-[#0D3B8E]
                                        px-4
                                        py-2.5
                                        text-sm
                                        font-semibold
                                        text-white
                                        transition
                                        hover:bg-[#082F74]
                                    "
                                >

                                    Join Meeting

                                    <ExternalLink
                                        size={16}
                                    />

                                </a>

                            </div>

                        ) : (

                            <p className="text-slate-400">

                                Meeting link not available

                            </p>

                        )

                    ) : (

                        /* =================================================
                           OFFLINE
                        ================================================= */

                        interviewLocation ? (

                            <p className="break-words text-slate-700">

                                {interviewLocation}

                            </p>

                        ) : (

                            <p className="text-slate-400">

                                Interview address not available

                            </p>

                        )

                    )}

                </div>

            </div>

        </div>

    );

}


/* =====================================================
   INFO ITEM
===================================================== */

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