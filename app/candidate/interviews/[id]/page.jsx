"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import InterviewHeroCard from "../../../components/candidate/interviews/details/InterviewHeroCard";
import InterviewTimeline from "../../../components/candidate/interviews/InterviewTimeline";
import FeedbackCard from "../../../components/candidate/interviews/details/FeedbackCard";
import InterviewScoreCard from "../../../components/candidate/interviews/details/InterviewScoreCard";
import InterviewResultCard from "../../../components/candidate/interviews/details/InterviewResultCard";
import InterviewSkeleton from "../../../components/candidate/interviews/InterviewSkeleton";
import OfferCard from "../../../components/candidate/interviews/details/OfferCard";
import {
    getMyInterview
} from "../../../services/interview.service";

export default function InterviewDetailPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [interview, setInterview] = useState(null);

    useEffect(() => {

        loadInterview();

    }, []);

    async function loadInterview() {

        try {

            setLoading(true);

            const res = await getMyInterview(id);

            setInterview(res.data);

        }

        finally {

            setLoading(false);

        }

    }

    if (loading)
        return <InterviewSkeleton />;

    if (!interview)
        return null;

    return (

        <div className="space-y-8">

            <InterviewHeroCard
                interview={interview}
            />

            <InterviewTimeline
                status={
                    interview.application?.status ||
                    interview.status
                }
                interviewDate={
                    interview.application?.joiningDate ||
                    interview.interviewDate
                }
                remarks={
                    interview.feedback ||
                    interview.remarks
                }
            />

            <InterviewScoreCard
                interview={interview}
            />

            <FeedbackCard
                interview={interview}
            />

            <InterviewResultCard
                interview={interview}
            />
            <OfferCard interview={interview} />

        </div>

    );

}