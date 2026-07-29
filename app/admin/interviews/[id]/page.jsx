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

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [interview, setInterview] = useState(null);

    useEffect(() => {

        if (id) {

            loadInterview();

        }

    }, [id]);

    async function loadInterview() {

        try {

            setLoading(true);

            const res = await getInterview(id);

            setInterview(res.data);

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to load interview."

            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!interview) {

        return (

            <EmptyState

                title="Interview Not Found"

                description="Interview does not exist."

            />

        );

    }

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