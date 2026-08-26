"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../../components/admin/common/PageHeader";
import CertificationForm from "../../../../components/admin/certifications/CertificationForm";

import {
    getCertification,
    updateCertification,
} from "../../../../services/certification.service";


export default function EditCertificationPage() {

    const params = useParams();

    const router = useRouter();

    const [certification, setCertification] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    // =====================================================
    // Load
    // =====================================================

    useEffect(() => {

        const load = async () => {

            try {

                const response =
                    await getCertification(
                        params.id
                    );

                setCertification(
                    response.data
                );

            } catch (error) {

                console.error(error);

                toast.error(
                    error.response?.data?.message ||
                    "Unable to load certification."
                );

                router.push(
                    "/admin/certifications"
                );

            } finally {

                setLoading(false);

            }

        };

        if (params.id) {
            load();
        }

    }, [params.id]);


    // =====================================================
    // Submit
    // =====================================================

    const handleSubmit = async (
        formData
    ) => {

        try {

            setSaving(true);

            await updateCertification(
                params.id,
                formData
            );

            toast.success(
                "Certification updated successfully."
            );

            router.push(
                "/admin/certifications"
            );

            router.refresh();

        } catch (error) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update certification."
            );

        } finally {

            setSaving(false);

        }

    };


    if (loading) {

        return (

            <div className="
                rounded-2xl
                bg-white
                p-12
                text-center
                text-sm
                text-slate-500
            ">
                Loading certification...
            </div>

        );

    }


    if (!certification) {
        return null;
    }


    return (

        <div className="space-y-6">

            <PageHeader

                title="Edit Certification"

                description="Update certification and compliance information."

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
                        label: "Edit",
                    },
                ]}

            />


            <CertificationForm

                loading={saving}

                defaultValues={
                    certification
                }

                onSubmit={
                    handleSubmit
                }

            />

        </div>

    );
}