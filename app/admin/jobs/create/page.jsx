"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import JobForm from "../../../components/admin/jobs/JobForm";

import { createJob } from "../../../services/job.service";
import { getRequirements } from "../../../services/requirement.service";

export default function CreateJobPage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [requirements, setRequirements] = useState([]);

    useEffect(() => {
        loadRequirements();
    }, []);

    const loadRequirements = async () => {

        const res = await getRequirements();

        setRequirements(res.data);

    };

    async function handleSubmit(data) {

        try {

            setLoading(true);

            await createJob(data);

            toast.success("Job Created Successfully");

            router.push("/admin/jobs");

        } catch (err) {

            toast.error(
                err?.response?.data?.message ||
                "Failed to create job"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Job"

                subtitle="Create a new job opening"

                breadcrumb={[
                    {
                        label: "Jobs",
                        href: "/admin/jobs",
                    },
                    {
                        label: "Create Job",
                    },
                ]}

            />

            <div className="rounded-2xl border bg-white shadow-sm">

                <JobForm
                    loading={loading}
                    onSubmit={handleSubmit}
                    requirements={requirements}
                />

            </div>

        </div>

    );

}