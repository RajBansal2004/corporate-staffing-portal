"use client";

import { useEffect, useState } from "react";

import {
    User,
    FileText,
    XCircle,
    Trophy,
    CalendarDays,
    BadgeCheck,
    Briefcase,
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


// =====================================================
// DEFAULT PROFILE
// =====================================================

const DEFAULT_PROFILE = {
    user: {
        name: "",
        email: "",
        mobile: "",
    },

    qualification: "",

    currentLocation: "",

    skills: [],

    resume: {
        url: "",
    },

    profileImage: {
        url: "",
    },

    linkedin: "",

    github: "",

    portfolio: "",
};


// =====================================================
// DEFAULT DASHBOARD
// =====================================================

const DEFAULT_DASHBOARD = {
    profile: DEFAULT_PROFILE,

    totalApplications: 0,

    interview: 0,

    selected: 0,

    rejected: 0,

    nextInterview: null,

    recentApplications: [],
};


// =====================================================
// NORMALIZE DASHBOARD
// =====================================================

function normalizeDashboard(data) {

    const dashboardData =
        data && typeof data === "object"
            ? data
            : {};

    return {

        ...DEFAULT_DASHBOARD,

        ...dashboardData,

        profile: {

            ...DEFAULT_PROFILE,

            ...(dashboardData.profile || {}),

            user: {

                ...DEFAULT_PROFILE.user,

                ...(dashboardData.profile?.user || {}),

            },

            resume: {

                ...DEFAULT_PROFILE.resume,

                ...(dashboardData.profile?.resume || {}),

            },

            profileImage: {

                ...DEFAULT_PROFILE.profileImage,

                ...(dashboardData.profile?.profileImage || {}),

            },

            skills:
                Array.isArray(
                    dashboardData.profile?.skills
                )
                    ? dashboardData.profile.skills
                    : [],

        },

        recentApplications:

            Array.isArray(
                dashboardData.recentApplications
            )
                ? dashboardData.recentApplications
                : [],

        nextInterview:
            dashboardData.nextInterview || null,

    };

}


// =====================================================
// PAGE
// =====================================================

export default function CandidateDashboardPage() {

    const [loading, setLoading] =
        useState(true);

    const [dashboard, setDashboard] =
        useState(DEFAULT_DASHBOARD);


    // =================================================
    // LOAD DASHBOARD
    // =================================================

    useEffect(() => {

        loadDashboard();

    }, []);


    async function loadDashboard() {

        try {

            setLoading(true);

            const res =
                await getDashboard();


            const normalized =
                normalizeDashboard(
                    res?.data
                );


            setDashboard(
                normalized
            );


        } catch (error) {

            console.error(
                "Candidate Dashboard Error:",
                error
            );


            toast.error(
                error?.response?.data?.message ||
                "Unable to load dashboard"
            );


            // Keep safe default dashboard
            setDashboard(
                DEFAULT_DASHBOARD
            );


        } finally {

            setLoading(false);

        }

    }


    // =================================================
    // LOADING
    // =================================================

    if (loading) {

        return <Loader />;

    }


    // =================================================
    // SAFE DATA
    // =================================================

    const safeDashboard =
        normalizeDashboard(
            dashboard
        );


    const profile =
        safeDashboard.profile;


    const nextInterview =
        safeDashboard.nextInterview;


    const recentApplications =
        safeDashboard.recentApplications;


    // =================================================
    // RENDER
    // =================================================

    return (

        <div className="space-y-8 sm:space-y-9">


            {/* =====================================================
                WELCOME HERO
            ===================================================== */}

            <div className="relative">


                {/* Hero */}

                <div
                    className="
                        relative
                        overflow-hidden
                        rounded-2xl
                        sm:rounded-3xl
                        bg-gradient-to-r
                        from-[#072352]
                        via-[#0D3B8E]
                        to-[#1651B5]
                        px-5
                        pt-4.5
                        pb-11
                        sm:px-7
                        sm:pt-5
                        sm:pb-12
                        lg:px-8
                        lg:pt-5
                        lg:pb-13
                        text-white
                        shadow-xl
                    "
                >


                    {/* Ambient Glow */}

                    <div
                        className="
                            absolute
                            -right-12
                            -top-12
                            h-56
                            w-56
                            rounded-full
                            bg-white/10
                            blur-3xl
                            pointer-events-none
                        "
                    />


                    <div
                        className="
                            absolute
                            right-48
                            -bottom-10
                            h-44
                            w-44
                            rounded-full
                            bg-blue-300/15
                            blur-3xl
                            pointer-events-none
                        "
                    />


                    {/* Background Wave */}

                    <div
                        className="
                            absolute
                            right-0
                            top-0
                            bottom-0
                            w-1/2
                            pointer-events-none
                            opacity-10
                            overflow-hidden
                        "
                    >

                        <svg
                            viewBox="0 0 500 200"
                            fill="none"
                            className="
                                w-full
                                h-full
                                object-cover
                            "
                        >

                            <path
                                d="M0 120 C150 40 320 180 500 60 L500 200 L0 200 Z"
                                fill="white"
                            />

                        </svg>

                    </div>


                    {/* Welcome Content */}

                    <div
                        className="
                            relative
                            z-10
                            max-w-2xl
                        "
                    >

                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                bg-white/15
                                border
                                border-white/20
                                px-2.5
                                py-0.5
                                text-[11px]
                                sm:text-xs
                                font-medium
                                text-white
                                backdrop-blur-sm
                                shadow-2xs
                            "
                        >

                            👋 Welcome Back

                        </span>


                        <h1
                            className="
                                mt-1.5
                                text-xl
                                sm:text-2xl
                                lg:text-[26px]
                                font-bold
                                text-white
                                tracking-tight
                                leading-tight
                            "
                        >

                            {profile?.user?.name ||
                                "Candidate"}

                        </h1>


                        <p
                            className="
                                mt-1
                                text-blue-100/90
                                text-xs
                                sm:text-[12.5px]
                                leading-snug
                                max-w-xl
                            "
                        >

                            Manage your profile, upload resume,
                            track applications and monitor your
                            interview progress from one place.

                        </p>

                    </div>

                </div>


                {/* =====================================================
                    FLOATING MINI CARDS
                ===================================================== */}

                <div
                    className="
                        relative
                        z-20
                        -mt-7
                        sm:-mt-8
                        px-3
                        sm:px-5
                        lg:px-6
                    "
                >

                    <div
                        className="
                            grid
                            grid-cols-2
                            lg:grid-cols-4
                            gap-3
                            sm:gap-4.5
                        "
                    >


                        {/* Profile */}

                        <MiniCard

                            title="Profile"

                            value={
                                `${calculateProfile(
                                    profile
                                )}%`
                            }

                            subtitle="Completed"

                            icon={User}

                        />


                        {/* Resume */}

                        <MiniCard

                            title="Resume"

                            value={
                                profile?.resume?.url
                                    ? "Uploaded"
                                    : "Pending"
                            }

                            subtitle="Status"

                            icon={FileText}

                        />


                        {/* Applications */}

                        <MiniCard

                            title="Applications"

                            value={
                                safeDashboard
                                    ?.totalApplications ?? 0
                            }

                            subtitle="Applied"

                            icon={Briefcase}

                        />


                        {/* Selected */}

                        <MiniCard

                            title="Selected"

                            value={
                                safeDashboard
                                    ?.selected ?? 0
                            }

                            subtitle="Jobs"

                            icon={Trophy}

                        />

                    </div>

                </div>

            </div>


            {/* =====================================================
                MAIN STATISTICS
            ===================================================== */}

            <div
                className="
                    grid
                    gap-5
                    sm:gap-6
                    md:grid-cols-2
                    xl:grid-cols-4
                "
            >


                {/* Applications */}

                <DashboardStatCard

                    title="Applications"

                    value={
                        safeDashboard
                            ?.totalApplications ?? 0
                    }

                    subtitle="Jobs Applied"

                    icon={FileText}

                    color="blue"

                />


                {/* Interview */}

                <DashboardStatCard

                    title="Interview"

                    value={
                        safeDashboard
                            ?.interview ?? 0
                    }

                    subtitle="Scheduled"

                    icon={CalendarDays}

                    color="yellow"

                />


                {/* Selected */}

                <DashboardStatCard

                    title="Selected"

                    value={
                        safeDashboard
                            ?.selected ?? 0
                    }

                    subtitle="Congratulations"

                    icon={BadgeCheck}

                    color="green"

                />


                {/* Rejected */}

                <DashboardStatCard

                    title="Rejected"

                    value={
                        safeDashboard
                            ?.rejected ?? 0
                    }

                    subtitle="Keep Improving"

                    icon={XCircle}

                    color="red"

                />

            </div>


            {/* =====================================================
                PROFILE + QUICK ACTIONS
            ===================================================== */}

            <div
                className="
                    grid
                    lg:grid-cols-3
                    gap-6
                "
            >


                {/* Profile */}

                <div>

                    <CandidateProfileCard

                        profile={profile}

                    />

                </div>


                {/* Right */}

                <div
                    className="
                        lg:col-span-2
                    "
                >

                    <div
                        className="
                            space-y-6
                        "
                    >


                        {/* Quick Actions */}

                        <CandidateQuickActions />


                        {/* Resume + Interview */}

                        <div
                            className="
                                grid
                                lg:grid-cols-2
                                gap-6
                            "
                        >


                            {/* Resume */}

                            <CandidateResumeCard

                                profile={profile}

                            />


                            {/* Interview */}

                            <CandidateInterviewCard

                                interview={
                                    nextInterview
                                }

                            />

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================================
                RECENT APPLICATIONS
            ===================================================== */}

            <CandidateApplications

                applications={
                    recentApplications
                }

            />

        </div>

    );

}


// =====================================================
// PROFILE CALCULATION
// =====================================================

function calculateProfile(profile) {

    if (!profile) {

        return 0;

    }


    let total = 10;

    let completed = 0;


    if (profile.user?.name) {

        completed++;

    }


    if (profile.user?.email) {

        completed++;

    }


    if (profile.user?.mobile) {

        completed++;

    }


    if (profile.qualification) {

        completed++;

    }


    if (profile.currentLocation) {

        completed++;

    }


    if (
        Array.isArray(profile.skills) &&
        profile.skills.length > 0
    ) {

        completed++;

    }


    if (profile.resume?.url) {

        completed++;

    }


    if (profile.profileImage?.url) {

        completed++;

    }


    if (profile.linkedin) {

        completed++;

    }


    if (
        profile.github ||
        profile.portfolio
    ) {

        completed++;

    }


    return Math.round(
        (completed / total) * 100
    );

}


// =====================================================
// MINI CARD
// =====================================================

function MiniCard({

    title,

    value,

    subtitle,

    icon: Icon,

}) {

    return (

        <div
            className="
                bg-white
                rounded-2xl
                p-3
                sm:p-3.5
                border
                border-slate-100
                shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                hover:shadow-[0_8px_30px_rgba(13,59,142,0.10)]
                hover:-translate-y-0.5
                transition-all
                duration-200
                flex
                items-center
                gap-3
                min-h-[80px]
                sm:min-h-[86px]
            "
        >


            {/* Icon */}

            <div
                className="
                    w-9
                    h-9
                    sm:w-9.5
                    sm:h-9.5
                    rounded-full
                    bg-[#EEF4FF]
                    border
                    border-[#0D3B8E]/15
                    text-[#0D3B8E]
                    flex
                    items-center
                    justify-center
                    shrink-0
                    shadow-2xs
                "
            >

                <Icon
                    className="
                        w-[17px]
                        h-[17px]
                        sm:w-[18px]
                        sm:h-[18px]
                        text-[#0D3B8E]
                    "
                />

            </div>


            {/* Content */}

            <div
                className="
                    min-w-0
                    flex-1
                "
            >

                <p
                    className="
                        text-[11px]
                        sm:text-xs
                        font-medium
                        text-slate-500
                        truncate
                        leading-none
                    "
                >

                    {title}

                </p>


                <h3
                    className="
                        mt-1
                        text-base
                        sm:text-lg
                        font-bold
                        text-slate-800
                        tracking-tight
                        leading-tight
                    "
                >

                    {value}

                </h3>


                <p
                    className="
                        text-[10.5px]
                        sm:text-[11px]
                        font-medium
                        text-slate-400
                        truncate
                        leading-none
                        mt-0.5
                    "
                >

                    {subtitle}

                </p>

            </div>

        </div>

    );

}