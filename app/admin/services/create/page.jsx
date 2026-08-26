"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import { toast } from "sonner";

import PageHeader
    from "../../../components/admin/common/PageHeader";

import ServiceForm
    from "../../../components/admin/services/ServiceForm";

import {
    createService,
} from "../../../services/service.service";


export default function CreateServicePage() {

    const router = useRouter();

    const [loading, setLoading] =
        useState(false);


    const handleSubmit =
        async (data) => {

            try {

                setLoading(true);

                await createService(data);

                toast.success(
                    "Service Created Successfully"
                );

                router.push(
                    "/admin/services"
                );

                router.refresh();

            } catch (err) {

                toast.error(

                    err.response?.data?.message ||
                    "Unable to create service."

                );

            } finally {

                setLoading(false);

            }

        };


    return (

        <div className="space-y-6">


            <PageHeader

                title="Create Service"

                description="Add a new company service."

                breadcrumb={[

                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },

                    {
                        label: "Services",
                        href: "/admin/services",
                    },

                    {
                        label: "Create",
                    },

                ]}

            />


            <ServiceForm

                loading={loading}

                onSubmit={handleSubmit}

            />

        </div>

    );

}