"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";
import EmptyState from "../../../components/admin/common/EmptyState";

import InterviewDetails from "../../../components/admin/interviews/details/InterviewDetails";

import { getInterview } from "../../../services/interview.service";

export default function InterviewDetailsPage() {

    const params = useParams();

    const id = params?.id;

    const [loading, setLoading] = useState(true);

    const [interview, setInterview] = useState(null);


    // =====================================================
    // LOAD INTERVIEW
    // =====================================================

    useEffect(() => {

        if (!id) {
            return;
        }

        loadInterview();

    }, [id]);


    async function loadInterview() {

        try {

            setLoading(true);


            const response =
                await getInterview(id);


            console.log(
                "================================="
            );

            console.log(
                "INTERVIEW API RESPONSE:",
                response
            );

            console.log(
                "INTERVIEW DATA:",
                response?.data
            );

            console.log(
                "MEETING LINK:",
                response?.data?.meetingLink
            );

            console.log(
                "LOCATION:",
                response?.data?.location
            );

            console.log(
                "CANDIDATE:",
                response?.data?.candidate
            );

            console.log(
                "RESUME:",
                response?.data?.candidate?.resume
            );

            console.log(
                "================================="
            );


            if (!response?.success || !response?.data) {

                throw new Error(
                    response?.message ||
                    "Interview not found."
                );

            }


            /*
            |--------------------------------------------------------------------------
            | Normalize API data
            |--------------------------------------------------------------------------
            |
            | Backend already returns:
            |
            | meetingLink
            | location
            | candidate
            | job
            | application
            |
            | We are NOT changing the design/data structure.
            |
            */

            const interviewData = {

                ...response.data,

                meetingLink:
                    response.data.meetingLink || "",

                location:
                    response.data.location || "",

                candidate:
                    response.data.candidate || null,

                job:
                    response.data.job || null,

                application:
                    response.data.application || null,

                interviewer:
                    response.data.interviewer || null,

            };


            setInterview(interviewData);


        } catch (error) {

            console.error(
                "INTERVIEW DETAILS ERROR:",
                error
            );


            toast.error(

                error?.response?.data?.message ||

                error?.message ||

                "Unable to load interview."

            );


            setInterview(null);

        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return <Loader />;

    }


    // =====================================================
    // NOT FOUND
    // =====================================================

    if (!interview) {

        return (

            <EmptyState

                title="Interview Not Found"

                description="Interview does not exist or could not be loaded."

            />

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="space-y-6">

            <PageHeader

                title="Interview Details"

                breadcrumb={[

                    {
                        label: "Interviews",

                        href: "/admin/interviews",

                    },

                    {
                        label: "Interview Details",

                    },

                ]}

                showButton={false}

            />


            <InterviewDetails

                interview={interview}

                refresh={loadInterview}

            />

        </div>

    );

}