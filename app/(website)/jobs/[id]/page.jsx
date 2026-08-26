"use client";

import {
    useEffect,
    useState,
} from "react";

import Link from "next/link";

import {
    ArrowLeft,
    ArrowRight,
    Briefcase,
    CalendarDays,
    CheckCircle2,
    Clock3,
    FileText,
    GraduationCap,
    MapPin,
    Users,
} from "lucide-react";

import PageBanner from "../../../components/PageBanner";

import {
    getJob,
} from "../../../services/job.service";


export default function JobDetailsPage({
    params,
}) {

    const [job, setJob] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");


    // =====================================================
    // LOAD JOB
    // =====================================================

    useEffect(() => {

        async function loadJob() {

            try {

                setLoading(true);

                setError("");

                const resolvedParams =
                    await params;

                const id =
                    resolvedParams?.id;


                if (!id) {

                    setError(
                        "Invalid job."
                    );

                    return;

                }


                const res =
                    await getJob(id);


                setJob(
                    res?.data || null
                );

            } catch (err) {

                console.error(
                    "GET JOB DETAILS ERROR:",
                    err
                );


                setError(
                    err?.response?.data?.message ||
                    "Unable to load job details."
                );

            } finally {

                setLoading(false);

            }

        }


        loadJob();

    }, [params]);


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="min-h-screen">

                <PageBanner
                    title="Job Details"
                    image="/about-image.jpg"
                    description="Explore the complete details of this career opportunity."
                    breadcrumbs={[
                        {
                            label: "Home",
                            href: "/",
                        },
                        {
                            label: "Jobs",
                            href: "/jobs",
                        },
                        {
                            label: "Details",
                        },
                    ]}
                />


                <div
                    className="
                        mx-auto
                        max-w-7xl
                        px-4
                        py-16
                        lg:px-8
                    "
                >

                    <div
                        className="
                            animate-pulse
                            rounded-3xl
                            border
                            border-slate-200
                            bg-white
                            p-8
                        "
                    >

                        <div className="h-8 w-2/3 rounded bg-slate-200" />

                        <div className="mt-5 h-4 w-1/2 rounded bg-slate-100" />

                        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

                            {[1, 2, 3, 4].map(
                                (item) => (

                                    <div
                                        key={item}
                                        className="
                                            h-20
                                            rounded-2xl
                                            bg-slate-100
                                        "
                                    />

                                )
                            )}

                        </div>

                    </div>

                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR / NOT FOUND
    // =====================================================

    if (
        error ||
        !job
    ) {

        return (

            <div className="min-h-screen">

                <PageBanner
                    title="Job Details"
                    image="/about-image.jpg"
                    description="Explore our latest career opportunities."
                    breadcrumbs={[
                        {
                            label: "Home",
                            href: "/",
                        },
                        {
                            label: "Jobs",
                            href: "/jobs",
                        },
                        {
                            label: "Details",
                        },
                    ]}
                />


                <div
                    className="
                        mx-auto
                        max-w-4xl
                        px-4
                        py-20
                        text-center
                        lg:px-8
                    "
                >

                    <div
                        className="
                            mx-auto
                            flex
                            h-16
                            w-16
                            items-center
                            justify-center
                            rounded-2xl
                            bg-slate-100
                        "
                    >

                        <Briefcase
                            size={28}
                            className="text-slate-400"
                        />

                    </div>


                    <h2
                        className="
                            mt-5
                            text-2xl
                            font-bold
                            text-slate-900
                        "
                    >
                        Job Not Found
                    </h2>


                    <p
                        className="
                            mx-auto
                            mt-2
                            max-w-lg
                            text-sm
                            leading-6
                            text-slate-500
                        "
                    >
                        {error ||
                            "The job you are looking for is no longer available."}
                    </p>


                    <Link
                        href="/jobs"
                        className="
                            mt-7
                            inline-flex
                            h-11
                            items-center
                            gap-2
                            rounded-xl
                            bg-[#0D3B8E]
                            px-5
                            text-sm
                            font-semibold
                            text-white
                            transition
                            hover:bg-[#0A2F75]
                        "
                    >

                        <ArrowLeft
                            size={17}
                        />

                        Back to Jobs

                    </Link>

                </div>

            </div>

        );

    }


    // =====================================================
    // JOB DATA
    // =====================================================

    const experience =
        job.experience;


    const experienceText =
        experience
            ? `${experience.min ?? 0} - ${
                  experience.max ?? experience.min ?? 0
              } Years`
            : "Fresher";


    const skills =
        Array.isArray(job.skills)
            ? job.skills
            : [];


    const responsibilities =
        Array.isArray(
            job.responsibilities
        )
            ? job.responsibilities
            : [];


    const requirements =
        Array.isArray(
            job.requirements
        )
            ? job.requirements
            : [];


    const isActive =
        job.status === "Open" ||
        job.status === "Active" ||
        !job.status;


    // =====================================================
    // DATE
    // =====================================================

    const publishedDate =
        job.createdAt ||
        job.publishDate;


    const formattedDate =
        publishedDate
            ? new Date(
                  publishedDate
              ).toLocaleDateString(
                  "en-IN",
                  {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                  }
              )
            : null;


    return (

        <div className="min-h-screen bg-[#F8FAFC]">

            {/* =================================================
                BANNER
            ================================================= */}

            <PageBanner
                title={job.title}
                image="/about-image.jpg"
                description={
                    job.shortDescription ||
                    "Explore this career opportunity and become part of our growing team."
                }
                breadcrumbs={[
                    {
                        label: "Home",
                        href: "/",
                    },
                    {
                        label: "Jobs",
                        href: "/jobs",
                    },
                    {
                        label: job.title,
                    },
                ]}
            />


            {/* =================================================
                CONTENT
            ================================================= */}

            <main
                className="
                    mx-auto
                    max-w-7xl
                    px-4
                    py-10
                    lg:px-8
                    lg:py-14
                "
            >

                {/* =================================================
                    BACK
                ================================================= */}

                <Link
                    href="/jobs"
                    className="
                        mb-6
                        inline-flex
                        items-center
                        gap-2
                        text-sm
                        font-semibold
                        text-[#0D3B8E]
                        transition
                        hover:gap-3
                    "
                >

                    <ArrowLeft
                        size={17}
                    />

                    Back to Job Openings

                </Link>


                {/* =================================================
                    MAIN GRID
                ================================================= */}

                <div
                    className="
                        grid
                        grid-cols-1
                        gap-6
                        lg:grid-cols-[1fr_360px]
                        lg:items-start
                    "
                >

                    {/* =================================================
                        LEFT CONTENT
                    ================================================= */}

                    <div
                        className="
                            space-y-6
                        "
                    >

                        {/* JOB HEADER */}

                        <section
                            className="
                                overflow-hidden
                                rounded-3xl
                                border
                                border-slate-200
                                bg-white
                                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                            "
                        >

                            <div
                                className="
                                    p-6
                                    sm:p-8
                                "
                            >

                                <div
                                    className="
                                        flex
                                        flex-col
                                        gap-5
                                        sm:flex-row
                                        sm:items-start
                                        sm:justify-between
                                    "
                                >

                                    <div>

                                        <div
                                            className="
                                                mb-3
                                                inline-flex
                                                items-center
                                                gap-2
                                                rounded-full
                                                bg-[#EEF4FF]
                                                px-3
                                                py-1.5
                                                text-xs
                                                font-bold
                                                text-[#0D3B8E]
                                            "
                                        >

                                            <Briefcase
                                                size={13}
                                            />

                                            Career Opportunity

                                        </div>


                                        <h1
                                            className="
                                                text-2xl
                                                font-extrabold
                                                tracking-tight
                                                text-slate-900
                                                sm:text-3xl
                                            "
                                        >
                                            {job.title}
                                        </h1>


                                        {job.shortDescription && (

                                            <p
                                                className="
                                                    mt-3
                                                    max-w-3xl
                                                    text-sm
                                                    leading-6
                                                    text-slate-500
                                                "
                                            >
                                                {
                                                    job.shortDescription
                                                }
                                            </p>

                                        )}

                                    </div>


                                    <span
                                        className={`
                                            inline-flex
                                            shrink-0
                                            items-center
                                            gap-1.5
                                            rounded-full
                                            px-3
                                            py-1.5
                                            text-xs
                                            font-bold
                                            ${
                                                isActive
                                                    ? "bg-emerald-50 text-emerald-700"
                                                    : "bg-red-50 text-red-600"
                                            }
                                        `}
                                    >

                                        <span
                                            className={`
                                                h-1.5
                                                w-1.5
                                                rounded-full
                                                ${
                                                    isActive
                                                        ? "bg-emerald-500"
                                                        : "bg-red-500"
                                                }
                                            `}
                                        />

                                        {isActive
                                            ? "Open"
                                            : job.status}

                                    </span>

                                </div>


                                {/* META */}

                                <div
                                    className="
                                        mt-7
                                        grid
                                        grid-cols-1
                                        gap-3
                                        sm:grid-cols-2
                                        lg:grid-cols-4
                                    "
                                >

                                    <JobMeta
                                        icon={Briefcase}
                                        label="Department"
                                        value={
                                            job.department ||
                                            "Not specified"
                                        }
                                    />


                                    <JobMeta
                                        icon={MapPin}
                                        label="Location"
                                        value={
                                            job.location ||
                                            "Not specified"
                                        }
                                    />


                                    <JobMeta
                                        icon={Clock3}
                                        label="Experience"
                                        value={
                                            experienceText
                                        }
                                    />


                                    <JobMeta
                                        icon={Users}
                                        label="Vacancies"
                                        value={
                                            job.vacancyCount ??
                                            job.vacancies ??
                                            "Not specified"
                                        }
                                    />

                                </div>

                            </div>

                        </section>


                        {/* DESCRIPTION */}

                        <section
                            className="
                                rounded-3xl
                                border
                                border-slate-200
                                bg-white
                                p-6
                                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                sm:p-8
                            "
                        >

                            <SectionTitle
                                icon={FileText}
                                title="Job Description"
                            />


                            <div
                                className="
                                    mt-5
                                    whitespace-pre-line
                                    text-sm
                                    leading-7
                                    text-slate-600
                                "
                            >

                                {job.description ||
                                    "No job description has been provided."}

                            </div>

                        </section>


                        {/* RESPONSIBILITIES */}

                        {responsibilities.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <SectionTitle
                                    icon={CheckCircle2}
                                    title="Key Responsibilities"
                                />


                                <ul
                                    className="
                                        mt-5
                                        space-y-3
                                    "
                                >

                                    {responsibilities.map(
                                        (
                                            item,
                                            index
                                        ) => (

                                            <li
                                                key={index}
                                                className="
                                                    flex
                                                    items-start
                                                    gap-3
                                                    text-sm
                                                    leading-6
                                                    text-slate-600
                                                "
                                            >

                                                <CheckCircle2
                                                    size={17}
                                                    className="
                                                        mt-1
                                                        shrink-0
                                                        text-[#0D3B8E]
                                                    "
                                                />

                                                <span>
                                                    {item}
                                                </span>

                                            </li>

                                        )
                                    )}

                                </ul>

                            </section>

                        )}


                        {/* REQUIREMENTS */}

                        {requirements.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <SectionTitle
                                    icon={GraduationCap}
                                    title="Requirements"
                                />


                                <ul
                                    className="
                                        mt-5
                                        space-y-3
                                    "
                                >

                                    {requirements.map(
                                        (
                                            item,
                                            index
                                        ) => (

                                            <li
                                                key={index}
                                                className="
                                                    flex
                                                    items-start
                                                    gap-3
                                                    text-sm
                                                    leading-6
                                                    text-slate-600
                                                "
                                            >

                                                <CheckCircle2
                                                    size={17}
                                                    className="
                                                        mt-1
                                                        shrink-0
                                                        text-emerald-500
                                                    "
                                                />

                                                <span>
                                                    {item}
                                                </span>

                                            </li>

                                        )
                                    )}

                                </ul>

                            </section>

                        )}


                        {/* SKILLS */}

                        {skills.length > 0 && (

                            <section
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-6
                                    shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                                    sm:p-8
                                "
                            >

                                <SectionTitle
                                    icon={Briefcase}
                                    title="Required Skills"
                                />


                                <div
                                    className="
                                        mt-5
                                        flex
                                        flex-wrap
                                        gap-2
                                    "
                                >

                                    {skills.map(
                                        (
                                            skill,
                                            index
                                        ) => (

                                            <span
                                                key={index}
                                                className="
                                                    rounded-full
                                                    border
                                                    border-[#D7E2F2]
                                                    bg-[#F8FAFF]
                                                    px-3
                                                    py-1.5
                                                    text-xs
                                                    font-semibold
                                                    text-[#0D3B8E]
                                                "
                                            >
                                                {skill}
                                            </span>

                                        )
                                    )}

                                </div>

                            </section>

                        )}

                    </div>


                    {/* =================================================
                        RIGHT SIDEBAR
                    ================================================= */}

                    <aside
                        className="
                            lg:sticky
                            lg:top-6
                        "
                    >

                        <div
                            className="
                                overflow-hidden
                                rounded-3xl
                                border
                                border-slate-200
                                bg-white
                                shadow-[0_8px_30px_rgba(15,23,42,0.06)]
                            "
                        >

                            <div
                                className="
                                    bg-gradient-to-br
                                    from-[#0D3B8E]
                                    to-[#092B6B]
                                    p-6
                                    text-white
                                "
                            >

                                <p
                                    className="
                                        text-xs
                                        font-semibold
                                        uppercase
                                        tracking-wider
                                        text-blue-100
                                    "
                                >
                                    Interested in this role?
                                </p>


                                <h2
                                    className="
                                        mt-2
                                        text-xl
                                        font-bold
                                    "
                                >
                                    Apply for this position
                                </h2>


                                <p
                                    className="
                                        mt-2
                                        text-xs
                                        leading-5
                                        text-blue-100
                                    "
                                >
                                    Submit your application and
                                    take the next step in your
                                    career.
                                </p>


                                <Link
                                    href={
                                        isActive
                                            ? `/candidate/login?redirect=/jobs/${job._id}`
                                            : "/jobs"
                                    }
                                    className="
                                        mt-5
                                        flex
                                        h-11
                                        w-full
                                        items-center
                                        justify-center
                                        gap-2
                                        rounded-xl
                                        bg-white
                                        px-5
                                        text-sm
                                        font-bold
                                        text-[#0D3B8E]
                                        transition
                                        hover:bg-blue-50
                                    "
                                >

                                    {isActive
                                        ? "Apply Now"
                                        : "View Other Jobs"}

                                    <ArrowRight
                                        size={17}
                                    />

                                </Link>

                            </div>


                            {/* JOB INFO */}

                            <div
                                className="
                                    divide-y
                                    divide-slate-100
                                "
                            >

                                <SidebarInfo
                                    icon={Briefcase}
                                    label="Department"
                                    value={
                                        job.department ||
                                        "Not specified"
                                    }
                                />


                                <SidebarInfo
                                    icon={MapPin}
                                    label="Location"
                                    value={
                                        job.location ||
                                        "Not specified"
                                    }
                                />


                                <SidebarInfo
                                    icon={Clock3}
                                    label="Experience"
                                    value={
                                        experienceText
                                    }
                                />


                                <SidebarInfo
                                    icon={Users}
                                    label="Vacancies"
                                    value={
                                        job.vacancyCount ??
                                        job.vacancies ??
                                        "Not specified"
                                    }
                                />


                                {job.salary && (

                                    <SidebarInfo
                                        icon={Briefcase}
                                        label="Salary"
                                        value={
                                            typeof job.salary ===
                                            "object"
                                                ? `${job.salary.min || 0} - ${
                                                      job.salary.max || 0
                                                  }`
                                                : job.salary
                                        }
                                    />

                                )}


                                {formattedDate && (

                                    <SidebarInfo
                                        icon={CalendarDays}
                                        label="Published"
                                        value={
                                            formattedDate
                                        }
                                    />

                                )}

                            </div>

                        </div>


                        {/* BACK TO JOBS */}

                        <Link
                            href="/jobs"
                            className="
                                mt-4
                                flex
                                h-11
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                text-sm
                                font-semibold
                                text-slate-700
                                transition
                                hover:border-[#0D3B8E]/30
                                hover:bg-[#F8FAFF]
                                hover:text-[#0D3B8E]
                            "
                        >

                            <ArrowLeft
                                size={16}
                            />

                            Browse All Jobs

                        </Link>

                    </aside>

                </div>

            </main>

        </div>

    );

}


// =====================================================
// SECTION TITLE
// =====================================================

function SectionTitle({
    icon: Icon,
    title,
}) {

    return (

        <div
            className="
                flex
                items-center
                gap-3
            "
        >

            <div
                className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-[#EEF4FF]
                    text-[#0D3B8E]
                "
            >

                <Icon size={19} />

            </div>


            <h2
                className="
                    text-lg
                    font-bold
                    text-slate-900
                "
            >
                {title}
            </h2>

        </div>

    );

}


// =====================================================
// JOB META
// =====================================================

function JobMeta({
    icon: Icon,
    label,
    value,
}) {

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-100
                bg-slate-50/60
                p-3.5
            "
        >

            <div
                className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-medium
                    text-slate-400
                "
            >

                <Icon size={14} />

                {label}

            </div>


            <p
                className="
                    mt-1.5
                    text-sm
                    font-semibold
                    text-slate-800
                "
            >
                {value}
            </p>

        </div>

    );

}


// =====================================================
// SIDEBAR INFO
// =====================================================

function SidebarInfo({
    icon: Icon,
    label,
    value,
}) {

    return (

        <div
            className="
                flex
                items-start
                gap-3
                p-4
            "
        >

            <div
                className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-[#EEF4FF]
                    text-[#0D3B8E]
                "
            >

                <Icon size={16} />

            </div>


            <div className="min-w-0">

                <p
                    className="
                        text-[11px]
                        font-medium
                        uppercase
                        tracking-wide
                        text-slate-400
                    "
                >
                    {label}
                </p>


                <p
                    className="
                        mt-1
                        break-words
                        text-sm
                        font-semibold
                        text-slate-800
                    "
                >
                    {value}
                </p>

            </div>

        </div>

    );

}