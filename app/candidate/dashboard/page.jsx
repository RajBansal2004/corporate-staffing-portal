"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {

    User,

    FileText,

    CheckCircle2,

    XCircle,

    Trophy,

    Eye,

    Upload,
    CalendarDays,
    BadgeCheck,

} from "lucide-react";

import { toast } from "sonner";

import Loader from "../../components/admin/common/LoaderTable";

import { getDashboard } from "../../services/candidate.service";
import DashboardStatCard from "../../components/candidate/DashboardStatCard";
import CandidateProfileCard from "../../components/candidate/CandidateProfileCard";
import CandidateInterviewCard from "../../components/candidate/CandidateInterviewCard";
import CandidateResumeCard from "../../components/candidate/CandidateResumeCard";
import CandidateQuickActions from "../../components/candidate/CandidateQuickActions";
import CandidateApplications from "../../components/candidate/CandidateApplications";

export default function CandidateDashboardPage() {

    const [loading, setLoading] = useState(true);

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            setLoading(true);

            const res = await getDashboard();

            setDashboard(res.data);

        } catch {

            toast.error("Unable to load dashboard");

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    const profile = dashboard.profile;

    return (

        <div className="space-y-8">

            {/* Welcome */}

            <div
                className="
  relative
  overflow-hidden
  rounded-3xl
  bg-gradient-to-r
  from-[#0B2A66]
  via-[#0D3B8E]
  to-[#1B64D8]
  p-8
  lg:p-10
  text-white
  shadow-2xl
  "
            >

                {/* Background */}

                <div
                    className="
    absolute
    -right-16
    -top-16
    h-72
    w-72
    rounded-full
    bg-white/10
    blur-3xl
    "
                />

                <div
                    className="
    absolute
    right-24
    bottom-0
    h-48
    w-48
    rounded-full
    bg-blue-300/10
    blur-3xl
    "
                />

                <div className="relative z-10">

                    <div
                        className="
      flex
      flex-col
      lg:flex-row
      justify-between
      gap-8
      "
                    >

                        {/* Left */}

                        <div>

                            <span
                                className="
          inline-flex
          items-center
          rounded-full
          bg-white/15
          px-4
          py-2
          text-sm
          backdrop-blur
          "
                            >
                                👋 Welcome Back
                            </span>

                            <h1
                                className="
          mt-5
          text-4xl
          lg:text-5xl
          font-bold
          "
                            >
                                {profile.user?.name}
                            </h1>

                            <p
                                className="
          mt-3
          max-w-xl
          text-blue-100
          leading-7
          "
                            >
                                Manage your profile, upload resume,
                                track applications and monitor your
                                interview progress from one place.
                            </p>

                        </div>

                        {/* Right */}

                        <div
                            className="
        grid
        grid-cols-2
        gap-4
        min-w-[300px]
        "
                        >

                            <MiniCard
                                title="Profile"

                                value={`${calculateProfile(profile)}%`}

                                subtitle="Completed"
                            />

                            <MiniCard
                                title="Resume"

                                value={
                                    profile.resume?.url
                                        ? "Uploaded"
                                        : "Pending"
                                }

                                subtitle="Status"
                            />

                            <MiniCard
                                title="Applications"

                                value={dashboard.totalApplications}

                                subtitle="Applied"
                            />

                            <MiniCard
                                title="Selected"

                                value={dashboard.selected}

                                subtitle="Jobs"
                            />

                        </div>

                    </div>

                </div>

            </div>

            {/* Statistics */}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                <DashboardStatCard
                    title="Applications"
                    value={dashboard?.totalApplications ?? 0}
                    subtitle="Jobs Applied"
                    icon={FileText}
                    color="blue"
                />
                <DashboardStatCard
                    title="Interview"
                    value={dashboard?.interview ?? 0}
                    subtitle="Scheduled"
                    icon={CalendarDays}
                    color="yellow"
                />

                <DashboardStatCard
                    title="Selected"
                    value={dashboard?.selected ?? 0}
                    subtitle="Congratulations"
                    icon={BadgeCheck}
                    color="green"
                />

                <DashboardStatCard
                    title="Rejected"
                    value={dashboard?.rejected ?? 0}
                    subtitle="Keep Improving"
                    icon={XCircle}
                    color="red"
                />



            </div>

            {/* Profile */}

            <div className="grid lg:grid-cols-3 gap-6">

                <div>

                    <CandidateProfileCard

                        profile={profile}

                    />

                </div>

                <div className="lg:col-span-2">

                    <div className="space-y-6">

                        <CandidateQuickActions />

                        <div className="grid lg:grid-cols-2 gap-6">

                            <CandidateResumeCard

                                profile={profile}

                            />

                            <CandidateInterviewCard

                                interview={dashboard.nextInterview}

                            />

                        </div>

                    </div>

                </div>

            </div>


            {/* Recent Applications */}

            <CandidateApplications

                applications={dashboard.recentApplications}

            />

        </div>

    );

}

/* Components */
function calculateProfile(profile) {

    let total = 10;

    let completed = 0;

    if (profile.user?.name) completed++;

    if (profile.user?.email) completed++;

    if (profile.user?.mobile) completed++;

    if (profile.qualification) completed++;

    if (profile.currentLocation) completed++;

    if (profile.skills?.length) completed++;

    if (profile.resume?.url) completed++;

    if (profile.profileImage?.url) completed++;

    if (profile.linkedin) completed++;

    if (profile.github || profile.portfolio) completed++;

    return Math.round(
        (completed / total) * 100
    );

}


function MiniCard({

    title,

    value,

    subtitle,

}) {

    return (

        <div
            className="
            rounded-2xl
            bg-white/10
            backdrop-blur
            border
            border-white/20
            p-5
            "
        >

            <p className="text-sm text-blue-100">

                {title}

            </p>

            <h3 className="mt-2 text-2xl font-bold">

                {value}

            </h3>

            <p className="mt-1 text-xs text-blue-200">

                {subtitle}

            </p>

        </div>

    );

}