"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import RequirementForm from "../../../components/admin/requirements/RequirementForm";

import { createRequirement } from "../../../services/requirement.service";

export default function CreateRequirementPage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(data) {

        try {

            setLoading(true);

            await createRequirement(data);

            toast.success("Requirement Created Successfully");

            router.push("/admin/requirements");

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to create requirement"
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Requirement"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Requirement",
                        href: "/admin/requirements",
                    },
                    {
                        label: "Create",
                    },
                ]}
                backLink="/admin/requirements"
                showButton={false}
            />

            <RequirementForm
                loading={loading}
                onSubmit={handleSubmit}
            />

        </div>

    );

}