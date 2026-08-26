"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import IndustryForm from "../../../components/admin/industries/IndustryForm";

import {
    createIndustry,
} from "../../../services/industry.service";

export default function CreateIndustryPage() {

    const router = useRouter();

    const [loading, setLoading] =
        useState(false);


    // =====================================================
    // Submit
    // =====================================================

    const handleSubmit = async (formData) => {

        try {

            setLoading(true);

            await createIndustry(
                formData
            );

            toast.success(
                "Industry created successfully."
            );

            router.push(
                "/admin/industries"
            );

            router.refresh();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to create industry."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Industry"

                description="Add a new industry served by your organization."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Industries",
                        href: "/admin/industries",
                    },
                    {
                        label: "Create",
                    },
                ]}

            />


            {/* Form */}

            <IndustryForm

                loading={loading}

                onSubmit={
                    handleSubmit
                }

            />

        </div>

    );

}