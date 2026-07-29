"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../../components/admin/common/PageHeader";
import SiteForm from "../../../../components/admin/clients/sites/SiteForm";

import {
    getSite,
    updateSite,
} from "../../../../services/clientSite.service";

export default function EditClientSitePage() {

    const { id } = useParams();

    const router = useRouter();

    const [site, setSite] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadSite();

    }, []);

    async function loadSite() {

        try {

            setLoading(true);

            const res = await getSite(id);

            setSite(res.data);

        } catch {

            toast.error("Unable to load site.");

        } finally {

            setLoading(false);

        }

    }

    async function handleSubmit(formData) {

        try {

            setLoading(true);

            await updateSite(
                id,
                formData
            );

            toast.success(
                "Client Site Updated Successfully"
            );

            router.push(
                "/admin/client-sites"
            );

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to update site."

            );

        } finally {

            setLoading(false);

        }

    }

    if (loading && !site) {

        return (

            <div className="flex h-96 items-center justify-center">

                Loading...

            </div>

        );

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Edit Client Site"

                subtitle="Update working site information."

                breadcrumb={[

                    {

                        label: "Client Sites",

                        href: "/admin/client-sites",

                    },

                    {

                        label: site?.siteName || "Edit",

                    },

                ]}

                showButton={false}

            />

            <div className="rounded-3xl border bg-white shadow-sm">

                <SiteForm

                    defaultValues={site}

                    loading={loading}

                    onSubmit={handleSubmit}

                />

            </div>

        </div>

    );

}