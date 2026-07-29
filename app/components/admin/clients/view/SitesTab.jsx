"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import EmptyState from "../../common/EmptyState";

import SiteSearch from "../sites/SiteSearch";
import SiteTable from "../sites/SiteTable";
import SiteModal from "../sites/SiteModal";

import {
    createSite,
    updateSite,
    deleteSite,
    getSites,
} from "../../../../services/clientSite.service";

export default function SitesTab({
    clientId,
}) {

    const [sites, setSites] = useState([]);

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    const [selected, setSelected] = useState(null);

    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState("");

    const loadSites = async () => {

        try {

            setLoading(true);

            const res = await getSites(
                1,
                100,
                {
                    client: clientId,
                }
            );

            setSites(res.data || []);

        } catch (err) {

            toast.error("Unable to load sites");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        if (clientId) {

            loadSites();

        }

    }, [clientId]);

    const filteredSites = useMemo(() => {

        const keyword = search.toLowerCase();

        return sites.filter((site) => {

            const matchesSearch =
                site.siteName?.toLowerCase().includes(keyword) ||
                site.siteCode?.toLowerCase().includes(keyword) ||
                site.contactPerson?.toLowerCase().includes(keyword) ||
                site.city?.toLowerCase().includes(keyword);

            const matchesStatus =
                !status ||
                site.status === status;

            return matchesSearch && matchesStatus;

        });

    }, [sites, search, status]);

    const closeModal = () => {

        setOpen(false);

        setSelected(null);

    };

    async function handleCreate(data) {
  console.log("Client ID:", clientId);

    console.log({
        ...data,
        client: clientId,
    });
        try {

            setLoading(true);

            await createSite({

                ...data,

                client: clientId,

            });

            toast.success("Site Created");

            closeModal();

            loadSites();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to create site"
            );

        } finally {

            setLoading(false);

        }

    }

    async function handleUpdate(data) {

        try {

            setLoading(true);

            await updateSite(
                selected._id,
                data
            );

            toast.success("Site Updated");

            closeModal();

            loadSites();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to update site"
            );

        } finally {

            setLoading(false);

        }

    }

    async function handleDelete(id) {

        try {

            if (!window.confirm("Delete this site?")) {

                return;

            }

            await deleteSite(id);

            toast.success("Site Deleted");

            loadSites();

        } catch {

            toast.error("Unable to delete site");

        }

    }

    return (

        <>

            <div className="space-y-6">

                {/* Header */}

                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h2 className="text-2xl font-bold text-slate-800">

                            Client Sites

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Manage deployment locations, manpower and site information.

                        </p>

                    </div>

                    <button

                        onClick={() => {

                            setSelected(null);

                            setOpen(true);

                        }}

                        className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 font-medium text-white hover:bg-[#1149ab]"

                    >

                        <Plus size={18} />

                        Add Site

                    </button>

                </div>

                {/* Search */}

                <div className="flex flex-col gap-4 rounded-2xl border border-[#1D4ED8] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">

                    <SiteSearch
                        value={search}
                        onChange={setSearch}
                        status={status}
                        onStatusChange={setStatus}
                    />

                    <div className="text-sm text-slate-500">

                        Showing

                        <span className="mx-2 font-semibold text-slate-800">

                            {filteredSites.length}

                        </span>

                        of

                        <span className="mx-2 font-semibold text-slate-800">

                            {sites.length}

                        </span>

                        Sites

                    </div>

                </div>

                {/* Table */}

                {

                    filteredSites.length === 0

                        ?

                        <EmptyState

                            title="No Sites Found"

                            description="No working site has been created for this client."

                        />

                        :

                        <SiteTable

                            sites={filteredSites}

                            onEdit={(site) => {

                                setSelected(site);

                                setOpen(true);

                            }}

                            onDelete={handleDelete}

                        />

                }

            </div>

            <SiteModal

                open={open}

                onClose={closeModal}

                loading={loading}

                defaultValues={selected}

                title={

                    selected

                        ? "Update Site"

                        : "Add Site"

                }

                onSubmit={

                    selected

                        ? handleUpdate

                        : handleCreate

                }

            />

        </>

    );

}