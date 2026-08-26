"use client";

import { CheckCircle2, Circle, Clock3 } from "lucide-react";

const timeline = [
    "Application Submitted",
    "Interview Scheduled",
    "Interview Completed",
    "Candidate Selected",
    "Offer Released",
    "Joined Company",
];

const statusMap = {
    Applied: 0,
    "Under Review": 0,
    Shortlisted: 0,

    "Interview Scheduled": 1,
    Scheduled: 1,
    Rescheduled: 1,

    "Interview Completed": 2,
    Completed: 2,

    Selected: 3,

    Offered: 4,

    Joined: 5,

    Rejected: 2,
    Cancelled: 1,
};

export default function InterviewTimeline({
    status,
    interviewDate,
    remarks,
}) {

    const currentIndex =
        statusMap[status] !== undefined ? statusMap[status] : 0;

    return (

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">

            <div className="mb-8">

                <h2 className="text-2xl font-bold">
                    Recruitment Progress
                </h2>

                <p className="mt-2 text-slate-500">
                    Track your recruitment journey
                </p>

            </div>

            <div className="relative">

                {timeline.map((title, index) => {

                    const completed = index < currentIndex;
                    const active = index === currentIndex;

                    return (

                        <div
                            key={title}
                            className="relative flex gap-5 pb-10"
                        >

                            {index !== timeline.length - 1 && (

                                <div
                                    className={`absolute left-[15px] top-8 h-full w-[2px]
                                    ${index < currentIndex
                                            ? "bg-green-500"
                                            : "bg-slate-200"
                                        }`}
                                />

                            )}

                            <div
                                className={`
                                relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2
                                ${
                                    completed
                                        ? "border-green-500 bg-green-500 text-white"
                                        : active
                                        ? "border-blue-600 bg-blue-600 text-white animate-pulse"
                                        : "border-slate-300 bg-white text-slate-400"
                                }
                                `}
                            >

                                {completed ? (
                                    <CheckCircle2 size={16} />
                                ) : active ? (
                                    <Clock3 size={16} />
                                ) : (
                                    <Circle size={14} />
                                )}

                            </div>

                            <div className="flex-1">

                                <div className="flex items-center gap-3 flex-wrap">

                                    <h3
                                        className={`
                                        text-lg font-semibold
                                        ${
                                            completed
                                                ? "text-green-700"
                                                : active
                                                ? "text-blue-700"
                                                : "text-slate-500"
                                        }
                                        `}
                                    >
                                        {title}
                                    </h3>

                                    {active && (

                                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                                            Current Stage
                                        </span>

                                    )}

                                </div>

                                {active && interviewDate && (

                                    <p className="mt-2 text-sm text-slate-500">
                                        Interview Date :{" "}
                                        {new Date(interviewDate).toLocaleString()}
                                    </p>

                                )}

                                {active && remarks && (

                                    <p className="mt-2 text-sm text-slate-500">
                                        Remarks : {remarks}
                                    </p>

                                )}

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}