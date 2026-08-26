"use client";

import { useEffect, useState } from "react";

import {
    useSearchParams,
    useRouter,
} from "next/navigation";

import {
    Users,
    UserRound,
    Megaphone,
    ArrowRight,
    Loader2,
    FileSearch,
    BriefcaseBusiness,
    ClipboardList,
    CalendarDays,
    Building2,
} from "lucide-react";

import { globalSearch } from "../../services/search.service";


export default function AdminSearchPage() {

    const router = useRouter();

    const searchParams =
        useSearchParams();

    const query =
        searchParams.get("q") || "";


    // =====================================================
    // STATE
    // =====================================================

    const [loading, setLoading] =
        useState(true);

    const [results, setResults] = useState({

        employees: [],

        candidates: [],

        jobs: [],

        applications: [],

        interviews: [],

        clients: [],

        requirements: [],

        notices: [],

    });


    // =====================================================
    // LOAD SEARCH
    // =====================================================

    useEffect(() => {

        if (!query.trim()) {

            setLoading(false);

            setResults({

                employees: [],

                candidates: [],

                jobs: [],

                applications: [],

                interviews: [],

                clients: [],

                requirements: [],

                notices: [],

            });

            return;

        }


        loadSearch();

    }, [query]);


    async function loadSearch() {

        try {

            setLoading(true);


            const response =
                await globalSearch(query);


            console.log(
                "GLOBAL SEARCH =>",
                response
            );


            setResults({

                employees:
                    response?.data?.employees || [],

                candidates:
                    response?.data?.candidates || [],

                jobs:
                    response?.data?.jobs || [],

                applications:
                    response?.data?.applications || [],

                interviews:
                    response?.data?.interviews || [],

                clients:
                    response?.data?.clients || [],

                requirements:
                    response?.data?.requirements || [],

                notices:
                    response?.data?.notices || [],

            });


        } catch (error) {

            console.error(
                "SEARCH ERROR:",
                error
            );


            setResults({

                employees: [],

                candidates: [],

                jobs: [],

                applications: [],

                interviews: [],

                clients: [],

                requirements: [],

                notices: [],

            });

        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // TOTAL
    // =====================================================

    const total =

        results.employees.length +

        results.candidates.length +

        results.jobs.length +

        results.applications.length +

        results.interviews.length +

        results.clients.length +

        results.requirements.length +

        results.notices.length;


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="space-y-6">


            {/* =================================================
                HEADER
            ================================================= */}

            <div>

                <h1
                    className="
                        text-2xl
                        font-bold
                        tracking-tight
                        text-slate-900
                    "
                >
                    Search Results
                </h1>


                <p
                    className="
                        mt-1
                        text-sm
                        text-slate-500
                    "
                >

                    Search results for{" "}

                    <span
                        className="
                            font-semibold
                            text-[#0D3B8E]
                        "
                    >
                        "{query}"
                    </span>

                </p>

            </div>


            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (

                <div
                    className="
                        flex
                        min-h-[350px]
                        items-center
                        justify-center
                    "
                >

                    <Loader2
                        className="
                            animate-spin
                            text-[#0D3B8E]
                        "
                        size={24}
                    />

                </div>


            ) : total === 0 ? (

                /* =================================================
                   EMPTY
                ================================================= */

                <div
                    className="
                        flex
                        min-h-[350px]
                        flex-col
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                        text-center
                    "
                >

                    <FileSearch
                        size={40}
                        className="text-slate-300"
                    />


                    <h2
                        className="
                            mt-4
                            text-base
                            font-bold
                            text-slate-800
                        "
                    >
                        No results found
                    </h2>


                    <p
                        className="
                            mt-1
                            text-sm
                            text-slate-500
                        "
                    >
                        Try searching with another keyword.
                    </p>

                </div>


            ) : (

                <div className="space-y-6">


                    {/* =================================================
                        EMPLOYEES
                    ================================================= */}

                    {results.employees.length > 0 && (

                        <SearchSection
                            title="Employees"
                            icon={Users}
                            count={
                                results.employees.length
                            }
                        >

                            {results.employees.map(
                                (employee) => (

                                    <SearchItem
                                        key={
                                            employee._id
                                        }

                                        title={
                                            employee.name ||
                                            "Employee"
                                        }

                                        description={
                                            employee.designation ||
                                            employee.email ||
                                            employee.department
                                        }

                                        meta={
                                            employee.employeeCode
                                        }

                                        icon={UserRound}

                                        onClick={() =>
                                            router.push(
                                                `/admin/employees/${employee._id}`
                                            )
                                        }
                                    />

                                )
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        CANDIDATES
                    ================================================= */}

                    {results.candidates.length > 0 && (

                        <SearchSection
                            title="Candidates"
                            icon={UserRound}
                            count={
                                results.candidates.length
                            }
                        >

                            {results.candidates.map(
                                (candidate, index) => {

                                    const user =
                                        candidate?.user || {};

                                    const candidateId =
                                        candidate?._id;


                                    return (

                                        <SearchItem
                                            key={
                                                candidateId ||
                                                user._id ||
                                                index
                                            }

                                            title={
                                                user.name ||
                                                candidate.name ||
                                                "Candidate"
                                            }

                                            description={
                                                user.email ||
                                                candidate.qualification ||
                                                candidate.currentLocation
                                            }

                                            meta={
                                                user.mobile ||
                                                candidate.status
                                            }

                                            icon={UserRound}

                                            onClick={() => {

                                                if (
                                                    candidateId
                                                ) {

                                                    router.push(
                                                        `/admin/candidates/${candidateId}`
                                                    );

                                                }

                                            }}
                                        />

                                    );

                                }
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        JOBS
                    ================================================= */}

                    {results.jobs.length > 0 && (

                        <SearchSection
                            title="Jobs"
                            icon={BriefcaseBusiness}
                            count={
                                results.jobs.length
                            }
                        >

                            {results.jobs.map(
                                (job) => (

                                    <SearchItem
                                        key={
                                            job._id
                                        }

                                        title={
                                            job.title ||
                                            "Job"
                                        }

                                        description={
                                            job.department ||
                                            job.location ||
                                            job.employmentType
                                        }

                                        meta={
                                            job.status
                                                ? `${job.status} • ${job.vacancy || 0} Vacancies`
                                                : undefined
                                        }

                                        icon={
                                            BriefcaseBusiness
                                        }

                                        onClick={() =>
                                            router.push(
                                                `/admin/jobs/${job._id}`
                                            )
                                        }
                                    />

                                )
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        APPLICATIONS
                    ================================================= */}

                    {results.applications.length > 0 && (

                        <SearchSection
                            title="Applications"
                            icon={ClipboardList}
                            count={
                                results.applications.length
                            }
                        >

                            {results.applications.map(
                                (application, index) => {

                                    const candidate =
                                        application?.candidate;

                                    const user =
                                        candidate?.user;

                                    const job =
                                        application?.job;


                                    return (

                                        <SearchItem
                                            key={
                                                application._id ||
                                                index
                                            }

                                            title={
                                                user?.name
                                                    ? user.name
                                                    : job?.title ||
                                                      "Application"
                                            }

                                            description={
                                                job?.title ||
                                                user?.email ||
                                                "Job Application"
                                            }

                                            meta={
                                                application.status
                                            }

                                            icon={
                                                ClipboardList
                                            }

                                            onClick={() =>
                                                router.push(
                                                    `/admin/applications/${application._id}`
                                                )
                                            }
                                        />

                                    );

                                }
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        INTERVIEWS
                    ================================================= */}

                    {results.interviews.length > 0 && (

                        <SearchSection
                            title="Interviews"
                            icon={CalendarDays}
                            count={
                                results.interviews.length
                            }
                        >

                            {results.interviews.map(
                                (interview, index) => {

                                    const candidate =
                                        interview?.candidate;

                                    const user =
                                        candidate?.user;

                                    const job =
                                        interview?.job;


                                    return (

                                        <SearchItem
                                            key={
                                                interview._id ||
                                                index
                                            }

                                            title={
                                                interview.interviewNo ||
                                                user?.name ||
                                                "Interview"
                                            }

                                            description={
                                                user?.name
                                                    ? `${user.name} • ${job?.title || "Interview"}`
                                                    : job?.title ||
                                                      interview.interviewType ||
                                                      "Interview"
                                            }

                                            meta={
                                                interview.status
                                            }

                                            icon={
                                                CalendarDays
                                            }

                                            onClick={() =>
                                                router.push(
                                                    `/admin/interviews/${interview._id}`
                                                )
                                            }
                                        />

                                    );

                                }
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        CLIENTS
                    ================================================= */}

                    {results.clients.length > 0 && (

                        <SearchSection
                            title="Clients"
                            icon={Building2}
                            count={
                                results.clients.length
                            }
                        >

                            {results.clients.map(
                                (client) => (

                                    <SearchItem
                                        key={
                                            client._id
                                        }

                                        title={
                                            client.companyName ||
                                            "Client"
                                        }

                                        description={
                                            client.industry ||
                                            client.companyType ||
                                            client.email
                                        }

                                        meta={
                                            client.clientCode ||
                                            client.status
                                        }

                                        icon={
                                            Building2
                                        }

                                        onClick={() =>
                                            router.push(
                                                `/admin/clients/${client._id}`
                                            )
                                        }
                                    />

                                )
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        REQUIREMENTS
                    ================================================= */}

                    {results.requirements.length > 0 && (

                        <SearchSection
                            title="Requirements"
                            icon={ClipboardList}
                            count={
                                results.requirements.length
                            }
                        >

                            {results.requirements.map(
                                (requirement, index) => (

                                    <SearchItem
                                        key={
                                            requirement._id ||
                                            index
                                        }

                                        title={
                                            requirement.title ||
                                            requirement.designation ||
                                            requirement.requirementNo ||
                                            "Requirement"
                                        }

                                        description={
                                            requirement.department ||
                                            requirement.location ||
                                            requirement.employmentType
                                        }

                                        meta={
                                            requirement.requirementNo ||
                                            requirement.status
                                        }

                                        icon={
                                            ClipboardList
                                        }

                                        onClick={() =>
                                            router.push(
                                                `/admin/requirements/${requirement._id}`
                                            )
                                        }
                                    />

                                )
                            )}

                        </SearchSection>

                    )}


                    {/* =================================================
                        NOTICES
                    ================================================= */}

                    {results.notices.length > 0 && (

                        <SearchSection
                            title="Notices"
                            icon={Megaphone}
                            count={
                                results.notices.length
                            }
                        >

                            {results.notices.map(
                                (notice) => (

                                    <SearchItem
                                        key={
                                            notice._id
                                        }

                                        title={
                                            notice.title
                                        }

                                        description={
                                            notice.shortDescription ||
                                            notice.description
                                        }

                                        meta={
                                            notice.status ||
                                            "HR Notice"
                                        }

                                        icon={
                                            Megaphone
                                        }

                                        onClick={() =>
                                            router.push(
                                                `/admin/notices/${notice._id}`
                                            )
                                        }
                                    />

                                )
                            )}

                        </SearchSection>

                    )}

                </div>

            )}

        </div>

    );

}


// =====================================================
// SEARCH SECTION
// =====================================================

function SearchSection({

    title,

    icon: Icon,

    count,

    children,

}) {

    return (

        <section
            className="
                overflow-hidden
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                shadow-[0_2px_14px_rgba(15,23,42,0.04)]
            "
        >

            {/* Header */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    border-b
                    border-slate-100
                    px-5
                    py-4
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                    "
                >

                    <Icon
                        size={18}
                        className="text-[#0D3B8E]"
                    />

                    <h2
                        className="
                            text-sm
                            font-bold
                            text-slate-800
                        "
                    >
                        {title}
                    </h2>

                </div>


                <span
                    className="
                        rounded-full
                        bg-slate-100
                        px-2.5
                        py-1
                        text-[10px]
                        font-bold
                        text-slate-500
                    "
                >
                    {count}
                </span>

            </div>


            {/* Results */}

            <div>

                {children}

            </div>

        </section>

    );

}


// =====================================================
// SEARCH ITEM
// =====================================================

function SearchItem({

    title,

    description,

    meta,

    icon: Icon,

    onClick,

}) {

    return (

        <button
            type="button"

            onClick={onClick}

            className="
                group
                flex
                w-full
                items-center
                gap-4
                border-b
                border-slate-100
                px-5
                py-4
                text-left
                transition
                last:border-b-0
                hover:bg-[#EEF4FF]/50
            "
        >

            {/* Icon */}

            <div
                className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-slate-50
                    text-slate-500
                    transition
                    group-hover:bg-blue-50
                    group-hover:text-[#0D3B8E]
                "
            >

                <Icon size={18} />

            </div>


            {/* Content */}

            <div
                className="
                    min-w-0
                    flex-1
                "
            >

                <h3
                    className="
                        truncate
                        text-sm
                        font-semibold
                        text-slate-800
                        group-hover:text-[#0D3B8E]
                    "
                >
                    {title || "Untitled"}
                </h3>


                {description && (

                    <p
                        className="
                            mt-0.5
                            truncate
                            text-xs
                            text-slate-500
                        "
                    >
                        {description}
                    </p>

                )}


                {meta && (

                    <p
                        className="
                            mt-1
                            text-[10px]
                            font-medium
                            text-slate-400
                        "
                    >
                        {meta}
                    </p>

                )}

            </div>


            {/* Arrow */}

            <ArrowRight
                size={17}
                className="
                    shrink-0
                    text-slate-300
                    transition
                    group-hover:translate-x-1
                    group-hover:text-[#0D3B8E]
                "
            />

        </button>

    );

}