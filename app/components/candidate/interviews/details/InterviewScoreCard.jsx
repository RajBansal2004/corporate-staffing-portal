"use client";

import {
    Star,
    MessageSquare,
    Brain,
    UserCheck
} from "lucide-react";

export default function InterviewScoreCard({

    interview

}) {

    if (interview.status !== "Completed")
        return null;

    return (

        <div className="rounded-3xl border bg-white p-8 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold">

                        Interview Performance

                    </h2>

                    <p className="mt-2 text-slate-500">

                        HR evaluation after interview completion.

                    </p>

                </div>

            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-4">

                <ScoreCard
                    icon={Star}
                    title="Overall"
                    value={interview.rating || 0}
                />

                <ScoreCard
                    icon={Brain}
                    title="Technical"
                    value={interview.technicalScore || 0}
                />

                <ScoreCard
                    icon={MessageSquare}
                    title="Communication"
                    value={interview.communicationScore || 0}
                />

                <ScoreCard
                    icon={UserCheck}
                    title="Confidence"
                    value={interview.confidenceScore || 0}
                />

            </div>

        </div>

    );

}

function ScoreCard({

    icon: Icon,

    title,

    value

}) {

    return (

        <div
            className="
            rounded-2xl
            border
            p-6
            text-center
            transition
            hover:shadow-lg
        "
        >

            <Icon
                className="mx-auto text-blue-600"
                size={30}
            />

            <p className="mt-4 text-slate-500">

                {title}

            </p>

            <h2 className="mt-2 text-4xl font-bold">

                {value}

            </h2>

            <span className="text-slate-400">

                /100

            </span>

        </div>

    );

}