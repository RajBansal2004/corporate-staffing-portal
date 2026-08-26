"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

import { getJob } from "../../../services/job.service";
import {
    applyJob,
    checkApplication
} from "../../../services/application.service";

import JobHeader from "../../../components/candidate/jobs/JobHeader";
import JobDescription from "../../..//components/candidate/jobs/JobDescription";
import JobSidebar from "../../..//components/candidate/jobs/JobSidebar";
import ApplyButton from "../../..//components/candidate/jobs/ApplyButton";
import JobDetailsSkeleton from "../../..//components/candidate/jobs/JobDetailsSkeleton";
import JobNotFound from "../../..//components/candidate/jobs/JobNotFound";

export default function CandidateJobDetailsPage() {

    const router = useRouter();

    const params = useParams();

    const id = params.id;

    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);

    const [applyLoading, setApplyLoading] = useState(false);

    const [applied, setApplied] = useState(false);

    const loadJob = async () => {

        try {


            setLoading(true);

            const [jobRes, applicationRes] = await Promise.all([

                getJob(id),

                checkApplication(id)

            ]);
            console.log("JOB =>", jobRes.data);
            console.log("Requirement =>", jobRes.data.requirement);
            setJob(jobRes.data);

            setApplied(applicationRes.applied);


        }

        catch (err) {

            console.log(err);

            toast.error(

                err?.response?.data?.message ||

                "Unable to load job"

            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        if (id) {

            loadJob();

        }

    }, [id]);

    const handleApply = async () => {

        try {

            setApplyLoading(true);

            await applyJob({
                job: job._id,
                requirement: job.requirement._id
            });

            setApplied(true);

            toast.success(

                "Application Submitted Successfully"

            );

        }

        catch (err) {
            console.log("Apply Error:", err);
            console.log("Response:", err.response);
            console.log("Data:", err.response?.data);
            toast.error(

                err?.response?.data?.message ||

                "Unable to Apply"

            );

        }

        finally {

            setApplyLoading(false);

        }

    };

    if (loading) {

        return <JobDetailsSkeleton />;

    }

    if (!job) {

        return <JobNotFound />;

    }
    return (

        <div className="min-h-screen bg-slate-50">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Back Button */}

                <button

                    onClick={() => router.back()}

                    className="
                        mb-6
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-4
                        py-2
                        text-sm
                        font-medium
                        transition
                        hover:bg-slate-50
                    "

                >

                    <ArrowLeft size={18} />

                    Back to Jobs

                </button>

                {/* Header */}

                <JobHeader job={job}>

                    <ApplyButton

                        applied={applied}

                        loading={applyLoading}

                        onApply={handleApply}

                    />

                </JobHeader>

                {/* Content */}

                <div

                    className="
                        mt-8
                        grid
                        grid-cols-1
                        gap-8
                        lg:grid-cols-3
                    "

                >

                    {/* Left */}

                    <div className="space-y-8 lg:col-span-2">

                        <JobDescription job={job} />

                    </div>

                    {/* Right */}

                    <div>

                        <div className="sticky top-24 space-y-6">

                            <JobSidebar job={job} />

                            <div

                                className="
                                    rounded-2xl
                                    border
                                    border-slate-200/80
                                    bg-white
                                    p-6
                                    shadow-xs
                                "

                            >

                                <h3

                                    className="
                                        mb-4
                                        text-lg
                                        font-semibold
                                    "

                                >

                                    Ready to Apply?

                                </h3>

                                <p

                                    className="
                                        mb-5
                                        text-sm
                                        leading-7
                                        text-slate-600
                                    "

                                >

                                    Submit your application now.

                                    Our recruitment team will review

                                    your profile and contact you if

                                    you are shortlisted.

                                </p>

                                <ApplyButton

                                    applied={applied}

                                    loading={applyLoading}

                                    onApply={handleApply}

                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}