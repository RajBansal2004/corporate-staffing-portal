"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    Search,
    FileText,
    Eye,
    CheckCircle2,
    AlertCircle,
    Clock3,
    X,
    Filter,
} from "lucide-react";

import { toast } from "sonner";

import PageHeader from "@/app/components/admin/common/PageHeader";

import Pagination from "@/app/components/admin/common/Pagination";

import {
    getCandidateDocuments,
    updateCandidateDocumentStatus,
} from "@/app/services/candidate.service";


const PER_PAGE = 10;


const DOCUMENT_TYPES = [
    {
        value: "resume",
        label: "Resume",
    },
    {
        value: "education",
        label: "Education",
    },
    {
        value: "experience",
        label: "Experience",
    },
    {
        value: "bank",
        label: "Bank Details",
    },
];


const STATUS_OPTIONS = [
    {
        value: "Uploaded",
        label: "Uploaded",
    },
    {
        value: "Verified",
        label: "Verified",
    },
    {
        value: "Action Required",
        label: "Action Required",
    },
];


export default function CandidateDocumentsPage() {

    const [documents, setDocuments] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [updatingId, setUpdatingId] =
        useState(null);

    const [page, setPage] =
        useState(1);

    const [totalPages, setTotalPages] =
        useState(1);

    const [total, setTotal] =
        useState(0);


    const [filters, setFilters] =
        useState({

            search: "",

            status: "",

            type: "",

        });


    // =====================================================
    // FETCH
    // =====================================================

    useEffect(() => {

        loadDocuments();

    }, [
        page,
        filters.status,
        filters.type,
    ]);


    async function loadDocuments() {

        try {

            setLoading(true);


            const response =
                await getCandidateDocuments(
                    page,
                    PER_PAGE,
                    filters
                );


            setDocuments(
                response.data || []
            );


            setTotal(
                response.pagination?.total || 0
            );


            setTotalPages(
                response.pagination?.totalPages || 1
            );


        } catch (error) {

            console.error(error);

            toast.error(

                error?.response?.data?.message ||

                "Unable to load candidate documents."

            );

        } finally {

            setLoading(false);

        }

    }


    // =====================================================
    // SEARCH
    // =====================================================

    function handleSearch(e) {

        e.preventDefault();

        setPage(1);

        loadDocuments();

    }


    // =====================================================
    // CLEAR
    // =====================================================

    function clearFilters() {

        setFilters({

            search: "",

            status: "",

            type: "",

        });

        setPage(1);

    }


    // =====================================================
    // UPDATE STATUS
    // =====================================================

    async function handleStatusChange(
        item,
        status
    ) {

        const key =
            `${item.candidateId}-${item.type}`;


        try {

            setUpdatingId(key);


            const response =
                await updateCandidateDocumentStatus(

                    item.candidateId,

                    item.type,

                    status

                );


            if (response.success) {

                toast.success(
                    response.message ||
                    "Document status updated."
                );


                setDocuments((prev) =>

                    prev.map((document) => {

                        if (
                            document.candidateId ===
                                item.candidateId &&
                            document.type ===
                                item.type
                        ) {

                            return {

                                ...document,

                                document: {

                                    ...document.document,

                                    status,

                                },

                            };

                        }


                        return document;

                    })

                );

            }


        } catch (error) {

            console.error(error);

            toast.error(

                error?.response?.data?.message ||

                "Unable to update document status."

            );

        } finally {

            setUpdatingId(null);

        }

    }


    // =====================================================
    // DOCUMENT VIEW
    // =====================================================

    function handleView(url) {

        if (!url) {

            toast.error(
                "Document URL is not available."
            );

            return;

        }


        window.open(
            url,
            "_blank",
            "noopener,noreferrer"
        );

    }


    // =====================================================
    // STATUS STYLE
    // =====================================================

    function getStatusStyle(status) {

        switch (status) {

            case "Verified":

                return {
                    wrapper:
                        "bg-emerald-50 text-emerald-700 border-emerald-200",
                    icon:
                        CheckCircle2,
                };


            case "Action Required":

                return {
                    wrapper:
                        "bg-red-50 text-red-700 border-red-200",
                    icon:
                        AlertCircle,
                };


            case "Pending":

                return {
                    wrapper:
                        "bg-amber-50 text-amber-700 border-amber-200",
                    icon:
                        Clock3,
                };


            default:

                return {
                    wrapper:
                        "bg-blue-50 text-blue-700 border-blue-200",
                    icon:
                        FileText,
                };

        }

    }


    return (

        <div className="space-y-8">

            {/* =================================================
                HEADER
            ================================================= */}

            <PageHeader

                title="Candidate Documents"

                breadcrumb={[
                    {
                        label:
                            "Dashboard",

                        href:
                            "/admin/dashboard",
                    },
                    {
                        label:
                            "Candidate Documents",
                    },
                ]}

            />


            {/* =================================================
                FILTERS
            ================================================= */}

            <section
                className="
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-slate-100
                        px-6
                        py-5
                    "
                >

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
                                items-center
                                justify-center
                                rounded-xl
                                bg-[#EEF4FF]
                                text-[#0D3B8E]
                            "
                        >

                            <Filter size={18} />

                        </div>


                        <div>

                            <h2
                                className="
                                    text-sm
                                    font-bold
                                    text-slate-900
                                "
                            >
                                Document Verification
                            </h2>

                            <p
                                className="
                                    mt-0.5
                                    text-xs
                                    text-slate-400
                                "
                            >
                                Review and verify candidate documents
                            </p>

                        </div>

                    </div>


                    {(filters.search ||
                        filters.status ||
                        filters.type) && (

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                text-xs
                                font-semibold
                                text-slate-500
                                hover:text-red-500
                            "
                        >

                            <X size={14} />

                            Clear Filters

                        </button>

                    )}

                </div>


                <form
                    onSubmit={handleSearch}
                    className="
                        grid
                        grid-cols-1
                        gap-3
                        p-5
                        md:grid-cols-3
                        lg:grid-cols-4
                    "
                >

                    {/* SEARCH */}

                    <div className="relative lg:col-span-2">

                        <Search
                            size={17}
                            className="
                                absolute
                                left-3.5
                                top-1/2
                                -translate-y-1/2
                                text-slate-400
                            "
                        />

                        <input
                            type="text"
                            value={filters.search}
                            onChange={(e) =>
                                setFilters((prev) => ({
                                    ...prev,
                                    search:
                                        e.target.value,
                                }))
                            }
                            placeholder="Search candidate or document..."
                            className="
                                h-11
                                w-full
                                rounded-xl
                                border
                                border-slate-200
                                bg-slate-50
                                pl-10
                                pr-4
                                text-sm
                                outline-none
                                transition
                                focus:border-[#2563EB]
                                focus:bg-white
                                focus:ring-4
                                focus:ring-[#2563EB]/10
                            "
                        />

                    </div>


                    {/* TYPE */}

                    <select
                        value={filters.type}
                        onChange={(e) => {

                            setPage(1);

                            setFilters((prev) => ({
                                ...prev,
                                type:
                                    e.target.value,
                            }));

                        }}
                        className="
                            h-11
                            rounded-xl
                            border
                            border-slate-200
                            bg-slate-50
                            px-3
                            text-sm
                            text-slate-600
                            outline-none
                            focus:border-[#2563EB]
                        "
                    >

                        <option value="">
                            All Documents
                        </option>

                        {DOCUMENT_TYPES.map(
                            (item) => (

                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>

                            )
                        )}

                    </select>


                    {/* STATUS */}

                    <select
                        value={filters.status}
                        onChange={(e) => {

                            setPage(1);

                            setFilters((prev) => ({
                                ...prev,
                                status:
                                    e.target.value,
                            }));

                        }}
                        className="
                            h-11
                            rounded-xl
                            border
                            border-slate-200
                            bg-slate-50
                            px-3
                            text-sm
                            text-slate-600
                            outline-none
                            focus:border-[#2563EB]
                        "
                    >

                        <option value="">
                            All Status
                        </option>

                        {STATUS_OPTIONS.map(
                            (item) => (

                                <option
                                    key={item.value}
                                    value={item.value}
                                >
                                    {item.label}
                                </option>

                            )
                        )}

                    </select>


                    <button
                        type="submit"
                        className="
                            h-11
                            rounded-xl
                            bg-[#0D3B8E]
                            px-5
                            text-sm
                            font-bold
                            text-white
                            transition
                            hover:bg-[#0A2F75]
                            md:col-span-3
                            lg:col-span-4
                        "
                    >

                        <span
                            className="
                                inline-flex
                                items-center
                                justify-center
                                gap-2
                            "
                        >

                            <Search size={16} />

                            Search Documents

                        </span>

                    </button>

                </form>

            </section>


            {/* =================================================
                TABLE
            ================================================= */}

            <section
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div className="overflow-x-auto">

                    <table
                        className="
                            min-w-[1100px]
                            w-full
                        "
                    >

                        <thead>

                            <tr
                                className="
                                    border-b
                                    border-slate-100
                                    bg-slate-50/70
                                "
                            >

                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Candidate
                                </th>

                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Document
                                </th>

                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Uploaded
                                </th>

                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Status
                                </th>

                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wide text-slate-500">
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {loading ? (

                                Array.from({
                                    length: 6,
                                }).map((_, index) => (

                                    <tr
                                        key={index}
                                        className="border-b border-slate-100"
                                    >

                                        <td colSpan={5}>
                                            <div
                                                className="
                                                    m-4
                                                    h-12
                                                    animate-pulse
                                                    rounded-xl
                                                    bg-slate-100
                                                "
                                            />
                                        </td>

                                    </tr>

                                ))

                            ) : documents.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={5}
                                        className="
                                            px-6
                                            py-20
                                            text-center
                                        "
                                    >

                                        <div
                                            className="
                                                mx-auto
                                                flex
                                                h-14
                                                w-14
                                                items-center
                                                justify-center
                                                rounded-2xl
                                                bg-slate-100
                                                text-slate-400
                                            "
                                        >

                                            <FileText size={25} />

                                        </div>

                                        <p
                                            className="
                                                mt-4
                                                text-sm
                                                font-semibold
                                                text-slate-700
                                            "
                                        >
                                            No documents found
                                        </p>

                                        <p
                                            className="
                                                mt-1
                                                text-xs
                                                text-slate-400
                                            "
                                        >
                                            Uploaded candidate documents will appear here.
                                        </p>

                                    </td>

                                </tr>

                            ) : (

                                documents.map(
                                    (item) => {

                                        const status =
                                            item.document?.status ||
                                            "Uploaded";


                                        const statusStyle =
                                            getStatusStyle(
                                                status
                                            );


                                        const StatusIcon =
                                            statusStyle.icon;


                                        const updateKey =
                                            `${item.candidateId}-${item.type}`;


                                        const isUpdating =
                                            updatingId ===
                                            updateKey;


                                        const documentLabel =
                                            DOCUMENT_TYPES.find(
                                                (document) =>
                                                    document.value ===
                                                    item.type
                                            )?.label ||
                                            item.type;


                                        return (

                                            <tr
                                                key={updateKey}
                                                className="
                                                    border-b
                                                    border-slate-100
                                                    transition
                                                    hover:bg-slate-50/60
                                                "
                                            >

                                                {/* CANDIDATE */}

                                                <td className="px-6 py-5">

                                                    <div>

                                                        <p
                                                            className="
                                                                text-sm
                                                                font-bold
                                                                text-slate-900
                                                            "
                                                        >
                                                            {
                                                                item.candidateName
                                                            }
                                                        </p>

                                                        <p
                                                            className="
                                                                mt-1
                                                                text-xs
                                                                text-slate-500
                                                            "
                                                        >
                                                            {
                                                                item.candidateEmail
                                                            }
                                                        </p>

                                                    </div>

                                                </td>


                                                {/* DOCUMENT */}

                                                <td className="px-6 py-5">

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

                                                            <FileText
                                                                size={18}
                                                            />

                                                        </div>


                                                        <div>

                                                            <p
                                                                className="
                                                                    text-sm
                                                                    font-semibold
                                                                    text-slate-800
                                                                "
                                                            >
                                                                {
                                                                    documentLabel
                                                                }
                                                            </p>

                                                            <p
                                                                className="
                                                                    mt-1
                                                                    max-w-[240px]
                                                                    truncate
                                                                    text-xs
                                                                    text-slate-400
                                                                "
                                                                title={
                                                                    item.document?.originalName
                                                                }
                                                            >
                                                                {
                                                                    item.document?.originalName ||
                                                                    "Document"
                                                                }
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* DATE */}

                                                <td className="px-6 py-5">

                                                    <p
                                                        className="
                                                            text-sm
                                                            font-medium
                                                            text-slate-700
                                                        "
                                                    >
                                                        {
                                                            item.document?.uploadedAt
                                                                ? new Date(
                                                                    item.document.uploadedAt
                                                                ).toLocaleDateString(
                                                                    "en-IN",
                                                                    {
                                                                        day:
                                                                            "2-digit",
                                                                        month:
                                                                            "short",
                                                                        year:
                                                                            "numeric",
                                                                    }
                                                                )
                                                                : "N/A"
                                                        }
                                                    </p>

                                                </td>


                                                {/* STATUS */}

                                                <td className="px-6 py-5">

                                                    <span
                                                        className={`
                                                            inline-flex
                                                            items-center
                                                            gap-1.5
                                                            rounded-full
                                                            border
                                                            px-3
                                                            py-1.5
                                                            text-xs
                                                            font-bold
                                                            ${statusStyle.wrapper}
                                                        `}
                                                    >

                                                        <StatusIcon
                                                            size={13}
                                                        />

                                                        {status}

                                                    </span>

                                                </td>


                                                {/* ACTION */}

                                                <td className="px-6 py-5">

                                                    <div
                                                        className="
                                                            flex
                                                            items-center
                                                            justify-end
                                                            gap-2
                                                        "
                                                    >

                                                        {/* VIEW */}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleView(
                                                                    item.document?.url
                                                                )
                                                            }
                                                            className="
                                                                inline-flex
                                                                h-9
                                                                items-center
                                                                gap-1.5
                                                                rounded-lg
                                                                border
                                                                border-slate-200
                                                                bg-white
                                                                px-3
                                                                text-xs
                                                                font-semibold
                                                                text-slate-600
                                                                transition
                                                                hover:border-[#0D3B8E]/30
                                                                hover:bg-[#EEF4FF]
                                                                hover:text-[#0D3B8E]
                                                            "
                                                        >

                                                            <Eye
                                                                size={14}
                                                            />

                                                            View

                                                        </button>


                                                        {/* VERIFY */}

                                                        {status !==
                                                            "Verified" && (

                                                            <button
                                                                type="button"
                                                                disabled={
                                                                    isUpdating
                                                                }
                                                                onClick={() =>
                                                                    handleStatusChange(
                                                                        item,
                                                                        "Verified"
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    h-9
                                                                    items-center
                                                                    gap-1.5
                                                                    rounded-lg
                                                                    bg-emerald-600
                                                                    px-3
                                                                    text-xs
                                                                    font-bold
                                                                    text-white
                                                                    transition
                                                                    hover:bg-emerald-700
                                                                    disabled:cursor-not-allowed
                                                                    disabled:opacity-50
                                                                "
                                                            >

                                                                <CheckCircle2
                                                                    size={14}
                                                                />

                                                                {isUpdating
                                                                    ? "Updating..."
                                                                    : "Verify"}

                                                            </button>

                                                        )}


                                                        {/* ACTION REQUIRED */}

                                                        {status !==
                                                            "Action Required" && (

                                                            <button
                                                                type="button"
                                                                disabled={
                                                                    isUpdating
                                                                }
                                                                onClick={() =>
                                                                    handleStatusChange(
                                                                        item,
                                                                        "Action Required"
                                                                    )
                                                                }
                                                                className="
                                                                    inline-flex
                                                                    h-9
                                                                    items-center
                                                                    gap-1.5
                                                                    rounded-lg
                                                                    border
                                                                    border-red-200
                                                                    bg-red-50
                                                                    px-3
                                                                    text-xs
                                                                    font-bold
                                                                    text-red-600
                                                                    transition
                                                                    hover:bg-red-100
                                                                    disabled:cursor-not-allowed
                                                                    disabled:opacity-50
                                                                "
                                                            >

                                                                <AlertCircle
                                                                    size={14}
                                                                />

                                                                Action Required

                                                            </button>

                                                        )}

                                                    </div>

                                                </td>

                                            </tr>

                                        );

                                    }
                                )

                            )}

                        </tbody>

                    </table>

                </div>

            </section>


            {/* =================================================
                PAGINATION
            ================================================= */}

            {!loading &&
                documents.length > 0 && (

                    <Pagination

                        currentPage={page}

                        totalPages={totalPages}

                        totalRecords={total}

                        perPage={PER_PAGE}

                        onPageChange={(nextPage) => {

                            setPage(nextPage);

                            window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                            });

                        }}

                        label="Documents"

                    />

                )}

        </div>

    );

}