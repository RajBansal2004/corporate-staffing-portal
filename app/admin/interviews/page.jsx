"use client";

import { useEffect, useMemo, useState } from "react";

import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import LoaderTable from "../../components/admin/common/LoaderTable";

import InterviewSearch from "../../components/admin/interviews/InterviewSearch";
import InterviewTable from "../../components/admin/interviews/InterviewTable";

import InterviewModal from "../../components/admin/applications/InterviewModal";
import InterviewFeedbackModal from "../../components/admin/applications/InterviewFeedbackModal";

import NextRoundModal from "../../components/admin/interviews/NextRoundModal";
import RejectModal from "../../components/admin/interviews/RejectModal";

import {

    getInterviews,

    rescheduleInterview,

    completeInterview,

    scheduleNextRound,

    selectCandidate,

    rejectCandidate,

} from "../../services/interview.service";
import Pagination from "../../components/admin/common/Pagination";
export default function InterviewPage() {

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [interviews, setInterviews] = useState([]);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [type, setType] = useState("");

    const [rescheduleOpen, setRescheduleOpen] = useState(false);

    const [completeOpen, setCompleteOpen] = useState(false);

    const [nextRoundOpen, setNextRoundOpen] = useState(false);

    const [rejectOpen, setRejectOpen] = useState(false);
    const [pagination, setPagination] = useState({

        page: 1,

        limit: 10,

        total: 0,

        totalPages: 1

    });

    useEffect(() => {

        loadInterviews();

    }, []);

    async function loadInterviews(page = 1) {

        try {

            setLoading(true);

            const res = await getInterviews(
                page,
                10
            );


            setInterviews(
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
                "Unable to load interviews"
            );

        }

        finally {

            setLoading(false);

        }

    }
    const filtered = useMemo(() => {

        return interviews.filter(item => {

            const candidate =

                item.candidate?.name ||

                item.candidate?.user?.name ||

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

            const matchType =

                !type ||

                item.interviewMode === type;

            return (

                matchSearch &&

                matchStatus &&

                matchType

            );

        });

    }, [

        interviews,

        search,

        status,

        type,

    ]);
    async function handleReschedule(data) {

        try {

            setSaving(true);

            await rescheduleInterview(

                selected._id,

                data

            );

            toast.success("Interview Rescheduled");

            setRescheduleOpen(false);

            loadInterviews();

        }

        finally {

            setSaving(false);

        }

    }
    async function handleComplete(data) {

        try {

            setSaving(true);

            await completeInterview(

                selected._id,

                data

            );

            toast.success("Interview Completed");

            setCompleteOpen(false);

            loadInterviews();

        }

        finally {

            setSaving(false);

        }

    }
    async function handleNextRound(data) {

        try {

            setSaving(true);

            await scheduleNextRound(

                selected._id,

                data

            );

            toast.success("Next Round Scheduled");

            setNextRoundOpen(false);

            loadInterviews();

        }

        finally {

            setSaving(false);

        }

    }
    async function handleSelect(interview) {

        try {

            await selectCandidate(interview._id);

            toast.success("Candidate Selected");

            loadInterviews();

        }

        catch {

            toast.error("Unable to select");

        }

    }
    async function handleReject(data) {

        try {

            setSaving(true);

            await rejectCandidate(

                selected._id,

                data

            );

            toast.success("Candidate Rejected");

            setRejectOpen(false);

            loadInterviews();

        }

        finally {

            setSaving(false);

        }

    }
    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Interview Management"

                    breadcrumb={[

                        {

                            label: "Dashboard",

                            href: "/admin/dashboard",

                        },

                        {

                            label: "Interviews",

                        },

                    ]}

                    showButton={false}

                />

                {/* Search */}

                <div className="rounded-2xl border border-[#2563EB] bg-white p-5">

                    <InterviewSearch

                        search={search}

                        onSearch={setSearch}

                        status={status}

                        onStatus={setStatus}

                        type={type}

                        onType={setType}

                        onClear={() => {

                            setSearch("");

                            setStatus("");

                            setType("");

                        }}

                    />

                </div>

                {/* Loading */}

                {

                    loading && (

                        <LoaderTable />

                    )

                }

                {/* Empty */}

                {

                    !loading &&

                    filtered.length === 0 && (

                        <EmptyState

                            title="No Interviews Found"

                            description="Interview records are not available."

                        />

                    )

                }

                {/* Table */}

                {

                    !loading &&

                    filtered.length > 0 && (

                        <InterviewTable

                            interviews={filtered}

                            onView={(item) => {

                                window.location.href =

                                    `/admin/interviews/${item._id}`;

                            }}

                            onReschedule={(item) => {

                                setSelected(item);

                                setRescheduleOpen(true);

                            }}

                            onComplete={(item) => {

                                setSelected(item);

                                setCompleteOpen(true);

                            }}

                            onNextRound={(item) => {

                                setSelected(item);

                                setNextRoundOpen(true);

                            }}

                            onSelect={handleSelect}

                            onReject={(item) => {

                                setSelected(item);

                                setRejectOpen(true);

                            }}

                        />

                    )

                }
                <Pagination

                    currentPage={pagination.page}

                    totalPages={pagination.totalPages}

                    totalRecords={pagination.total}

                    perPage={pagination.limit}

                    onPageChange={(page) => {

                        loadInterviews(page);

                    }}

                    label="Interviews"

                />
            </div>
            <InterviewModal

                open={rescheduleOpen}

                application={selected}

                loading={saving}

                onClose={() =>

                    setRescheduleOpen(false)

                }

                onSubmit={handleReschedule}

            />

            <InterviewFeedbackModal

                open={completeOpen}

                application={selected}

                loading={saving}

                onClose={() =>

                    setCompleteOpen(false)

                }

                onSubmit={handleComplete}

            />

            <NextRoundModal

                open={nextRoundOpen}

                interview={selected}

                loading={saving}

                onClose={() =>

                    setNextRoundOpen(false)

                }

                onSubmit={handleNextRound}

            />

            <RejectModal

                open={rejectOpen}

                interview={selected}

                loading={saving}

                onClose={() =>

                    setRejectOpen(false)

                }

                onSubmit={handleReject}

            />

        </>

    );

}