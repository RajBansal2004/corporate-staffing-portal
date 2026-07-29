"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import GalleryForm from "../../../components/admin/gallery/GalleryForm";
import useGalleryForm from "../../../hooks/useGalleryForm";

export default function CreateGalleryPage() {

    const router = useRouter();

    const {

        form,

        errors,

        loading,

        handleChange,

        handleSubmit,

    } = useGalleryForm();

    async function submitForm() {

        const response = await handleSubmit();

        if (response?.success) {

            toast.success("Gallery created successfully.");

            router.push("/admin/gallery");

        }

    }

    return (

        <div className="space-y-8">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold text-gray-900">

                    Create Gallery

                </h1>

                <p className="mt-2 text-gray-500">

                    Upload images or videos for your company gallery.

                </p>

            </div>

            <GalleryForm

                form={form}

                errors={errors}

                loading={loading}

                handleChange={handleChange}

                onSubmit={submitForm}

                onCancel={() => router.back()}

            />

        </div>

    );

}