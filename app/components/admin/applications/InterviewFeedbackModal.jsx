"use client";

import { useEffect, useState } from "react";

import { X, MessageSquareText } from "lucide-react";

export default function InterviewFeedbackModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    application,

}) {

    const [feedback, setFeedback] = useState("");

    useEffect(() => {

        if (!application) {

            setFeedback("");

            return;

        }

        setFeedback(

            application.interviewFeedback ||

            ""

        );

    }, [application]);

    if (!open) return null;

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit({

            feedback,

        });

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-slate-800">

                            Interview Feedback

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Complete interview and submit HR feedback.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Form */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-6"

                >

                    {/* Feedback */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                            <MessageSquareText size={16} />

                            Interview Feedback

                        </label>

                        <textarea

                            rows={8}

                            required

                            value={feedback}

                            onChange={(e) =>

                                setFeedback(

                                    e.target.value

                                )

                            }

                            placeholder="Write interview feedback here..."

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"

                        />

                    </div>

                    {/* Footer */}

                    <div className="flex justify-end gap-3 border-t pt-5">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            disabled={loading}

                            className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white transition hover:bg-[#082F74] disabled:cursor-not-allowed disabled:opacity-50"

                        >

                            {

                                loading

                                    ?

                                    "Submitting..."

                                    :

                                    "Complete Interview"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}