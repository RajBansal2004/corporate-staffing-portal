"use client";

import { useState } from "react";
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

    async function handleReschedule(data) {

        try {

            setLoading(true);

            await rescheduleInterview(selected._id, data);

            toast.success("Interview Rescheduled");

            setRescheduleOpen(false);

            refresh();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to reschedule interview"

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleComplete(data) {

        try {

            setLoading(true);

            await completeInterview(selected._id, data);

            toast.success("Interview Completed");

            setCompleteOpen(false);

            refresh();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to complete interview"

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleNextRound(data) {

        try {

            setLoading(true);

            await scheduleNextRound(selected._id, data);

            toast.success("Next Round Scheduled");

            setNextRoundOpen(false);

            refresh();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to schedule next round"

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleSelect(data) {

        try {

            setLoading(true);

            await selectCandidate(

                selected._id,

                data

            );

            toast.success("Candidate Selected");

            setSelectOpen(false);

            refresh();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to select candidate"

            );

        }

        finally {

            setLoading(false);

        }

    }

    async function handleReject(data) {

        try {

            setLoading(true);

            await rejectCandidate(selected._id, data);

            toast.success("Candidate Rejected");

            setRejectOpen(false);

            refresh();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to reject candidate"

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <>

            <div className="grid gap-6 xl:grid-cols-12">

                <div className="space-y-6 xl:col-span-8">

                    <CandidateCard interview={interview} />

                    <JobCard interview={interview} />

                    <InterviewCard interview={interview} />

                    <FeedbackCard interview={interview} />

                </div>

                <div className="space-y-6 xl:col-span-4">

                    <ActionCard

                        interview={interview}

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

                    <TimelineCard interview={interview} />

                </div>

            </div>

            <InterviewModal

                open={rescheduleOpen}

                application={selected}

                loading={loading}

                onClose={() => setRescheduleOpen(false)}

                onSubmit={handleReschedule}

            />

            <InterviewFeedbackModal

                open={completeOpen}

                application={selected}

                loading={loading}

                onClose={() => setCompleteOpen(false)}

                onSubmit={handleComplete}

            />

            <NextRoundModal

                open={nextRoundOpen}

                interview={selected}

                loading={loading}

                onClose={() => setNextRoundOpen(false)}

                onSubmit={handleNextRound}

            />
            <SelectCandidateModal

                open={selectOpen}

                interview={selected}

                loading={loading}

                onClose={() => setSelectOpen(false)}

                onSubmit={handleSelect}

            />
            <RejectModal

                open={rejectOpen}

                interview={selected}

                loading={loading}

                onClose={() => setRejectOpen(false)}

                onSubmit={handleReject}

            />

        </>

    );

}