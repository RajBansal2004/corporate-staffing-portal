"use client";

import PageHeader from "../../components/admin/common/PageHeader";
import Pagination from "../../components/admin/common/Pagination";
import LeadTable from "../../components/admin/leads/LeadTable";

import useLead from "../../hooks/useLead";
import * as leadService from "../../services/lead.service";
import { useRouter } from "next/navigation";
import ViewLeadModal from "../../components/admin/leads/modals/ViewLeadModal";
import EditLeadModal from "../../components/admin/leads/modals/EditLeadModal";
import DeleteLeadModal from "../../components/admin/leads/modals/DeleteLeadModal";
import AssignLeadModal from "../../components/admin/leads/modals/AssignLeadModal";
import ConvertLeadModal from "../../components/admin/leads/modals/ConvertLeadModal";
import { useState } from "react";

export default function LeadPage() {
    const [selectedLead, setSelectedLead] = useState(null);
    const [editOpen, setEditOpen] = useState(false);
    const [viewOpen, setViewOpen] = useState(false);
    const [assignOpen, setAssignOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [convertOpen, setConvertOpen] = useState(false);
    const router = useRouter();
    const {

        dashboard,

        leads,

        loading,

        pagination,

        filters,

        setFilters,
        refresh,

    } = useLead();

    const changePage = (page) => {

        setFilters((prev) => ({

            ...prev,

            page,

        }));

    };
    const handleView = (lead) => {
        setSelectedLead(lead);
        setViewOpen(true);
    };

    const handleEdit = (lead) => {

        setSelectedLead(lead);

        setEditOpen(true);

    };

    const handleAssign = (lead) => {

        setSelectedLead(lead);

        setAssignOpen(true);

    };

    const handleFollowup = (lead) => {
        router.push(`/admin/leads/${lead._id}/followup`);
    };

    const handleNotes = (lead) => {
        router.push(`/admin/leads/${lead._id}/notes`);
    };

    const handleFiles = (lead) => {
        router.push(`/admin/leads/${lead._id}/files`);
    };

    const handleConvert = (lead) => {

        setSelectedLead(lead);

        setConvertOpen(true);

    };

    const handleDelete = (lead) => {

        setSelectedLead(lead);

        setDeleteOpen(true);

    };

    return (

        <div className="space-y-6">

            <PageHeader

                title="Lead Management"

                breadcrumb={[

                    {

                        label: "Dashboard",

                        href: "/admin",

                    },

                    {

                        label: "CRM",

                        href: "/admin/crm",

                    },

                    {

                        label: "Leads",

                    },

                ]}

                buttonText="Create Lead"

                buttonLink="/admin/leads/create"

            />

            {/* Stats */}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">

                <Stat
                    title="Total"
                    value={dashboard?.total}
                />

                <Stat
                    title="New"
                    value={dashboard?.newLeads}
                />

                <Stat
                    title="Assigned"
                    value={dashboard?.assigned}
                />

                <Stat
                    title="Proposal"
                    value={dashboard?.proposal}
                />

                <Stat
                    title="Won"
                    value={dashboard?.won}
                />

                <Stat
                    title="Lost"
                    value={dashboard?.lost}
                />

            </div>


            {/* Table */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <LeadTable

                    leads={leads}

                    loading={loading}
                    onView={handleView}
                    onEdit={handleEdit}
                    onAssign={handleAssign}
                    onFollowup={handleFollowup}
                    onNotes={handleNotes}
                    onFiles={handleFiles}
                    onConvert={handleConvert}
                    onDelete={handleDelete}

                />

                <Pagination

                    currentPage={pagination.page}

                    totalPages={pagination.totalPages}

                    totalRecords={pagination.total}

                    perPage={pagination.limit}

                    onPageChange={changePage}

                    label="Leads"

                />

            </div>
            <ViewLeadModal
                open={viewOpen}
                lead={selectedLead}
                onClose={() => {
                    setViewOpen(false);
                    setSelectedLead(null);
                }}
            />
            <EditLeadModal
                open={editOpen}
                lead={selectedLead}
                onClose={() => {
                    setEditOpen(false);

                    setSelectedLead(null);

                }}

                onSuccess={refresh}

            />
            <AssignLeadModal
                open={assignOpen}
                lead={selectedLead}
                onClose={() => {
                    setAssignOpen(false);
                    setSelectedLead(null);
                }}
                onSuccess={refresh}
            />
            <DeleteLeadModal
                open={deleteOpen}
                lead={selectedLead}
                onClose={() => {

                    setDeleteOpen(false);

                    setSelectedLead(null);

                }}
                onSuccess={refresh}
            />
            <ConvertLeadModal

                open={convertOpen}

                lead={selectedLead}

                onClose={() => {

                    setConvertOpen(false);

                    setSelectedLead(null);

                }}

                onSuccess={refresh}

            />
        </div>

    );

}

function Stat({ title, value }) {
    return (
        <div
            className="
                flex
                items-center
                justify-between
                rounded-xl
                border
                border-slate-200
                bg-white
                px-4
                py-3
                shadow-sm
                transition-all
                duration-300
                hover:border-[#0D3B8E]
                hover:shadow-md
            "
        >
            <span className="text-sm font-medium text-slate-600">
                {title}
            </span>

            <span className="text-xl font-bold text-[#0D3B8E]">
                {value ?? 0}
            </span>
        </div>
    );
}