"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import RequirementSearch from "../../components/admin/requirements/RequirementSearch";
import RequirementTable from "../../components/admin/requirements/RequirementTable";
import RequirementModal from "../../components/admin/requirements/RequirementModal";
import AssignRecruiterModal from "../../components/admin/requirements/AssignRecruiterModal";

import {

    getRequirements,

    createRequirement,

    updateRequirement,

    deleteRequirement,

    assignRecruiter,

} from "../../services/requirement.service";
import Pagination from "../../components/admin/common/Pagination";
export default function RequirementPage() {

    const [requirements, setRequirements] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [priority, setPriority] = useState("");

    const [service, setService] = useState("");

    const [open, setOpen] = useState(false);

    const [assignOpen, setAssignOpen] = useState(false);

    const [selected, setSelected] = useState(null);

    const [page, setPage] = useState(1);
    const [limit] = useState(10);

    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0,
    });
    async function loadRequirements() {

        try {

            setLoading(true);

            const res = await getRequirements(
                page,
                limit
            );


            setRequirements(
                res.data || []
            );


            setPagination({

                page: res.page || 1,

                totalPages:
                    res.totalPages || 1,

                total:
                    res.total || 0,

            });


        }
        catch {

            toast.error(
                "Unable to load requirements"
            );

        }
        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadRequirements();

    }, [page]);

    const filtered = useMemo(() => {

        return requirements.filter(item => {

            const keyword = search.toLowerCase();

            const matchSearch =

                item.requirementNo
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.jobTitle
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.jobLocation
                    ?.toLowerCase()
                    .includes(keyword)

                ||

                item.client?.companyName
                    ?.toLowerCase()
                    .includes(keyword);

            const matchStatus =

                !status ||

                item.status === status;

            const matchPriority =

                !priority ||

                item.priority === priority;

            const matchService =

                !service ||

                item.service === service;

            return (

                matchSearch &&

                matchStatus &&

                matchPriority &&

                matchService

            );

        });

    }, [

        requirements,

        search,

        status,

        priority,

        service,

    ]);

    async function handleSubmit(data) {

        try {

            setSaving(true);

            if (selected) {

                await updateRequirement(

                    selected._id,

                    data

                );

                toast.success(

                    "Requirement Updated"

                );

            }

            else {

                await createRequirement(data);

                toast.success(

                    "Requirement Created"

                );

            }

            setOpen(false);

            setSelected(null);

            loadRequirements();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to save"

            );

        }

        finally {

            setSaving(false);

        }

    }

    async function handleDelete(id) {

        try {

            await deleteRequirement(id);

            toast.success(

                "Requirement Deleted"

            );
            setPage(1);
            loadRequirements();

        }

        catch {

            toast.error(

                "Unable to delete"

            );

        }

    }

    async function handleAssign(userId) {

        try {

            setSaving(true);

            await assignRecruiter(

                selected._id,

                userId

            );

            toast.success(

                "Recruiter Assigned"

            );

            setAssignOpen(false);

            setSelected(null);

            loadRequirements();

        }

        catch {

            toast.error(

                "Unable to assign recruiter"

            );

        }

        finally {

            setSaving(false);

        }

    }

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Requirement"

                    breadcrumb={[
                        {
                            label: "Dashboard",
                            href: "/admin/dashboard"
                        },
                        {
                            label: "Requirement"
                        }
                    ]}

                    buttonText="New Requirement"

                    buttonLink="/admin/requirements/create"

                />

                {/* Top */}

                <div className="flex flex-col gap-4 rounded-2xl border border-[#1D4ED8] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">

                    <RequirementSearch

                        value={search}

                        onChange={setSearch}

                        status={status}

                        onStatusChange={setStatus}

                        priority={priority}

                        onPriorityChange={setPriority}

                        service={service}

                        onServiceChange={setService}

                    />

                </div>

                {

                    filtered.length === 0

                        ?

                        <EmptyState

                            title="No Requirements"

                            description="No requirement found."

                        />

                        :

                        <RequirementTable

                            requirements={filtered}

                            onView={(item) => {

                                setSelected(item);

                                setOpen(true);

                            }}

                            onEdit={(item) => {

                                setSelected(item);

                                setOpen(true);

                            }}

                            onAssign={(item) => {

                                setSelected(item);

                                setAssignOpen(true);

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

                    label="Requirements"

                />

            </div>

            {/* Create / Edit */}

            <RequirementModal

                open={open}

                loading={saving}

                defaultValues={selected}

                title={

                    selected

                        ?

                        "Update Requirement"

                        :

                        "Create Requirement"

                }

                onClose={() => {

                    setOpen(false);

                    setSelected(null);

                }}

                onSubmit={handleSubmit}

            />

            {/* Assign */}

            <AssignRecruiterModal

                open={assignOpen}

                loading={saving}

                requirement={selected}

                onClose={() => {

                    setAssignOpen(false);

                    setSelected(null);

                }}

                onSubmit={handleAssign}

            />

        </>

    );

}