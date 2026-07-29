"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import CandidateForm from "../../../components/admin/candidates/CandidateForm";

import { createCandidate } from "../../../services/candidate.service";

export default function CreateCandidatePage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            const res = await createCandidate(formData);

            if (res.success) {

                toast.success(res.message);

                router.push("/admin/candidates");

            } else {

                toast.error(res.message);

            }

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to create candidate."

            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Candidate"

                breadcrumb={[

                    {

                        label: "Candidates",

                        href: "/admin/candidates",

                    },

                    {

                        label: "Create Candidate",

                    },

                ]}

                showButton={false}

            />

            <CandidateForm

                loading={loading}

                onSubmit={handleSubmit}

            />

        </div>

    );

}