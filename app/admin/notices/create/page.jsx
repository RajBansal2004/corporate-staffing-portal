"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import NoticeForm from "../../../components/admin/notices/NoticeForm";

import {
    createNotice,
} from "../../../services/notice.service";


export default function CreateNoticePage() {

    const router =
        useRouter();


    const [loading, setLoading] =
        useState(false);


    const handleSubmit =
        async (formData) => {

            try {

                setLoading(true);


                await createNotice(
                    formData
                );


                toast.success(
                    "Notice created successfully."
                );


                router.push(
                    "/admin/notices"
                );


                router.refresh();

            } catch (error) {

                console.error(
                    error
                );


                toast.error(

                    error.response?.data
                        ?.message ||

                    "Unable to create notice."

                );

            } finally {

                setLoading(false);

            }

        };


    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Notice"

                description="Create a new company notice or announcement."

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Notices",
                        href: "/admin/notices",
                    },

                    {
                        label: "Create",
                    },

                ]}

            />


            <NoticeForm

                loading={loading}

                onSubmit={
                    handleSubmit
                }

            />

        </div>

    );

}