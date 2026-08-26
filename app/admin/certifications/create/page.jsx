"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import CertificationForm from "../../../components/admin/certifications/CertificationForm";

import {
    createCertification,
} from "../../../services/certification.service";

export default function CreateCertificationPage() {

    const router = useRouter();

    const [loading, setLoading] =
        useState(false);


    const handleSubmit = async (
        formData
    ) => {

        try {

            setLoading(true);

            await createCertification(
                formData
            );

            toast.success(
                "Certification created successfully."
            );

            router.push(
                "/admin/certifications"
            );

            router.refresh();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to create certification."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Certification"

                description="Add a compliance or certification record."

                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Certifications",
                        href: "/admin/certifications",
                    },
                    {
                        label: "Create",
                    },
                ]}

            />


            <CertificationForm

                loading={loading}

                onSubmit={handleSubmit}

            />

        </div>

    );
}