"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";

import ApplicationSearch from "../../components/admin/applications/ApplicationSearch";
import ApplicationTable from "../../components/admin/applications/ApplicationTable";

import StatusModal from "../../components/admin/applications/StatusModal";
import InterviewModal from "../../components/admin/applications/InterviewModal";
import InterviewFeedbackModal from "../../components/admin/applications/InterviewFeedbackModal";
import OfferModal from "../../components/admin/applications/OfferModal";

import {

    getApplications,

    deleteApplication,

    changeApplicationStatus,

    scheduleInterview,

    completeInterview,

    offerCandidate,

    markJoined,

} from "../../services/application.service";
import Pagination from "../../components/admin/common/Pagination";
export default function ApplicationPage() {

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [interviewMode, setInterviewMode] = useState("");

    const [selected, setSelected] = useState(null);

    const [statusOpen, setStatusOpen] = useState(false);

    const [interviewOpen, setInterviewOpen] = useState(false);

    const [feedbackOpen, setFeedbackOpen] = useState(false);

    const [offerOpen, setOfferOpen] = useState(false);
    const [pagination, setPagination] = useState({

        page: 1,

        limit: 10,

        total: 0,

        totalPages: 1

    });

    useEffect(() => {

        loadApplications();

    }, []);

    async function loadApplications(page = 1) {

        try {

            setLoading(true);

            const res = await getApplications(page, 10);


            setApplications(
                res.data || []
            );


            setPagination({

                page:
                    res.pagination?.page ||
                    res.page ||
                    1,

                limit:
                    res.pagination?.limit ||
                    10,

                total:
                    res.pagination?.total ||
                    res.total ||
                    res.count ||
                    0,

                totalPages:
                    res.pagination?.totalPages ||
                    Math.ceil(
                        (
                            res.pagination?.total ||
                            res.total ||
                            res.count ||
                            0
                        ) / 10
                    ) ||
                    1

            });


        } catch {

            toast.error(
                "Unable to load applications"
            );

        }

        finally {

            setLoading(false);

        }

    }

    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return applications.filter(item => {

            const candidate =

                item.candidate?.user?.name ||

                item.candidate?.name ||

                "";

            const job =

                item.job?.title ||

                "";

            const matchSearch =

                candidate.toLowerCase().includes(keyword) ||

                job.toLowerCase().includes(keyword);

            const matchStatus =

                !status ||

                item.status === status;

            const matchInterview =

                !interviewMode ||

                item.interviewMode === interviewMode;

            return (

                matchSearch &&

                matchStatus &&

                matchInterview

            );

        });

    }, [

        applications,

        search,

        status,

        interviewMode,

    ]);

    async function handleDelete(id) {

        try {

            await deleteApplication(id);

            toast.success("Application Deleted");

            loadApplications(
                pagination.page
            );

        }

        catch {

            toast.error("Delete Failed");

        }

    }

    async function handleStatus(data) {

        try {

            setSaving(true);

            await changeApplicationStatus(

                selected._id,

                data

            );

            toast.success("Status Updated");

            setStatusOpen(false);

            loadApplications();

        }

        finally {

            setSaving(false);

        }

    }

    async function handleInterview(data) {

        try {

            setSaving(true);

            await scheduleInterview(

                selected._id,

                data

            );

            toast.success("Interview Scheduled");

            setInterviewOpen(false);

            loadApplications();

        }

        finally {

            setSaving(false);

        }

    }

    async function handleFeedback(data) {

        try {

            setSaving(true);

            await completeInterview(

                selected._id,

                data

            );

            toast.success("Interview Completed");

            setFeedbackOpen(false);

            loadApplications();

        }

        finally {

            setSaving(false);

        }

    }

    async function handleOfferSubmit(data) {

        try {

            setSaving(true);

            await offerCandidate(

                selected._id,

                data

            );

            toast.success("Offer Generated Successfully");

            setOfferOpen(false);

            loadApplications();

        } catch (err) {

            toast.error(

                err?.response?.data?.message ||

                "Failed to Generate Offer"

            );

        } finally {

            setSaving(false);

        }

    }

    async function handleJoin(app) {

        try {

            await markJoined(app._id);

            toast.success("Candidate Joined");

            loadApplications();

        }

        catch {

            toast.error("Unable to update");

        }

    }

    return (

        <>

            <div className="space-y-6">
                <PageHeader

                    title="Applications"

                    breadcrumb={[
                        {
                            label: "Dashboard",
                            href: "/admin/dashboard"
                        },
                        {
                            label: "Applications"
                        }
                    ]}

                    showButton={false}

                />

                <div className="rounded-2xl border border-[#2563EB] bg-white p-5">

                    <ApplicationSearch

                        value={search}

                        onChange={setSearch}

                        status={status}

                        onStatusChange={setStatus}

                        interviewMode={interviewMode}

                        onInterviewModeChange={setInterviewMode}

                    />

                </div>

                {

                    filtered.length === 0 ?

                        (

                            <EmptyState

                                title="No Applications"

                                description="No job applications found."

                            />

                        )

                        :

                        (

                            <ApplicationTable

                                applications={filtered}

                                onView={(item) => {

                                    window.location.href = `/admin/applications/${item._id}`;

                                }}

                                onEdit={() => { }}

                                onDelete={handleDelete}

                                onStatus={(item) => {

                                    setSelected(item);

                                    setStatusOpen(true);

                                }}

                                onInterview={(item) => {

                                    setSelected(item);

                                    setInterviewOpen(true);

                                }}

                                onFeedback={(item) => {

                                    setSelected(item);

                                    setFeedbackOpen(true);

                                }}

                                onOffer={(item) => {

                                    setSelected(item);

                                    setOfferOpen(true);

                                }}

                                onJoin={handleJoin}

                            />

                        )

                }
                <Pagination

                    currentPage={pagination.page}

                    totalPages={pagination.totalPages}

                    totalRecords={pagination.total}

                    perPage={pagination.limit}

                    onPageChange={(page) => {

                        loadApplications(page);

                    }}

                    label="Applications"

                />
            </div>

            <StatusModal

                open={statusOpen}

                application={selected}

                loading={saving}

                onClose={() => setStatusOpen(false)}

                onSubmit={handleStatus}

            />

            <InterviewModal

                open={interviewOpen}

                application={selected}

                loading={saving}

                onClose={() => setInterviewOpen(false)}

                onSubmit={handleInterview}

            />

            <InterviewFeedbackModal

                open={feedbackOpen}

                application={selected}

                loading={saving}

                onClose={() => setFeedbackOpen(false)}

                onSubmit={handleFeedback}

            />

            <OfferModal

                open={offerOpen}

                application={selected}

                loading={saving}

                onClose={() => setOfferOpen(false)}

                onSubmit={handleOfferSubmit}

            />

        </>

    );

}