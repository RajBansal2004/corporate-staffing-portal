"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import SiteForm from "../../../components/admin/clients/sites/SiteForm";

import { createSite } from "../../../services/clientSite.service";

export default function CreateClientSitePage() {

    const router = useRouter();

    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await createSite(formData);

            toast.success("Client Site Created Successfully");

            router.push("/admin/client-sites");

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to create site."

            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Create Client Site"

                subtitle="Add a new working location for client."

                breadcrumb={[

                    {

                        label: "Client Sites",

                        href: "/admin/client-sites",

                    },

                    {

                        label: "Create Site",

                    },

                ]}

                showButton={false}

            />

            <div className="rounded-3xl border bg-white shadow-sm">

                <SiteForm

                    loading={loading}

                    onSubmit={handleSubmit}

                />

            </div>

        </div>

    );

}