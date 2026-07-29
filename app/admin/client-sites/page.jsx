"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";

import SiteSearch from "../../components/admin/clients/sites/SiteSearch";
import SiteTable from "../../components/admin/clients/sites/SiteTable";

import {
    getSites,
    deleteSite,
} from "../../services/clientSite.service";

export default function ClientSitesPage() {

    const router = useRouter();

    const [sites, setSites] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");
    const [page, setPage] = useState(1);

    const [limit] = useState(10);

    const [total, setTotal] = useState(0);

    const [totalPages, setTotalPages] = useState(1);
    async function loadSites(currentPage = page) {

        try {

            setLoading(true);

            const res = await getSites(

                currentPage,

                limit,

                {
                    search,
                    status,
                }

            );

            setSites(res.data || []);

            setPage(res.page || 1);

            setTotal(res.total || 0);

            setTotalPages(res.totalPages || 1);

        } catch {

            toast.error("Unable to load client sites.");

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadSites(page);

    }, [page, search, status]);

    async function handleDelete(id) {

        try {

            await deleteSite(id);

            toast.success("Site Deleted");

            loadSites();

        } catch {

            toast.error("Unable to delete site");

        }

    }

    return (

        <div className="space-y-6">

            <PageHeader

                title="Client Sites"

                subtitle="Manage all client working sites."

                breadcrumb={[
                    {

                        label: "Dashboard",

                        href: "/admin/dashboard",

                    },
                    {
                        label: "Client Sites",
                    },
                ]}

                buttonText="Add Site"

                buttonLink="/admin/client-sites/create"

            />

            <div className="rounded-2xl border bg-white p-5">

                <SiteSearch

                    value={search}

                    onChange={setSearch}

                    status={status}

                    onStatusChange={setStatus}

                />

            </div>

            {

                sites.length === 0

                    ?

                    <EmptyState

                        title="No Sites"

                        description="No client site found."

                    />

                    :

                    <SiteTable

                        sites={sites}

                        loading={loading}

                        page={page}

                        limit={limit}

                        total={total}

                        totalPages={totalPages}

                        onPageChange={setPage}

                        onView={(site) =>

                            router.push(`/admin/client-sites/${site._id}`)

                        }

                        onEdit={(site) =>

                            router.push(`/admin/client-sites/${site._id}/edit`)

                        }

                        onDelete={handleDelete}


                    />

            }

        </div>

    );

}