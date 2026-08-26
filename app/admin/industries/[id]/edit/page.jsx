"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../../../components/admin/common/PageHeader";
import IndustryForm from "../../../../components/admin/industries/IndustryForm";

import {
    getIndustry,
    updateIndustry,
} from "../../../../services/industry.service";

export default function EditIndustryPage() {

    const params = useParams();

    const router = useRouter();

    const [industry, setIndustry] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    // =====================================================
    // Load Industry
    // =====================================================

    useEffect(() => {

        const loadIndustry = async () => {

            try {

                setLoading(true);

                const response =
                    await getIndustry(
                        params.id
                    );

                setIndustry(
                    response?.data || null
                );

            } catch (error) {

                console.error(
                    "Load industry error:",
                    error
                );

                toast.error(
                    error?.response?.data?.message ||
                    "Unable to load industry."
                );

                router.push(
                    "/admin/industries"
                );

            } finally {

                setLoading(false);

            }

        };

        if (params?.id) {

            loadIndustry();

        }

    }, [
        params?.id,
        router,
    ]);


    // =====================================================
    // Submit Update
    // =====================================================

    const handleSubmit = async (
        formData
    ) => {

        try {

            setSaving(true);

            await updateIndustry(
                params.id,
                formData
            );

            toast.success(
                "Industry updated successfully."
            );

            router.push(
                "/admin/industries"
            );

            router.refresh();

        } catch (error) {

            console.error(
                "Update industry error:",
                error
            );

            toast.error(
                error?.response?.data?.message ||
                "Unable to update industry."
            );

        } finally {

            setSaving(false);

        }

    };


    // =====================================================
    // Loading
    // =====================================================

    if (loading) {

        return (

            <div className="space-y-6">

                <PageHeader
                    title="Edit Industry"
                    description="Update industry information."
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
                            label: "Edit",
                        },
                    ]}
                />

                <div
                    className="
                        flex
                        min-h-[400px]
                        items-center
                        justify-center
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                    "
                >

                    <div className="flex items-center gap-3 text-sm text-slate-500">

                        <Loader2
                            size={20}
                            className="animate-spin"
                        />

                        Loading industry...

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // Not Found
    // =====================================================

    if (!industry) {

        return null;

    }


    return (

        <div className="space-y-6">

            {/* =================================================
                Header
            ================================================= */}

            <PageHeader

                title={`Edit ${industry.name}`}

                description="Update industry information and image."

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
                        label: industry.name,
                        href: `/admin/industries/${industry._id}`,
                    },
                    {
                        label: "Edit",
                    },
                ]}

            />


            {/* =================================================
                Back Button
            ================================================= */}

            <button
                type="button"
                onClick={() =>
                    router.back()
                }
                className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-2.5
                    text-sm
                    font-semibold
                    text-slate-600
                    transition
                    hover:bg-slate-50
                "
            >

                <ArrowLeft size={17} />

                Back

            </button>


            {/* =================================================
                Form
            ================================================= */}

            <IndustryForm

                loading={saving}

                defaultValues={industry}

                onSubmit={
                    handleSubmit
                }

            />

        </div>

    );

}