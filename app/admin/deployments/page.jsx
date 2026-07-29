"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import DeploymentModal from "../../components/admin/deployments/DeploymentModal";
import TransferModal from "../../components/admin/deployments/TransferModal";
import RelieveModal from "../../components/admin/deployments/RelieveModal";
import DeploymentTable from "../../components/admin/deployments/DeploymentTable";
import DeploymentSearch from "../../components/admin/deployments/DeploymentSearch";
import CompleteDeploymentModal from "../../components/admin/deployments/CompleteDeploymentModal";

import {
    getDeployments,
    deleteDeployment,
    completeDeployment,
    updateDeployment,
} from "../../services/deployment.service";
import Pagination from "../../components/admin/common/Pagination";

export default function DeploymentPage() {

    const [deployments, setDeployments] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");
    const [selected, setSelected] = useState(null);
    const [page, setPage] = useState(1);

    const [limit] = useState(10);

    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0,
    });
    const [open, setOpen] = useState(false);

    const [transferOpen, setTransferOpen] = useState(false);
    const [completeOpen, setCompleteOpen] = useState(false);
    const [relieveOpen, setRelieveOpen] = useState(false);

    async function loadDeployments() {

        try {

            setLoading(true);

            const res = await getDeployments(
                page,
                limit
            );


            setDeployments(
                res.data || []
            );


            setPagination({

                page: res.page || 1,

                totalPages:
                    res.totalPages || 1,

                total:
                    res.total || 0,

            });


        } catch {

            toast.error(
                "Unable to load deployments"
            );

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadDeployments();

    }, [page]);

    async function handleDelete(id) {

        if (!window.confirm("Delete deployment?")) return;

        try {

            await deleteDeployment(id);

            toast.success("Deployment Deleted");

            loadDeployments();

        } catch {

            toast.error("Unable to delete deployment");

        }

    }
    async function handleComplete() {

        try {

            setLoading(true);

            await completeDeployment(selected._id);

            toast.success("Deployment Completed");

            setCompleteOpen(false);

            setSelected(null);

            loadDeployments();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to complete deployment"
            );

        } finally {

            setLoading(false);

        }

    }
    async function handleUpdate(formData) {
        try {
            setLoading(true);

            await updateDeployment(selected._id, formData);

            toast.success("Deployment Updated Successfully");

            setOpen(false);
            setSelected(null);

            loadDeployments();

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                "Unable to update deployment"
            );

        } finally {

            setLoading(false);

        }
    }

    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return deployments.filter((item) => {

            const matchSearch =

                item.employee?.firstName
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.employee?.lastName
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.deploymentNo
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.client?.companyName
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.site?.siteName
                    ?.toLowerCase()
                    .includes(keyword);

            const matchStatus =
                !status ||
                item.status === status;

            return matchSearch && matchStatus;

        });

    }, [deployments, search, status]);

    return (
        <>
            <div className="space-y-6">

                <PageHeader
                    title="Employee Deployments"
                    breadcrumb={[

                        {

                            label: "Dashboard",

                            href: "/admin/dashboard",

                        },

                        {

                            label: "Deployments",

                        },

                    ]}
                    buttonText="Deploy Employee"
                    buttonLink="/admin/deployments/create"
                />

                <div className="rounded-2xl shadow-md border border-[#1D4ED8] bg-white p-5">
                    <DeploymentSearch

                        value={search}

                        onChange={(value) => {

                            setSearch(value);

                            setPage(1);

                        }}

                        status={status}

                        onStatusChange={(value) => {

                            setStatus(value);

                            setPage(1);

                        }}

                    />

                </div>

                {

                    filtered.length === 0

                        ?

                        <EmptyState

                            title="No Deployments"

                            description="No employee deployment found."

                        />

                        :

                        <DeploymentTable
                            deployments={filtered}

                            onView={(deployment) => {
                                setSelected(deployment);
                                // agar view page banana hai to router.push()
                            }}

                            onEdit={(deployment) => {
                                setSelected(deployment);
                                setOpen(true);
                            }}

                            onTransfer={(deployment) => {
                                setSelected(deployment);
                                setTransferOpen(true);
                            }}

                            onRelieve={(deployment) => {
                                setSelected(deployment);
                                setRelieveOpen(true);
                            }}

                            onComplete={(deployment) => {
                                setSelected(deployment);
                                setCompleteOpen(true);
                            }}

                            onDelete={handleDelete}
                        />
                }
                <Pagination

                    currentPage={
                        pagination.page
                    }

                    totalPages={
                        pagination.totalPages
                    }

                    totalRecords={
                        pagination.total
                    }

                    perPage={
                        limit
                    }

                    onPageChange={
                        setPage
                    }

                    label="Deployments"

                />
            </div>
            <DeploymentModal
                open={open}
                loading={loading}
                defaultValues={selected}
                title="Update Deployment"
                onClose={() => {
                    setOpen(false);
                    setSelected(null);
                }}
                onSubmit={handleUpdate}
            />

            <TransferModal
                open={transferOpen}
                deployment={selected}
                loading={loading}
                onClose={() => {
                    setTransferOpen(false);
                    setSelected(null);
                }}
                onSubmit={(data) => {
                    console.log(data);
                }}
            />

            <RelieveModal
                open={relieveOpen}
                deployment={selected}
                loading={loading}
                onClose={() => {
                    setRelieveOpen(false);
                    setSelected(null);
                }}
                onSubmit={(data) => {
                    console.log(data);
                }}
            />
            <CompleteDeploymentModal
                open={completeOpen}
                deployment={selected}
                loading={loading}
                onClose={() => {
                    setCompleteOpen(false);
                    setSelected(null);
                }}
                onSubmit={handleComplete}
            />
        </>

    );

}