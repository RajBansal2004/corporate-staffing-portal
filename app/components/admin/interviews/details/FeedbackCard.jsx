"use client";

import {
    Star,
    MessageSquare,
    BadgeCheck,
} from "lucide-react";

export default function FeedbackCard({
    interview,
}) {

    const feedback = interview?.feedback || null;

    const hasFeedback =
        feedback &&
        (
            feedback.technical !== undefined ||
            feedback.communication !== undefined ||
            feedback.behaviour !== undefined ||
            feedback.problemSolving !== undefined ||
            feedback.overallRating !== undefined ||
            feedback.recommendation ||
            feedback.remarks
        );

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


            {/* =====================================================
                NO FEEDBACK
            ===================================================== */}

            {!hasFeedback ? (

                <div className="p-7">

                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">

                        <MessageSquare
                            size={32}
                            className="mx-auto text-slate-400"
                        />

                        <h3 className="mt-4 text-base font-semibold text-slate-700">

                            Feedback Not Available

                        </h3>

                        <p className="mt-2 text-sm text-slate-500">

                            Interview feedback has not been submitted yet.

                        </p>

                    </div>

                </div>

            ) : (

                <>

                    {/* =================================================
                        RATINGS
                    ================================================= */}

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


                    {/* =================================================
                        OVERALL
                    ================================================= */}

                    <div className="border-t border-slate-200 p-7">

                        <div className="grid gap-5 md:grid-cols-2">

                            {/* Overall Rating */}

                            <div>

                                <div className="mb-2 flex items-center gap-2">

                                    <BadgeCheck
                                        size={18}
                                        className="text-[#0D3B8E]"
                                    />

                                    <span className="font-semibold text-slate-800">

                                        Overall Rating

                                    </span>

                                </div>

                                <Stars
                                    value={
                                        feedback.overallRating
                                    }
                                />

                                {feedback.overallRating !==
                                    undefined &&
                                    feedback.overallRating !==
                                    null && (

                                        <p className="mt-2 text-sm text-slate-500">

                                            {normalizeRating(
                                                feedback.overallRating
                                            )} / 5

                                        </p>

                                    )}

                            </div>


                            {/* Recommendation */}

                            <div>

                                <div className="mb-2 flex items-center gap-2">

                                    <BadgeCheck
                                        size={18}
                                        className="text-[#0D3B8E]"
                                    />

                                    <span className="font-semibold text-slate-800">

                                        Recommendation

                                    </span>

                                </div>

                                <StatusBadge
                                    value={
                                        feedback.recommendation
                                    }
                                />

                            </div>

                        </div>


                        {/* =================================================
                            REMARKS
                        ================================================= */}

                        <div className="mt-7 rounded-2xl bg-slate-50 p-5">

                            <div className="mb-3 flex items-center gap-2">

                                <MessageSquare
                                    size={18}
                                    className="text-[#0D3B8E]"
                                />

                                <span className="font-semibold text-slate-800">

                                    Interview Remarks

                                </span>

                            </div>

                            <p className="break-words leading-7 text-slate-700">

                                {feedback.remarks?.trim()
                                    ? feedback.remarks
                                    : "No remarks available."
                                }

                            </p>

                        </div>

                    </div>

                </>

            )}

        </div>

    );

}


/* =====================================================
   RATING CARD
===================================================== */

function RatingCard({
    title,
    value,
}) {

    const rating = normalizeRating(value);

    return (

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

            <h4 className="mb-3 font-semibold text-slate-800">

                {title}

            </h4>

            <div className="flex items-center gap-3">

                <Stars value={rating} />

                <span className="text-sm font-semibold text-slate-600">

                    {rating > 0
                        ? `${rating}/5`
                        : "-"
                    }

                </span>

            </div>

        </div>

    );

}


/* =====================================================
   STARS
===================================================== */

function Stars({
    value,
}) {

    const rating = normalizeRating(value);

    return (

        <div className="flex gap-1">

            {[1, 2, 3, 4, 5].map((star) => (

                <Star
                    key={star}
                    size={20}
                    className={
                        star <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                    }
                />

            ))}

        </div>

    );

}


/* =====================================================
   STATUS BADGE
===================================================== */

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


    const normalizedValue =
        String(value).trim();


    const colors = {

        Hire:
            "bg-green-100 text-green-700",

        Hold:
            "bg-yellow-100 text-yellow-700",

        Reject:
            "bg-red-100 text-red-700",

    };


    return (

        <span
            className={`
                inline-flex
                rounded-full
                px-4
                py-2
                text-sm
                font-semibold
                ${colors[normalizedValue] ||
                "bg-slate-100 text-slate-700"}
            `}
        >

            {normalizedValue}

        </span>

    );

}


/* =====================================================
   NORMALIZE RATING
===================================================== */

function normalizeRating(value) {

    const rating = Number(value);

    if (!Number.isFinite(rating)) {
        return 0;
    }

    return Math.min(
        5,
        Math.max(
            0,
            Math.round(rating)
        )
    );

}