"use client";

import {
    Calendar,
    Clock3,
    User,
    Video,
    MapPin,
    Briefcase,
} from "lucide-react";

import CountdownBadge from "./CountdownBadge";
import MeetingButton from "./MeetingButton";

export default function NextInterviewCard({
    interview,
}) {
    if (!interview) {
        return null;
    }

    const interviewDate =
        interview.interviewDate
            ? new Date(interview.interviewDate)
            : null;

    const formattedDate =
        interviewDate &&
        !Number.isNaN(interviewDate.getTime())
            ? interviewDate.toLocaleDateString(
                  "en-IN",
                  {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                  }
              )
            : "Not scheduled";

    const formattedTime =
        interviewDate &&
        !Number.isNaN(interviewDate.getTime())
            ? interviewDate.toLocaleTimeString(
                  "en-IN",
                  {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                  }
              )
            : "";

    return (
        <div
            className="
                relative
                overflow-hidden
                rounded-2xl
                border
                border-[#0D3B8E]/20
                bg-gradient-to-r
                from-[#EEF4FF]
                via-white
                to-white
                p-5
                shadow-xs
                sm:p-6
            "
        >
            {/* Background */}

            <div
                className="
                    absolute
                    right-0
                    top-0
                    h-40
                    w-40
                    rounded-full
                    bg-blue-100
                    blur-3xl
                "
            />

            <div className="relative z-10">

                {/* HEADER */}

                <div
                    className="
                        flex
                        flex-wrap
                        items-start
                        justify-between
                        gap-6
                    "
                >
                    <div>
                        <p
                            className="
                                text-sm
                                font-semibold
                                text-blue-600
                            "
                        >
                            NEXT INTERVIEW
                        </p>

                        <h2
                            className="
                                mt-2
                                text-2xl
                                font-bold
                                text-slate-900
                                sm:text-3xl
                            "
                        >
                            {interview.job?.title ||
                                "Interview"}
                        </h2>

                        <p
                            className="
                                mt-2
                                text-slate-500
                            "
                        >
                            Round{" "}
                            {interview.round || 1}
                        </p>
                    </div>

                    {interview.interviewDate && (
                        <CountdownBadge
                            interviewDate={
                                interview.interviewDate
                            }
                        />
                    )}
                </div>

                {/* INFO */}

                <div
                    className="
                        mt-8
                        grid
                        gap-4
                        md:grid-cols-2
                        xl:grid-cols-3
                    "
                >
                    <Info
                        icon={Calendar}
                        title="Interview Date"
                        value={
                            <>
                                {formattedDate}

                                {formattedTime && (
                                    <span
                                        className="
                                            ml-2
                                            text-sm
                                            font-medium
                                            text-slate-500
                                        "
                                    >
                                        {formattedTime}
                                    </span>
                                )}
                            </>
                        }
                    />

                    <Info
                        icon={Clock3}
                        title="Duration"
                        value={
                            interview.duration
                                ? `${interview.duration} Minutes`
                                : "Not specified"
                        }
                    />

                    <Info
                        icon={User}
                        title="Interviewer"
                        value={
                            interview.interviewer
                                ?.name ||
                            "HR Team"
                        }
                    />

                    <Info
                        icon={Briefcase}
                        title="Interview Type"
                        value={
                            interview.interviewType ||
                            "HR"
                        }
                    />

                    <Info
                        icon={
                            interview.interviewMode ===
                            "Online"
                                ? Video
                                : MapPin
                        }
                        title="Mode"
                        value={
                            interview.interviewMode ||
                            "Not specified"
                        }
                    />

                    {/* LOCATION / LINK */}

                    <Info
                        icon={
                            interview.interviewMode ===
                            "Online"
                                ? Video
                                : MapPin
                        }
                        title={
                            interview.interviewMode ===
                            "Online"
                                ? "Meeting"
                                : "Location"
                        }
                        value={
                            interview.interviewMode ===
                            "Online"
                                ? interview.meetingLink
                                    ? "Meeting link available"
                                    : "Link not available"
                                : interview.location ||
                                  "Location not available"
                        }
                    />
                </div>

                {/* MEETING */}

                {interview.interviewMode ===
                    "Online" && (
                    <div className="mt-8">
                        <MeetingButton
                            interview={interview}
                        />
                    </div>
                )}

                {/* OFFLINE LOCATION */}

                {interview.interviewMode ===
                    "Offline" &&
                    interview.location && (
                        <div
                            className="
                                mt-8
                                rounded-2xl
                                border
                                border-blue-100
                                bg-blue-50
                                p-4
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-start
                                    gap-3
                                "
                            >
                                <MapPin
                                    size={20}
                                    className="
                                        mt-0.5
                                        text-[#0D3B8E]
                                    "
                                />

                                <div>
                                    <p
                                        className="
                                            text-sm
                                            font-semibold
                                            text-slate-700
                                        "
                                    >
                                        Interview Location
                                    </p>

                                    <p
                                        className="
                                            mt-1
                                            text-sm
                                            text-slate-600
                                        "
                                    >
                                        {interview.location}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
            </div>
        </div>
    );
}

function Info({
    icon: Icon,
    title,
    value,
}) {
    return (
        <div
            className="
                rounded-2xl
                border
                border-slate-100
                bg-white
                p-5
                shadow-2xs
            "
        >
            <div
                className="
                    flex
                    items-center
                    gap-3
                "
            >
                <Icon
                    size={18}
                    className="text-blue-600"
                />

                <p
                    className="
                        font-medium
                        text-slate-500
                    "
                >
                    {title}
                </p>
            </div>

            <h3
                className="
                    mt-3
                    break-words
                    text-lg
                    font-bold
                    text-slate-900
                "
            >
                {value}
            </h3>
        </div>
    );
}