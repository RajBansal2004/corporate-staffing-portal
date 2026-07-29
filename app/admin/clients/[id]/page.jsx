"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";
import EmptyState from "../../../components/admin/common/EmptyState";

import ClientView from "../../../components/admin/clients/ClientView";

import { getClient } from "../../../services/client.service";

export default function ClientDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [data, setData] = useState(null);

    useEffect(() => {

        if (id) {
            loadClient();
        }

    }, [id]);

    async function loadClient() {

        try {

            setLoading(true);

            const res = await getClient(id);

            setData(res.data);

        } catch (err) {

            toast.error(
                err?.response?.data?.message ||
                "Unable to load client."
            );

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!data) {

        return (

            <EmptyState

                title="Client Not Found"

                description="The requested client does not exist."

            />

        );

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title={data.client.companyName}

                breadcrumb={[
                    {
                        label: "Clients",
                        href: "/admin/clients",
                    },
                    {
                        label: data.client.companyName,
                    },
                ]}

                showButton={false}

            />

            <ClientView

                client={data.client}

                contacts={data.contacts}

                agreements={data.agreements}

                refresh={loadClient}

            />

        </div>

    );

}