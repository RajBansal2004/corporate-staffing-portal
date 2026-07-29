"use client";

import {
    Star,
    MessageSquare,
    BadgeCheck,
} from "lucide-react";

export default function FeedbackCard({

    interview,

}) {

    const feedback = interview?.feedback || {};

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Interview Feedback

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Candidate evaluation by interviewer

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-5 p-7 md:grid-cols-2">

                <RatingCard

                    title="Technical"

                    value={feedback.technical}

                />

                <RatingCard

                    title="Communication"

                    value={feedback.communication}

                />

                <RatingCard

                    title="Behaviour"

                    value={feedback.behaviour}

                />

                <RatingCard

                    title="Problem Solving"

                    value={feedback.problemSolving}

                />

            </div>

            {/* Overall */}

            <div className="border-t border-slate-200 p-7">

                <div className="grid gap-5 md:grid-cols-2">

                    <div>

                        <div className="mb-2 flex items-center gap-2">

                            <BadgeCheck

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                            <span className="font-semibold">

                                Overall Rating

                            </span>

                        </div>

                        <Stars

                            value={feedback.overallRating || 0}

                        />

                    </div>

                    <div>

                        <div className="mb-2 flex items-center gap-2">

                            <BadgeCheck

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                            <span className="font-semibold">

                                Recommendation

                            </span>

                        </div>

                        <StatusBadge

                            value={feedback.recommendation}

                        />

                    </div>

                </div>

                {/* Remarks */}

                <div className="mt-7 rounded-2xl bg-slate-50 p-5">

                    <div className="mb-3 flex items-center gap-2">

                        <MessageSquare

                            size={18}

                            className="text-[#0D3B8E]"

                        />

                        <span className="font-semibold">

                            Interview Remarks

                        </span>

                    </div>

                    <p className="leading-7 text-slate-700">

                        {

                            feedback.remarks ||

                            "No remarks available."

                        }

                    </p>

                </div>

            </div>

        </div>

    );

}

function RatingCard({

    title,

    value = 0,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

            <h4 className="mb-3 font-semibold">

                {title}

            </h4>

            <Stars value={value} />

        </div>

    );

}

function Stars({

    value,

}) {

    return (

        <div className="flex gap-1">

            {

                [1,2,3,4,5].map((star)=>(

                    <Star

                        key={star}

                        size={20}

                        className={

                            star <= value

                            ?

                            "fill-yellow-400 text-yellow-400"

                            :

                            "text-slate-300"

                        }

                    />

                ))

            }

        </div>

    );

}

function StatusBadge({

    value,

}) {

    if (!value) {

        return (

            <span className="text-slate-400">

                -

            </span>

        );

    }

    const colors = {

        Hire: "bg-green-100 text-green-700",

        Hold: "bg-yellow-100 text-yellow-700",

        Reject: "bg-red-100 text-red-700",

    };

    return (

        <span

            className={`
                rounded-full
                px-4
                py-2
                text-sm
                font-semibold
                ${colors[value] || "bg-slate-100 text-slate-700"}
            `}

        >

            {value}

        </span>

    );

}