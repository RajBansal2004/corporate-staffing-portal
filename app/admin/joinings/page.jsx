"use client";

import { useEffect, useMemo, useState } from "react";

import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import LoaderTable from "../../components/admin/common/LoaderTable";

import JoiningSearch from "../../components/admin/joinings/JoiningSearch";
import JoiningTable from "../../components/admin/joinings/JoiningTable";

import JoiningModal from "../../components/admin/joinings/JoiningModal";
import UploadDocumentModal from "../../components/admin/joinings/UploadDocumentModal";
import JoiningStats from "../../components/admin/joinings/JoiningStats";
import {

    getJoinings,

    approveJoining,

    uploadJoiningDocument,

    deleteJoining,
    getJoiningDashboard

} from "../../services/joining.service";
import Pagination from "../../components/admin/common/Pagination";


export default function JoiningPage() {

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [joinings, setJoinings] = useState([]);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [approveOpen, setApproveOpen] = useState(false);

    const [uploadOpen, setUploadOpen] = useState(false);
    const [stats, setStats] = useState({});
    const [statsLoading, setStatsLoading] = useState(true);

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0
    });

    const limit = 10;
    async function loadDashboard() {
        try {
            setStatsLoading(true);

            const res = await getJoiningDashboard();

            setStats(res.data || {});
        } catch {
            toast.error("Unable to load dashboard");
        } finally {
            setStatsLoading(false);
        }
    }

    async function loadJoinings(currentPage = page) {

        try {

            setLoading(true);

            const res = await getJoinings(
                currentPage,
                limit
            );


            setJoinings(
                res.data || []
            );


            setPagination({

                page: res.page || 1,

                totalPages: res.totalPages || 1,

                total: res.total || 0

            });


        }

        catch (err) {

            console.error(err);

            toast.error(
                "Unable to load joinings"
            );

        }

        finally {

            setLoading(false);

        }

    }
    useEffect(() => {

        loadJoinings(page);

    }, [page]);


    useEffect(() => {

        loadDashboard();

    }, []);
    const filtered = useMemo(() => {

        return joinings.filter(item => {

            const candidate =

                item.candidate?.user?.name ||

                item.candidate?.name ||

                "";

            const client =

                item.client?.companyName ||

                "";

            const matchSearch =

                candidate.toLowerCase().includes(search.toLowerCase()) ||

                client.toLowerCase().includes(search.toLowerCase());

            const matchStatus =

                !status ||

                item.status === status;

            return matchSearch && matchStatus;

        });

    }, [

        joinings,

        search,

        status,

    ]);
    async function handleApprove() {

        try {

            setSaving(true);

            await approveJoining(

                selected._id

            );

            toast.success(

                "Joining Approved"

            );

            setApproveOpen(false);

            loadJoinings(page);

        }

        catch {

            toast.error(

                "Unable to approve joining"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleUpload(file) {

        try {

            setSaving(true);

            const formData = new FormData();

            formData.append(

                "document",

                file

            );

            formData.append(

                "documentType",

                "Joining Document"

            );

            await uploadJoiningDocument(

                selected._id,

                formData

            );

            toast.success(

                "Document Uploaded"

            );

            setUploadOpen(false);

            loadJoinings();
            loadDashboard();

        }

        catch {

            toast.error(

                "Unable to upload document"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleDelete(id) {

        try {

            await deleteJoining(id);

            toast.success(

                "Joining Deleted"

            );

            loadJoinings();
            loadDashboard();

        }

        catch {

            toast.error(

                "Unable to delete joining"

            );

        }

    }

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Joining Management"

                    breadcrumb={[

                        {

                            label: "Dashboard",

                            href: "/admin/dashboard",

                        },

                        {

                            label: "Joinings",

                        },

                    ]}

                    showButton={false}

                />

                {/* Search */}
                <JoiningStats
                    stats={stats}
                    loading={statsLoading}
                />
                <div className="rounded-2xl border border-[#1D4ED8] bg-white p-5">

                    <JoiningSearch

                        search={search}

                        onSearch={setSearch}

                        status={status}

                        onStatus={setStatus}

                        onClear={() => {

                            setSearch("");

                            setStatus("");

                        }}

                    />

                </div>

                {

                    loading && (

                        <LoaderTable />

                    )

                }

                {

                    !loading &&

                    filtered.length === 0 && (

                        <EmptyState

                            title="No Joinings Found"

                            description="Joining records are not available."

                        />

                    )

                }

                {

                    !loading &&

                    filtered.length > 0 && (

                        <JoiningTable

                            joinings={filtered}

                            onView={(item) => {

                                window.location.href =

                                    `/admin/joinings/${item._id}`;

                            }}

                            onApprove={(item) => {

                                setSelected(item);

                                setApproveOpen(true);

                            }}

                            onUpload={(item) => {

                                setSelected(item);

                                setUploadOpen(true);

                            }}

                            onDelete={handleDelete}

                        />

                    )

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

                    perPage={limit}

                    label="Joinings"

                    onPageChange={(p) => {

                        setPage(p);

                    }}

                />
            </div>

            <JoiningModal

                open={approveOpen}

                joining={selected}

                loading={saving}

                onClose={() =>

                    setApproveOpen(false)

                }

                onSubmit={handleApprove}

            />

            <UploadDocumentModal

                open={uploadOpen}

                joining={selected}

                loading={saving}

                onClose={() =>

                    setUploadOpen(false)

                }

                onSubmit={handleUpload}

            />

        </>

    );

}