"use client";

import { useEffect, useMemo, useState } from "react";

import { Plus } from "lucide-react";

import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import BranchSearch from "../../components/admin/branches/BranchSearch";
import BranchTable from "../../components/admin/branches/BranchTable";
import BranchModal from "../../components/admin/branches/BranchModal";
import Pagination from "../../components/admin/common/Pagination";
import {

    getBranches,

    getBranchDashboard,

    createBranch,

    updateBranch,

    deleteBranch

} from "../../services/branch.service";

export default function BranchPage() {

    const [branches, setBranches] = useState([]);

    const [dashboard, setDashboard] = useState(null);

    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);

    const [open, setOpen] = useState(false);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [page, setPage] = useState(1);

    const [totalPages, setTotalPages] = useState(1);

    /* ========================= */

    async function loadDashboard() {

        try {

            const res =
                await getBranchDashboard();

            setDashboard(res.data);

        } catch {

            toast.error(
                "Unable to load dashboard."
            );

        }

    }

    /* ========================= */

    async function loadBranches() {

        try {

            setLoading(true);

            const res =
                await getBranches(

                    page,

                    10,

                    {

                        search,

                        status

                    }

                );

            setBranches(res.data || []);

            setTotalPages(res.totalPages);

        }

        catch {

            toast.error(
                "Unable to load branches."
            );

        }

        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadDashboard();

    }, []);

    useEffect(() => {

        loadBranches();

    }, [

        page,

        search,

        status

    ]);

    /* ========================= */

    async function handleCreate(data) {

        try {

            setSaving(true);

            await createBranch(data);

            toast.success(
                "Branch Created"
            );

            setOpen(false);

            loadBranches();

            loadDashboard();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to create branch"

            );

        }

        finally {

            setSaving(false);

        }

    }

    /* ========================= */

    async function handleUpdate(data) {

        try {

            setSaving(true);

            await updateBranch(

                selected._id,

                data

            );

            toast.success(
                "Branch Updated"
            );

            setSelected(null);

            setOpen(false);

            loadBranches();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to update"

            );

        }

        finally {

            setSaving(false);

        }

    }

    /* ========================= */

    async function handleDelete(id) {

        if (

            !window.confirm(

                "Delete Branch?"

            )

        )

            return;

        try {

            await deleteBranch(id);

            toast.success(
                "Branch Deleted"
            );

            loadBranches();

            loadDashboard();

        }

        catch {

            toast.error(
                "Unable to delete."
            );

        }

    }

    /* ========================= */

    const filtered =
        useMemo(() => branches, [branches]);

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Branch Management"

                    breadcrumb={[

                        {

                            label: "Dashboard",

                            href: "/admin/dashboard"

                        },

                        {

                            label: "Branches"

                        }

                    ]}
                    buttonText="Add Branch"

                    buttonLink="/admin/branches/create"
                />

                <div className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

                    <BranchSearch

                        value={search}

                        status={status}

                        onChange={setSearch}

                        onStatusChange={setStatus}

                    />

                </div>

                {

                    loading

                        ?

                        (

                            <div className="bg-white rounded-xl p-10 text-center">

                                Loading...

                            </div>

                        )

                        :

                        filtered.length

                            ?

                            (

                                <BranchTable

                                    branches={filtered}

                                    onView={(row) =>

                                        console.log(row)

                                    }

                                    onEdit={(row) => {

                                        setSelected(row);

                                        setOpen(true);

                                    }}

                                    onDelete={handleDelete}

                                />

                            )

                            :

                            (

                                <EmptyState

                                    title="No Branches"

                                    description="No branch found."

                                />

                            )

                }

                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    totalRecords={dashboard?.total || branches.length}
                    perPage={10}
                    label="Branches"
                    onPageChange={setPage}
                />

            </div>

            <BranchModal

                open={open}

                loading={saving}

                defaultValues={selected}

                title={

                    selected

                        ?

                        "Update Branch"

                        :

                        "Add Branch"

                }

                onClose={() => {

                    setOpen(false);

                    setSelected(null);

                }}

                onSubmit={

                    selected

                        ?

                        handleUpdate

                        :

                        handleCreate

                }

            />

        </>

    );

}