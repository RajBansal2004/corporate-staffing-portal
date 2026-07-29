"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
    Briefcase,
    Building2,
    Users,
    MapPin,
    CalendarDays,
    IndianRupee,
    UserCheck,
    FileText,
    BadgeAlert,
    UserPlus,
} from "lucide-react";

import PageHeader from "../../../components/admin/common/PageHeader";
import Loader from "../../../components/admin/common/LoaderTable";

import { getRequirement } from "../../../services/requirement.service";

import {
    getRequirementApplications,
    createApplication,
} from "../../../services/application.service";
import {
    changeApplicationStatus,
    scheduleInterview,
    completeInterview,
    offerCandidate,
    markJoined,
} from "../../../services/application.service";
import { toast } from "sonner";
import AssignCandidateModal from "../../../components/admin/requirements/AssignCandidateModal";
import StatusModal from "../../../components/admin/applications/StatusModal";
import InterviewModal from "../../../components/admin/applications/InterviewModal";
import InterviewFeedbackModal from "../../../components/admin/applications/InterviewFeedbackModal";
import OfferModal from "../../../components/admin/applications/OfferModal";
export default function RequirementDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [requirement, setRequirement] = useState(null);
    const [applications, setApplications] = useState([]);
    const [selected, setSelected] = useState(null);

    const [statusOpen, setStatusOpen] = useState(false);

    const [interviewOpen, setInterviewOpen] = useState(false);

    const [feedbackOpen, setFeedbackOpen] = useState(false);

    const [offerOpen, setOfferOpen] = useState(false);
    const [candidateOpen, setCandidateOpen] = useState(false);

    useEffect(() => {

        if (id) {
            loadRequirement();
            loadApplications();
        }

    }, [id]);

    async function loadRequirement() {

        try {

            setLoading(true);

            const res = await getRequirement(id);

            setRequirement(res.data);

        }

        finally {

            setLoading(false);

        }

    }
    async function loadApplications() {

        try {

            const res = await getRequirementApplications(id);

            setApplications(res.data || []);

        } catch {

            toast.error("Unable to load applications");

        }

    }

    async function handleAssignCandidate(candidateId) {

        try {

            setSaving(true);

            await createApplication({

                candidate: candidateId,

                requirement: requirement._id,

            });

            toast.success("Candidate Assigned Successfully");

            setCandidateOpen(false);

            loadApplications();

            loadRequirement();

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to assign candidate"

            );

        } finally {

            setSaving(false);

        }

    }
    async function handleStatus(data) {

        try {

            setSaving(true);

            await changeApplicationStatus(selected._id, data);

            toast.success("Status Updated");

            setStatusOpen(false);

            loadApplications();

        } finally {

            setSaving(false);

        }

    }

    async function handleInterview(data) {

        try {

            setSaving(true);

            await scheduleInterview(selected._id, data);

            toast.success("Interview Scheduled");

            setInterviewOpen(false);

            loadApplications();

        } finally {

            setSaving(false);

        }

    }

    async function handleFeedback(data) {

        try {

            setSaving(true);

            await completeInterview(selected._id, data);

            toast.success("Interview Completed");

            setFeedbackOpen(false);

            loadApplications();

        } finally {

            setSaving(false);

        }

    }

    async function handleOffer(data) {

        try {

            setSaving(true);

            await offerCandidate(selected._id, data);

            toast.success("Offer Released");

            setOfferOpen(false);

            loadApplications();

        } finally {

            setSaving(false);

        }

    }

    async function handleJoin(app) {

        try {

            await markJoined(app._id);

            toast.success("Candidate Joined");

            loadApplications();

            loadRequirement();

        } catch {

            toast.error("Unable to update");

        }

    }

    if (loading)

        return <Loader />;

    if (!requirement)

        return null;

    return (

        <div className="space-y-6">

            <PageHeader

                title="Requirement Details"

                breadcrumb={[

                    {

                        label: "Requirements",

                        href: "/admin/requirements",

                    },

                    {

                        label: requirement.requirementNo,

                    },

                ]}

                buttonText="Add Candidate"
                buttonIcon={<UserPlus size={18} />}
                showButton={true}
                onButtonClick={() => setCandidateOpen(true)}

            />

            <div className="rounded-2xl border bg-white p-8">

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                    <Info

                        icon={<Briefcase size={18} />}

                        title="Requirement No"

                        value={requirement.requirementNo}

                    />

                    <Info

                        icon={<Building2 size={18} />}

                        title="Client"

                        value={

                            requirement.client

                                ?.companyName

                        }

                    />

                    <Info

                        icon={<FileText size={18} />}

                        title="Job Title"

                        value={requirement.jobTitle}

                    />

                    <Info

                        icon={<Users size={18} />}

                        title="Vacancies"

                        value={`${requirement.filledVacancies}/${requirement.vacancies}`}

                    />

                    <Info

                        icon={<MapPin size={18} />}

                        title="Location"

                        value={requirement.jobLocation}

                    />

                    <Info

                        icon={<IndianRupee size={18} />}

                        title="Salary"

                        value={`₹ ${requirement.salaryMin} - ₹ ${requirement.salaryMax}`}

                    />

                    <Info

                        icon={<CalendarDays size={18} />}

                        title="Joining"

                        value={

                            requirement.joiningDate

                                ?

                                new Date(

                                    requirement.joiningDate

                                ).toLocaleDateString()

                                :

                                "-"

                        }

                    />

                    <Info

                        icon={<UserCheck size={18} />}

                        title="Recruiter"

                        value={

                            requirement

                                .assignedRecruiter

                                ?.name ||

                            "Not Assigned"

                        }

                    />

                    <Info

                        icon={<BadgeAlert size={18} />}

                        title="Priority"

                        value={requirement.priority}

                    />

                </div>

            </div>

            <div className="grid gap-6 lg:grid-cols-2">

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-4 text-lg font-bold">

                        Skills

                    </h3>

                    <div className="flex flex-wrap gap-2">

                        {

                            requirement.skills?.map(

                                skill => (

                                    <span

                                        key={skill}

                                        className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"

                                    >

                                        {skill}

                                    </span>

                                )

                            )

                        }

                    </div>

                </div>

                <div className="rounded-2xl border bg-white p-6">

                    <h3 className="mb-4 text-lg font-bold">

                        Description

                    </h3>

                    <p className="whitespace-pre-wrap text-slate-600">

                        {

                            requirement.description ||

                            "No description"

                        }

                    </p>

                </div>

            </div>

            <div className="rounded-2xl border bg-white p-6">

                <div className="mb-6 flex items-center justify-between">

                    <div>

                        <h3 className="text-xl font-bold text-slate-800">
                            Candidate Applications
                        </h3>

                        <p className="text-sm text-slate-500">
                            Total {applications.length} Candidate(s)
                        </p>

                    </div>

                    <button
                        onClick={() => setCandidateOpen(true)}
                        className="rounded-xl bg-[#0D3B8E] px-5 py-2 font-medium text-white hover:bg-[#1149ab]"
                    >
                        + Assign Candidate
                    </button>

                </div>

                {
                    applications.length === 0 ?

                        <div className="py-10 text-center text-slate-500">

                            No Candidate Assigned

                        </div>

                        :

                        <div className="overflow-x-auto">

                            <table className="min-w-full">

                                <thead className="bg-slate-100">

                                    <tr>

                                        <th className="px-4 py-3 text-left">Candidate</th>

                                        <th className="px-4 py-3 text-center">Status</th>

                                        <th className="px-4 py-3 text-center">Interview</th>

                                        <th className="px-4 py-3 text-center">Offer</th>

                                        <th className="px-4 py-3 text-center">Joining</th>

                                        <th className="px-4 py-3 text-center">Actions</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        applications.map((app) => (

                                            <tr
                                                key={app._id}
                                                className="border-b hover:bg-slate-50"
                                            >

                                                {/* Candidate */}

                                                <td className="px-4 py-4">

                                                    <div className="font-semibold">

                                                        {app.candidate?.user?.name || "-"}

                                                    </div>

                                                    <div className="text-sm text-slate-500">

                                                        {app.candidate?.user?.mobile || "-"}

                                                    </div>

                                                    <div className="text-xs text-slate-400">

                                                        {app.candidate?.qualification || "-"}

                                                    </div>

                                                </td>

                                                {/* Status */}

                                                <td className="px-4 py-4 text-center">

                                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

                                                        {app.status}

                                                    </span>

                                                </td>

                                                {/* Interview */}

                                                <td className="px-4 py-4 text-center">

                                                    {

                                                        app.interviewDate

                                                            ?

                                                            new Date(app.interviewDate).toLocaleDateString()

                                                            :

                                                            <span className="text-slate-400">

                                                                Not Scheduled

                                                            </span>

                                                    }

                                                </td>

                                                {/* Offer */}

                                                <td className="px-4 py-4 text-center">

                                                    {

                                                        app.offeredSalary > 0

                                                            ?

                                                            `₹ ${app.offeredSalary}`

                                                            :

                                                            "-"

                                                    }

                                                </td>

                                                {/* Joining */}

                                                <td className="px-4 py-4 text-center">

                                                    {

                                                        app.joiningDate

                                                            ?

                                                            new Date(app.joiningDate).toLocaleDateString()

                                                            :

                                                            "-"

                                                    }

                                                </td>

                                                {/* Actions */}

                                                <td className="px-4 py-4">

                                                    <div className="flex justify-center gap-2">

                                                        <button

                                                            onClick={() => {

                                                                setSelected(app);

                                                                setStatusOpen(true);

                                                            }}

                                                            className="rounded-lg bg-slate-100 px-3 py-2 text-xs hover:bg-slate-200"

                                                        >

                                                            Status

                                                        </button>

                                                        <button

                                                            onClick={() => {

                                                                setSelected(app);

                                                                setInterviewOpen(true);

                                                            }}

                                                            className="rounded-lg bg-blue-100 px-3 py-2 text-xs text-blue-700 hover:bg-blue-200"

                                                        >

                                                            Interview

                                                        </button>

                                                        <button

                                                            onClick={() => {

                                                                setSelected(app);

                                                                setOfferOpen(true);

                                                            }}

                                                            className="rounded-lg bg-green-100 px-3 py-2 text-xs text-green-700 hover:bg-green-200"

                                                        >

                                                            Offer

                                                        </button>

                                                        <button

                                                            onClick={() => handleJoin(app)}

                                                            className="rounded-lg bg-purple-100 px-3 py-2 text-xs text-purple-700 hover:bg-purple-200"

                                                        >

                                                            Join

                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setSelected(app);
                                                                setFeedbackOpen(true);
                                                            }}
                                                            className="rounded-lg bg-yellow-100 px-3 py-2 text-xs text-yellow-700 hover:bg-yellow-200"
                                                        >
                                                            Feedback
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        ))
                                    }

                                </tbody>

                            </table>

                        </div>

                }

            </div>
            <AssignCandidateModal

                open={candidateOpen}

                requirement={requirement}

                loading={saving}

                onClose={() => setCandidateOpen(false)}

                onSubmit={handleAssignCandidate}

            />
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
                onSubmit={handleOffer}
            />
        </div>

    );

}

function Info({

    icon,

    title,

    value,

}) {

    return (

        <div className="flex gap-3">

            <div className="mt-1 text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <div className="text-sm text-slate-500">

                    {title}

                </div>

                <div className="mt-1 font-semibold">

                    {value || "-"}

                </div>

            </div>

        </div>

    );

}