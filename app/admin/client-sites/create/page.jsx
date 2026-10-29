
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import SiteForm from "../../../components/admin/clients/sites/SiteForm";

import { getClients } from "../../../services/client.service";
import { createSite } from "../../../services/clientSite.service";

export default function CreateClientSitePage() {
    const router = useRouter();

    const [clients, setClients] = useState([]);
    const [loadingClients, setLoadingClients] = useState(true);
    const [loading, setLoading] = useState(false);
    const [clientError, setClientError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadClients() {
            try {
                setLoadingClients(true);
                setClientError("");

                // Your service signature: getClients(page, limit, filters)
                const response = await getClients(1, 100, {});

                // Your API response shape: { success, page, total, data: [...] }
                const list = Array.isArray(response?.data)
                    ? response.data
                    : [];

                if (active) {
                    setClients(
                        list.filter(
                            (client) =>
                                client?._id &&
                                client.isDeleted !== true
                        )
                    );
                }
            } catch (error) {
                const message =
                    error?.response?.data?.message ||
                    "Unable to load clients.";

                if (active) {
                    setClientError(message);
                    toast.error(message);
                }
            } finally {
                if (active) setLoadingClients(false);
            }
        }

        loadClients();

        return () => {
            active = false;
        };
    }, []);

    async function handleSubmit(formData) {
        if (!formData?.client) {
            toast.error("Please select a client.");
            return;
        }

        try {
            setLoading(true);

            // Send the selected MongoDB client _id.
            const response = await createSite({
                ...formData,
                client: formData.client,
            });

            toast.success(
                response?.message || "Client site created successfully."
            );

            router.push("/admin/client-sites");
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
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
                subtitle="Add a new working location for a client."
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

            {clientError && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {clientError}

                    <button
                        type="button"
                        className="ml-3 font-semibold underline"
                        onClick={() => window.location.reload()}
                    >
                        Retry
                    </button>
                </div>
            )}

            {loadingClients ? (
                <div className="rounded-2xl border bg-white p-8 text-center text-slate-600">
                    Loading clients...
                </div>
            ) : (
                <div className="rounded-3xl border bg-white shadow-sm">
                    <SiteForm
                        clients={clients}
                        loading={loading}
                        onSubmit={handleSubmit}
                    />
                </div>
            )}
        </div>
    );
}
