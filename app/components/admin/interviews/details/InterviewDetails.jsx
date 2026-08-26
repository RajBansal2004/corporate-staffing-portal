"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import CandidateCard from "./CandidateCard";
import JobCard from "./JobCard";
import InterviewCard from "./InterviewCard";
import FeedbackCard from "./FeedbackCard";
import TimelineCard from "./TimelineCard";
import ActionCard from "./ActionCard";

import InterviewModal from "../../applications/InterviewModal";
import InterviewFeedbackModal from "../../applications/InterviewFeedbackModal";
import NextRoundModal from "../NextRoundModal";
import RejectModal from "../RejectModal";
import SelectCandidateModal from "../SelectCandidateModal";

import {
    rescheduleInterview,
    completeInterview,
    scheduleNextRound,
    selectCandidate,
    rejectCandidate,
} from "../../../../services/interview.service";

export default function InterviewDetails({
    interview,
    refresh,
}) {

    const [selected, setSelected] = useState(interview);

    const [selectOpen, setSelectOpen] = useState(false);

    const [loading, setLoading] = useState(false);

    const [rescheduleOpen, setRescheduleOpen] = useState(false);

    const [completeOpen, setCompleteOpen] = useState(false);

    const [nextRoundOpen, setNextRoundOpen] = useState(false);

    const [rejectOpen, setRejectOpen] = useState(false);


    // =====================================================
    // KEEP LOCAL STATE IN SYNC WITH API DATA
    // =====================================================

    useEffect(() => {

        setSelected(interview);

    }, [interview]);


    // =====================================================
    // REFRESH HELPER
    // =====================================================

    async function refreshInterview() {

        try {

            const updated = await refresh();

            /*
             * If parent returns latest interview,
             * update local selected state as well.
             */

            if (updated) {

                setSelected(updated);

            }

        }
        catch (err) {

            console.error(
                "Interview refresh error:",
                err
            );

        }

    }


    // =====================================================
    // RESCHEDULE
    // =====================================================

    async function handleReschedule(data) {

        try {

            setLoading(true);

            await rescheduleInterview(
                selected._id,
                data
            );

            toast.success(
                "Interview Rescheduled"
            );

            setRescheduleOpen(false);

            await refreshInterview();

        }
        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to reschedule interview"

            );

        }
        finally {

            setLoading(false);

        }

    }


    // =====================================================
    // COMPLETE
    // =====================================================

    async function handleComplete(data) {

        try {

            setLoading(true);

            await completeInterview(
                selected._id,
                data
            );

            toast.success(
                "Interview Completed"
            );

            setCompleteOpen(false);

            await refreshInterview();

        }
        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to complete interview"

            );

        }
        finally {

            setLoading(false);

        }

    }


    // =====================================================
    // NEXT ROUND
    // =====================================================

    async function handleNextRound(data) {

        try {

            setLoading(true);

            await scheduleNextRound(
                selected._id,
                data
            );

            toast.success(
                "Next Round Scheduled"
            );

            setNextRoundOpen(false);

            await refreshInterview();

        }
        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to schedule next round"

            );

        }
        finally {

            setLoading(false);

        }

    }


    // =====================================================
    // SELECT
    // =====================================================

    async function handleSelect(data) {

        try {

            setLoading(true);

            await selectCandidate(
                selected._id,
                data
            );

            toast.success(
                "Candidate Selected"
            );

            setSelectOpen(false);

            await refreshInterview();

        }
        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to select candidate"

            );

        }
        finally {

            setLoading(false);

        }

    }


    // =====================================================
    // REJECT
    // =====================================================

    async function handleReject(data) {

        try {

            setLoading(true);

            await rejectCandidate(
                selected._id,
                data
            );

            toast.success(
                "Candidate Rejected"
            );

            setRejectOpen(false);

            await refreshInterview();

        }
        catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Unable to reject candidate"

            );

        }
        finally {

            setLoading(false);

        }

    }


    // =====================================================
    // SAFETY
    // =====================================================

    if (!selected) {

        return null;

    }


    return (

        <>

            {/* =====================================================
                MAIN CONTENT
            ===================================================== */}

            <div className="grid gap-6 xl:grid-cols-12">


                {/* =================================================
                    LEFT
                ================================================= */}

                <div className="space-y-6 xl:col-span-8">

                    <CandidateCard
                        interview={selected}
                    />


                    <JobCard
                        interview={selected}
                    />


                    <InterviewCard
                        interview={selected}
                    />


                    <FeedbackCard
                        interview={selected}
                    />

                </div>


                {/* =================================================
                    RIGHT
                ================================================= */}

                <div className="space-y-6 xl:col-span-4">

                    <ActionCard

                        interview={selected}

                        onReschedule={() => {

                            setSelected(interview);

                            setRescheduleOpen(true);

                        }}

                        onComplete={() => {

                            setSelected(interview);

                            setCompleteOpen(true);

                        }}

                        onNextRound={() => {

                            setSelected(interview);

                            setNextRoundOpen(true);

                        }}

                        onSelect={() => {

                            setSelected(interview);

                            setSelectOpen(true);

                        }}

                        onReject={() => {

                            setSelected(interview);

                            setRejectOpen(true);

                        }}

                    />


                    <TimelineCard
                        interview={selected}
                    />

                </div>

            </div>


            {/* =====================================================
                RESCHEDULE MODAL
            ===================================================== */}

            <InterviewModal

                open={rescheduleOpen}

                application={selected}

                loading={loading}

                onClose={() =>
                    setRescheduleOpen(false)
                }

                onSubmit={handleReschedule}

            />


            {/* =====================================================
                COMPLETE MODAL
            ===================================================== */}

            <InterviewFeedbackModal

                open={completeOpen}

                application={selected}

                loading={loading}

                onClose={() =>
                    setCompleteOpen(false)
                }

                onSubmit={handleComplete}

            />


            {/* =====================================================
                NEXT ROUND
            ===================================================== */}

            <NextRoundModal

                open={nextRoundOpen}

                interview={selected}

                loading={loading}

                onClose={() =>
                    setNextRoundOpen(false)
                }

                onSubmit={handleNextRound}

            />


            {/* =====================================================
                SELECT
            ===================================================== */}

            <SelectCandidateModal

                open={selectOpen}

                interview={selected}

                loading={loading}

                onClose={() =>
                    setSelectOpen(false)
                }

                onSubmit={handleSelect}

            />


            {/* =====================================================
                REJECT
            ===================================================== */}

            <RejectModal

                open={rejectOpen}

                interview={selected}

                loading={loading}

                onClose={() =>
                    setRejectOpen(false)
                }

                onSubmit={handleReject}

            />

        </>

    );

}