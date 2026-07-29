"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

import TestimonialForm from "../../../components/admin/testimonial/TestimonialForm";
import { createTestimonial } from "../../../services/testimonial.service";
import PageHeader from "../../../components/admin/common/PageHeader";

export default function CreateTestimonialPage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(values) {

        try {

            setLoading(true);

            const res = await createTestimonial(values);

            if (res.success) {

                toast.success(
                    res.message || "Testimonial created successfully."
                );

                router.push("/admin/testimonials");

            }

        } catch (error) {

            toast.error(
                error?.response?.data?.message ||
                "Failed to create testimonial."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader
                title="Create Testimonial"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Testimonials",
                        href: "/admin/testimonials",
                    },
                    {
                        label: "Create",
                    },
                ]}
                showButton={false}
            />

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

                <TestimonialForm
                    loading={loading}
                    onSubmit={handleSubmit}
                    onCancel={() =>
                        router.push("/admin/testimonials")
                    }
                />

            </div>

        </div>

    );

}