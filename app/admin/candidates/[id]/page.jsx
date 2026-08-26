"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

import {
    User,
    Mail,
    Phone,
    GraduationCap,
    Briefcase,
    MapPin,
    IndianRupee,
    Globe,
    FileText,
    Pencil,
} from "lucide-react";

import {
    FaLinkedin,
    FaGithub,
    FaGlobe,
} from "react-icons/fa";

import { toast } from "sonner";

import PageHeader from "../../../components/admin/common/PageHeader";

import { getCandidate } from "../../../services/candidate.service";

export default function CandidateDetailsPage() {

    const { id } = useParams();

    const [candidate, setCandidate] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadCandidate();

    }, [id]);

    async function loadCandidate() {

        try {

            setLoading(true);

            const res = await getCandidate(id);

            setCandidate(res.data);

        } catch {

            toast.error("Unable to load candidate");

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10">

                Loading...

            </div>

        );

    }

    return (
        <div className="space-y-6">

            <PageHeader
                title="Candidate Details"
                breadcrumb={[
                    {
                        label: "Candidates",
                        href: "/admin/candidates",
                    },
                    {
                        label: candidate.user?.name,
                    },
                ]}
                buttonText="Edit Candidate"
                buttonLink={`/admin/candidates/${candidate._id}/edit`}
                buttonIcon={<Pencil size={18} />}
            />

            {/* Hero */}

            <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D3B8E] via-[#2563EB] to-[#2563EB] shadow-xl">

                <div className="p-8">

                    <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

                        {/* Image */}

                        <div>

                            {candidate.profileImage?.url ? (

                                <img
                                    src={candidate.profileImage.url}
                                    alt=""
                                    className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-lg"
                                />

                            ) : (

                                <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-white bg-white">

                                    <User
                                        size={70}
                                        className="text-[#0D3B8E]"
                                    />

                                </div>

                            )}

                        </div>

                        {/* Details */}

                        <div className="flex-1 text-white">

                            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                                <div>

                                    <h1 className="text-4xl font-bold">

                                        {candidate.user?.name}

                                    </h1>

                                    <p className="mt-2 text-blue-100">

                                        {candidate.qualification}

                                    </p>

                                </div>

                                <span
                                    className={`rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide ${candidate.status === "Selected"
                                        ? "bg-green-500"
                                        : candidate.status === "Rejected"
                                            ? "bg-red-500"
                                            : candidate.status === "Interview"
                                                ? "bg-yellow-500"
                                                : "bg-white text-[#0D3B8E]"
                                        }`}
                                >
                                    {candidate.status}
                                </span>

                            </div>

                            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

                                <div className="flex items-center gap-3">

                                    <Mail />

                                    <div>

                                        <div className="text-xs uppercase text-blue-200">

                                            Email

                                        </div>

                                        <div className="font-medium">

                                            {candidate.user?.email}

                                        </div>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <Phone />

                                    <div>

                                        <div className="text-xs uppercase text-blue-200">

                                            Mobile

                                        </div>

                                        <div className="font-medium">

                                            {candidate.user?.mobile}

                                        </div>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <MapPin />

                                    <div>

                                        <div className="text-xs uppercase text-blue-200">

                                            Location

                                        </div>

                                        <div className="font-medium">

                                            {candidate.currentLocation}

                                        </div>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <Briefcase />

                                    <div>

                                        <div className="text-xs uppercase text-blue-200">

                                            Experience

                                        </div>

                                        <div className="font-medium">

                                            {candidate.experience} Years

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Statistics */}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <StatCard
                    title="Qualification"
                    value={candidate.qualification}
                    icon={<GraduationCap size={24} />}
                    color="blue"
                />

                <StatCard
                    title="Experience"
                    value={`${candidate.experience} Years`}
                    icon={<Briefcase size={24} />}
                    color="green"
                />

                <StatCard
                    title="Expected Salary"
                    value={`₹ ${candidate.expectedSalary?.toLocaleString()}`}
                    icon={<IndianRupee size={24} />}
                    color="orange"
                />

                <StatCard
                    title="Current Salary"
                    value={`₹ ${candidate.currentSalary?.toLocaleString()}`}
                    icon={<IndianRupee size={24} />}
                    color="purple"
                />

            </div>
            {/* Professional Information */}

            <div className="grid gap-6 lg:grid-cols-2">

                <div className="rounded-3xl bg-white p-7 shadow-sm">

                    <h2 className="mb-6 text-xl font-bold">
                        Professional Information
                    </h2>

                    <div className="space-y-4">

                        <InfoCard
                            icon={<GraduationCap size={18} />}
                            label="Qualification"
                            value={candidate.qualification}
                        />

                        <InfoCard
                            icon={<Briefcase size={18} />}
                            label="Experience"
                            value={`${candidate.experience} Years`}
                        />

                        <InfoCard
                            icon={<MapPin size={18} />}
                            label="Current Location"
                            value={candidate.currentLocation}
                        />

                        <InfoCard
                            icon={<IndianRupee size={18} />}
                            label="Expected Salary"
                            value={`₹ ${candidate.expectedSalary?.toLocaleString()}`}
                        />

                        <InfoCard
                            icon={<IndianRupee size={18} />}
                            label="Current Salary"
                            value={`₹ ${candidate.currentSalary?.toLocaleString()}`}
                        />

                    </div>

                </div>

                <div className="rounded-3xl border bg-white p-7 shadow-sm">

                    <h2 className="mb-6 text-xl font-bold">
                        Contact Information
                    </h2>

                    <div className="space-y-4">

                        <InfoCard
                            icon={<Mail size={18} />}
                            label="Email"
                            value={candidate.user?.email}
                        />

                        <InfoCard
                            icon={<Phone size={18} />}
                            label="Mobile"
                            value={candidate.user?.mobile}
                        />

                        <InfoCard
                            icon={<User size={18} />}
                            label="Status"
                            value={candidate.status}
                        />

                    </div>

                </div>

            </div>

            {/* Skills */}

            {/* Skills */}

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <h2 className="text-2xl font-bold text-slate-800">

                            Professional Skills

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Technical and professional expertise of the candidate.

                        </p>

                    </div>

                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow">

                        {candidate.skills?.length || 0} Skills

                    </span>

                </div>

                {candidate.skills?.length ? (

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        {candidate.skills.map((skill, index) => (

                            <div
                                key={index}
                                className="
                        group
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        border
                        border-slate-200
                        bg-slate-50
                        p-4
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:border-blue-300
                        hover:bg-blue-50
                        hover:shadow-md
                    "
                            >

                                <div className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-100
                        text-lg
                        font-bold
                        text-blue-700
                        transition
                        group-hover:bg-blue-600
                        group-hover:text-white
                    ">

                                    {skill.charAt(0).toUpperCase()}

                                </div>

                                <div>

                                    <h4 className="font-semibold text-slate-800">

                                        {skill}

                                    </h4>

                                    <p className="text-xs text-slate-500">

                                        Professional Skill

                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 py-16">

                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-3xl">

                            💼

                        </div>

                        <h3 className="text-lg font-semibold text-slate-700">

                            No Skills Added

                        </h3>

                        <p className="mt-2 text-sm text-slate-500">

                            This candidate has not added any professional skills yet.

                        </p>

                    </div>

                )}

            </div>

            {/* Social */}

            <div className="grid gap-6 md:grid-cols-3">

                <SocialCard
                    title="LinkedIn"
                    icon={<FaLinkedin size={24} className="text-[#2563EB]" />}
                    value={candidate.linkedin}
                />

                <SocialCard
                    title="GitHub"
                    icon={<FaGithub size={24} />}
                    value={candidate.github}
                />

                <SocialCard
                    title="Portfolio"
                    icon={<FaGlobe size={24} className="text-green-600" />}
                    value={candidate.portfolio}
                />

            </div>

            {/* Resume */}

            <div className="rounded-3xl border bg-white p-7 shadow-sm">

                <div className="flex items-center justify-between">

                    <div>

                        <h2 className="text-xl font-bold">

                            Resume

                        </h2>

                        <p className="text-sm text-slate-500">

                            Candidate Resume

                        </p>

                    </div>

                    {

                        candidate.resume?.url && (

                            <a

                                href={candidate.resume.url}

                                target="_blank"

                                rel="noopener noreferrer"

                                className="rounded-xl bg-[#0D3B8E] px-6 py-3 text-white"

                            >

                                View Resume

                            </a>

                        )

                    }

                </div>

            </div>

        </div>

    );

}
function StatCard({ title, value, icon, color }) {

    const colors = {
        blue: "bg-blue-100 text-blue-600",
        green: "bg-green-100 text-green-600",
        orange: "bg-orange-100 text-orange-600",
        purple: "bg-purple-100 text-purple-600",
    };

    return (

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-slate-500">

                        {title}

                    </p>

                    <h3 className="mt-2 text-2xl font-bold">

                        {value}

                    </h3>

                </div>

                <div className={`rounded-2xl p-4 ${colors[color]}`}>

                    {icon}

                </div>

            </div>

        </div>

    );

}

function InfoCard({ icon, label, value }) {

    return (

        <div className="flex items-start gap-4 rounded-2xl border p-4">

            <div className="rounded-xl bg-blue-100 p-3 text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <div className="text-sm text-slate-500">

                    {label}

                </div>

                <div className="font-semibold">

                    {value || "-"}

                </div>

            </div>

        </div>

    );

}

function SocialCard({ title, icon, value }) {

    return (

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

            <div className="mb-4 flex items-center gap-3">

                {icon}

                <h3 className="font-semibold">

                    {title}

                </h3>

            </div>

            {

                value ? (

                    <a
                        href={value}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-blue-600 hover:underline"
                    >
                        {value}
                    </a>

                ) : (

                    <span className="text-slate-400">

                        Not Available

                    </span>

                )

            }

        </div>

    );

}