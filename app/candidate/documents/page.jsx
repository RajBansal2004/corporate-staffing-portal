"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    FileText,
    GraduationCap,
    Briefcase,
    Building2,
    Upload,
    CheckCircle2,
    Clock3,
    BadgeCheck,
    AlertCircle,
    Eye,
    RefreshCw,
    Trash2,
    Info,
    ShieldCheck,
    FileCheck,
    Sparkles,
    Files,
} from "lucide-react";

import { toast } from "sonner";

import {
    getMyProfile,
    uploadCandidateDocument,
    deleteCandidateDocument,
} from "../../services/candidate.service";


// =====================================================
// DOCUMENT CONFIG
// =====================================================

const DOCUMENT_CONFIG = {

    resume: {
        id: "resume",
        name: "Resume / CV",
        description:
            "Upload your latest updated curriculum vitae or resume.",
        required: true,
        accept: ".pdf,.doc,.docx",
        formats:
            "PDF, DOC, DOCX up to 5MB",
    },

    education: {
        id: "education",
        name: "Educational Certificate",
        description:
            "Upload your highest qualification degree, diploma or mark sheet.",
        required: true,
        accept:
            ".pdf,.jpg,.jpeg,.png",
        formats:
            "PDF, JPG, PNG up to 5MB",
    },

    experience: {
        id: "experience",
        name: "Experience Certificate",
        description:
            "Upload your previous company experience letter or relieving certificate.",
        required: false,
        optionalNote:
            "Optional for freshers / candidates without prior work experience",
        accept:
            ".pdf,.jpg,.jpeg,.png",
        formats:
            "PDF, JPG, PNG up to 5MB",
    },

    bank: {
        id: "bank",
        name: "Bank Details",
        description:
            "Upload a copy of your Bank Passbook, Cancelled Cheque, or Bank Statement.",
        required: true,
        accept:
            ".pdf,.jpg,.jpeg,.png",
        formats:
            "PDF, JPG, PNG up to 5MB",
    },

};


// =====================================================
// INITIAL DOCUMENT STATE
// =====================================================

const createInitialDocuments = () => {

    return Object.fromEntries(

        Object.entries(
            DOCUMENT_CONFIG
        ).map(
            ([id, config]) => [

                id,

                {
                    ...config,

                    status: "Pending",

                    file: null,

                    fileName: "",

                    fileSize: "",

                    fileUrl: "",

                    uploadedAt: null,

                },

            ]
        )

    );

};


// =====================================================
// FORMAT FILE SIZE
// =====================================================

function formatFileSize(bytes) {

    if (!bytes) {

        return "";

    }


    if (bytes < 1024) {

        return `${bytes} B`;

    }


    if (bytes < 1024 * 1024) {

        return `${(
            bytes / 1024
        ).toFixed(1)} KB`;

    }


    return `${(
        bytes /
        (1024 * 1024)
    ).toFixed(2)} MB`;

}


// =====================================================
// MAP API DOCUMENT
// =====================================================

function mapDocument(
    config,
    document
) {

    if (!document?.url) {

        return {

            ...config,

            status:
                document?.status ||
                "Pending",

            file: null,

            fileName: "",

            fileSize: "",

            fileUrl: "",

            uploadedAt: null,

        };

    }


    return {

        ...config,

        status:
            document.status ||
            "Uploaded",

        file: null,

        fileName:
            document.originalName ||
            "Uploaded Document",

        fileSize:
            document.size
                ? formatFileSize(
                    document.size
                )
                : "",

        fileUrl:
            document.url,

        uploadedAt:
            document.uploadedAt
                ? new Date(
                    document.uploadedAt
                ).toLocaleDateString()
                : null,

        public_id:
            document.public_id ||
            "",

    };

}


// =====================================================
// PAGE
// =====================================================

export default function CandidateDocumentsPage() {

    const [loading, setLoading] =
        useState(true);

    const [profile, setProfile] =
        useState(null);

    const [
        documents,
        setDocuments,
    ] = useState(
        createInitialDocuments()
    );

    const [
        uploadingId,
        setUploadingId,
    ] = useState(null);


    // =================================================
    // FILE INPUT REFS
    // =================================================

    const fileInputRefs = {

        resume:
            useRef(null),

        education:
            useRef(null),

        experience:
            useRef(null),

        bank:
            useRef(null),

    };


    // =================================================
    // LOAD PROFILE
    // =================================================

    useEffect(() => {

        loadInitialData();

    }, []);


    // =================================================
    // REFRESH WHEN WINDOW GETS FOCUS
    // =================================================

    useEffect(() => {

        const handleFocus = () => {

            loadInitialData(
                false
            );

        };


        window.addEventListener(
            "focus",
            handleFocus
        );


        return () => {

            window.removeEventListener(
                "focus",
                handleFocus
            );

        };

    }, []);


    // =================================================
    // LOAD DATA FROM API
    // =================================================

    async function loadInitialData(
        showLoader = true
    ) {

        try {

            if (showLoader) {

                setLoading(true);

            }


            const response =
                await getMyProfile();


            const data =
                response?.data || {};


            setProfile(data);


            const apiDocuments =
                data.documents || {};


            // -----------------------------------------
            // Backward compatibility with old resume
            // -----------------------------------------

            if (
                !apiDocuments.resume &&
                data.resume?.url
            ) {

                apiDocuments.resume =
                    data.resume;

            }


            const mappedDocuments =
                createInitialDocuments();


            Object.keys(
                DOCUMENT_CONFIG
            ).forEach((type) => {

                mappedDocuments[type] =
                    mapDocument(
                        DOCUMENT_CONFIG[type],
                        apiDocuments[type]
                    );

            });


            setDocuments(
                mappedDocuments
            );


        } catch (error) {

            console.error(
                "DOCUMENT LOAD ERROR:",
                error
            );


            toast.error(

                error?.response?.data
                    ?.message ||

                "Unable to load documents."

            );


        } finally {

            if (showLoader) {

                setLoading(false);

            }

        }

    }


    // =================================================
    // COUNTS
    // =================================================

    const docList =
        Object.values(
            documents
        );


    const totalCount =
        docList.length;


    const uploadedCount =
        docList.filter(
            (doc) =>
                doc.status ===
                    "Uploaded" ||
                doc.status ===
                    "Verified"
        ).length;


    const pendingCount =
        docList.filter(
            (doc) =>
                doc.status ===
                    "Pending" ||
                doc.status ===
                    "Action Required"
        ).length;


    const verifiedCount =
        docList.filter(
            (doc) =>
                doc.status ===
                "Verified"
        ).length;


    // =================================================
    // HANDLE FILE SELECT
    // =================================================

    const handleFileSelect =
        async (
            docId,
            event
        ) => {

            const selectedFile =
                event.target.files?.[0];


            if (!selectedFile) {

                return;

            }


            // -----------------------------------------
            // File size
            // -----------------------------------------

            if (
                selectedFile.size >
                5 *
                    1024 *
                    1024
            ) {

                toast.error(
                    "File size exceeds 5MB limit."
                );

                return;

            }


            // -----------------------------------------
            // Upload
            // -----------------------------------------

            setUploadingId(
                docId
            );


            try {

                await uploadCandidateDocument(
                    docId,
                    selectedFile
                );


                toast.success(
                    `${DOCUMENT_CONFIG[docId].name} uploaded successfully.`
                );


                // -------------------------------------
                // IMPORTANT:
                // Get fresh data from backend
                // -------------------------------------

                await loadInitialData(
                    false
                );


            } catch (error) {

                console.error(
                    "DOCUMENT UPLOAD ERROR:",
                    error
                );


                toast.error(

                    error?.response?.data
                        ?.message ||

                    `Failed to upload ${DOCUMENT_CONFIG[docId].name}.`

                );


            } finally {

                setUploadingId(
                    null
                );


                if (
                    fileInputRefs[
                        docId
                    ]?.current
                ) {

                    fileInputRefs[
                        docId
                    ].current.value =
                        "";

                }

            }

        };


    // =================================================
    // REMOVE DOCUMENT
    // =================================================

    const handleRemoveFile =
        async (
            docId
        ) => {

            const doc =
                documents[docId];


            if (!doc?.fileUrl) {

                return;

            }


            const confirmed =
                window.confirm(
                    `Remove "${doc.name}"?`
                );


            if (!confirmed) {

                return;

            }


            try {

                setUploadingId(
                    docId
                );


                await deleteCandidateDocument(
                    docId
                );


                toast.success(
                    `${doc.name} removed successfully.`
                );


                // -------------------------------------
                // Fresh API data
                // -------------------------------------

                await loadInitialData(
                    false
                );


            } catch (error) {

                console.error(
                    "DOCUMENT DELETE ERROR:",
                    error
                );


                toast.error(

                    error?.response?.data
                        ?.message ||

                    "Unable to remove document."

                );


            } finally {

                setUploadingId(
                    null
                );

            }

        };


    // =================================================
    // VIEW
    // =================================================

    const handleViewFile =
        (doc) => {

            if (!doc?.fileUrl) {

                toast.info(
                    "No document uploaded."
                );

                return;

            }


            window.open(
                doc.fileUrl,
                "_blank",
                "noopener,noreferrer"
            );

        };


    // =================================================
    // LOADING
    // =================================================

    if (loading) {

        return (

            <div className="space-y-6">

                <div
                    className="
                        h-44
                        rounded-3xl
                        bg-slate-200
                        animate-pulse
                    "
                />

                <div className="space-y-4">

                    {Array.from({
                        length: 4,
                    }).map(
                        (_, index) => (

                            <div
                                key={index}
                                className="
                                    h-32
                                    rounded-2xl
                                    bg-slate-100
                                    animate-pulse
                                "
                            />

                        )
                    )}

                </div>

            </div>

        );

    }


    // =================================================
    // RENDER
    // =================================================

    return (

        <div className="space-y-8 sm:space-y-9">

            {/* ========================================
                HERO
            ======================================== */}

            <div className="relative">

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
                                d="
                                    M0 120
                                    C150 40
                                    320 180
                                    500 60
                                    L500 200
                                    L0 200
                                    Z
                                "
                                fill="white"
                            />

                        </svg>

                    </div>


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
                            "
                        >
                            📁 Document Portal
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
                            Documents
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
                            Upload and manage the documents required for your recruitment process.
                        </p>

                    </div>

                </div>


                {/* ====================================
                    STATS
                ==================================== */}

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

                        <MiniCard
                            title="Total Documents"
                            value={totalCount}
                            subtitle="Required / Optional"
                            icon={Files}
                        />

                        <MiniCard
                            title="Uploaded"
                            value={uploadedCount}
                            subtitle="Submitted"
                            icon={CheckCircle2}
                        />

                        <MiniCard
                            title="Pending"
                            value={pendingCount}
                            subtitle="Awaiting Upload"
                            icon={Clock3}
                        />

                        <MiniCard
                            title="Verified"
                            value={verifiedCount}
                            subtitle="Approved"
                            icon={BadgeCheck}
                        />

                    </div>

                </div>

            </div>


            {/* ========================================
                DOCUMENTS
            ======================================== */}

            <div className="space-y-4 sm:space-y-5">

                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                        gap-1
                        sm:gap-4
                        px-1
                    "
                >

                    <div>

                        <h2
                            className="
                                text-lg
                                sm:text-xl
                                font-bold
                                text-slate-900
                                tracking-tight
                            "
                        >
                            Required Documents
                        </h2>

                        <p
                            className="
                                text-xs
                                sm:text-sm
                                text-slate-500
                                font-medium
                            "
                        >
                            Please upload all required certificates and verification documents to expedite your onboarding.
                        </p>

                    </div>


                    <div
                        className="
                            flex
                            items-center
                            gap-2
                            text-xs
                            font-semibold
                            text-slate-500
                            self-start
                            sm:self-auto
                        "
                    >

                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                bg-emerald-50
                                border
                                border-emerald-200
                                px-2.5
                                py-1
                                text-emerald-700
                            "
                        >

                            <span
                                className="
                                    h-1.5
                                    w-1.5
                                    rounded-full
                                    bg-emerald-500
                                "
                            />

                            {uploadedCount} of {totalCount} Completed

                        </span>

                    </div>

                </div>


                <div className="space-y-4">

                    <DocumentCard
                        doc={documents.resume}
                        icon={FileText}
                        uploading={
                            uploadingId === "resume"
                        }
                        fileInputRef={
                            fileInputRefs.resume
                        }
                        onFileSelect={(e) =>
                            handleFileSelect(
                                "resume",
                                e
                            )
                        }
                        onView={() =>
                            handleViewFile(
                                documents.resume
                            )
                        }
                        onRemove={() =>
                            handleRemoveFile(
                                "resume"
                            )
                        }
                        onTriggerUpload={() =>
                            fileInputRefs.resume.current?.click()
                        }
                    />


                    <DocumentCard
                        doc={documents.education}
                        icon={GraduationCap}
                        uploading={
                            uploadingId === "education"
                        }
                        fileInputRef={
                            fileInputRefs.education
                        }
                        onFileSelect={(e) =>
                            handleFileSelect(
                                "education",
                                e
                            )
                        }
                        onView={() =>
                            handleViewFile(
                                documents.education
                            )
                        }
                        onRemove={() =>
                            handleRemoveFile(
                                "education"
                            )
                        }
                        onTriggerUpload={() =>
                            fileInputRefs.education.current?.click()
                        }
                    />


                    <DocumentCard
                        doc={documents.experience}
                        icon={Briefcase}
                        uploading={
                            uploadingId === "experience"
                        }
                        fileInputRef={
                            fileInputRefs.experience
                        }
                        onFileSelect={(e) =>
                            handleFileSelect(
                                "experience",
                                e
                            )
                        }
                        onView={() =>
                            handleViewFile(
                                documents.experience
                            )
                        }
                        onRemove={() =>
                            handleRemoveFile(
                                "experience"
                            )
                        }
                        onTriggerUpload={() =>
                            fileInputRefs.experience.current?.click()
                        }
                    />


                    <DocumentCard
                        doc={documents.bank}
                        icon={Building2}
                        uploading={
                            uploadingId === "bank"
                        }
                        fileInputRef={
                            fileInputRefs.bank
                        }
                        onFileSelect={(e) =>
                            handleFileSelect(
                                "bank",
                                e
                            )
                        }
                        onView={() =>
                            handleViewFile(
                                documents.bank
                            )
                        }
                        onRemove={() =>
                            handleRemoveFile(
                                "bank"
                            )
                        }
                        onTriggerUpload={() =>
                            fileInputRefs.bank.current?.click()
                        }
                    />

                </div>

            </div>


            {/* ========================================
                GUIDELINES
            ======================================== */}

            <div
                className="
                    rounded-2xl
                    border
                    border-slate-200/80
                    bg-white
                    p-5
                    sm:p-6
                    shadow-xs
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                        mb-3.5
                    "
                >

                    <div
                        className="
                            w-8
                            h-8
                            rounded-lg
                            bg-[#EEF4FF]
                            border
                            border-[#0D3B8E]/15
                            text-[#0D3B8E]
                            flex
                            items-center
                            justify-center
                            shrink-0
                        "
                    >

                        <Info
                            className="
                                w-4
                                h-4
                                text-[#0D3B8E]
                            "
                        />

                    </div>


                    <div>

                        <h3
                            className="
                                text-sm
                                sm:text-base
                                font-bold
                                text-slate-800
                                tracking-tight
                            "
                        >
                            Document Upload Guidelines
                        </h3>

                        <p
                            className="
                                text-xs
                                text-slate-500
                            "
                        >
                            Follow these instructions to ensure quick verification by our HR team.
                        </p>

                    </div>

                </div>


                <div
                    className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        lg:grid-cols-4
                        gap-3
                        pt-2
                    "
                >

                    <GuidelineItem
                        icon={FileCheck}
                        title="Clear & Legible"
                        desc="Ensure all text, seals, and certificates are sharp and easily readable."
                    />

                    <GuidelineItem
                        icon={Sparkles}
                        title="Supported Formats"
                        desc="Upload files in PDF, DOC, DOCX, JPG, or PNG formats only."
                    />

                    <GuidelineItem
                        icon={AlertCircle}
                        title="File Size Limit"
                        desc="Each individual file size must not exceed 5 MB."
                    />

                    <GuidelineItem
                        icon={ShieldCheck}
                        title="Unprotected Files"
                        desc="Do not upload password-protected, encrypted, or corrupted files."
                    />

                </div>

            </div>

        </div>

    );

}


// =====================================================
// DOCUMENT CARD
// =====================================================

function DocumentCard({
    doc,
    icon: Icon,
    uploading,
    fileInputRef,
    onFileSelect,
    onView,
    onRemove,
    onTriggerUpload,
}) {

    const isUploaded =
        doc.status === "Uploaded" ||
        doc.status === "Verified";


    return (

        <div
            className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-5
                sm:p-6
                shadow-xs
                transition-all
                duration-200
                hover:border-[#0D3B8E]/30
                hover:shadow-md
            "
        >

            <input
                ref={fileInputRef}
                type="file"
                accept={doc.accept}
                onChange={onFileSelect}
                className="hidden"
            />


            <div
                className="
                    flex
                    flex-col
                    lg:flex-row
                    lg:items-center
                    lg:justify-between
                    gap-5
                "
            >

                <div
                    className="
                        flex
                        items-start
                        gap-4
                        min-w-0
                    "
                >

                    <div
                        className="
                            w-11
                            h-11
                            sm:w-12
                            sm:h-12
                            rounded-xl
                            bg-[#EEF4FF]
                            border
                            border-[#0D3B8E]/15
                            text-[#0D3B8E]
                            flex
                            items-center
                            justify-center
                            shrink-0
                        "
                    >

                        <Icon
                            className="
                                w-5
                                h-5
                                sm:w-6
                                sm:h-6
                                text-[#0D3B8E]
                            "
                        />

                    </div>


                    <div
                        className="
                            min-w-0
                            flex-1
                        "
                    >

                        <div
                            className="
                                flex
                                flex-wrap
                                items-center
                                gap-2
                            "
                        >

                            <h3
                                className="
                                    text-base
                                    sm:text-lg
                                    font-bold
                                    text-slate-900
                                    tracking-tight
                                    group-hover:text-[#0D3B8E]
                                    transition-colors
                                "
                            >
                                {doc.name}
                            </h3>


                            {doc.required ? (

                                <span
                                    className="
                                        inline-flex
                                        items-center
                                        rounded-full
                                        bg-rose-50
                                        border
                                        border-rose-200
                                        px-2
                                        py-0.5
                                        text-[10.5px]
                                        font-semibold
                                        text-rose-700
                                    "
                                >
                                    Required
                                </span>

                            ) : (

                                <span
                                    className="
                                        inline-flex
                                        items-center
                                        rounded-full
                                        bg-slate-100
                                        border
                                        border-slate-200
                                        px-2
                                        py-0.5
                                        text-[10.5px]
                                        font-semibold
                                        text-slate-600
                                    "
                                >
                                    Optional
                                </span>

                            )}


                            <DocumentStatusBadge
                                status={
                                    doc.status
                                }
                            />

                        </div>


                        <p
                            className="
                                mt-1
                                text-xs
                                sm:text-sm
                                text-slate-500
                                leading-snug
                            "
                        >
                            {doc.description}
                        </p>


                        {doc.optionalNote &&
                            !isUploaded && (

                                <p
                                    className="
                                        mt-1
                                        text-[11px]
                                        text-slate-400
                                        italic
                                    "
                                >
                                    ℹ️ {doc.optionalNote}
                                </p>

                            )}


                        {isUploaded &&
                            doc.fileName && (

                                <div
                                    className="
                                        mt-2.5
                                        inline-flex
                                        flex-wrap
                                        items-center
                                        gap-2
                                        rounded-xl
                                        bg-slate-50
                                        border
                                        border-slate-200/70
                                        px-3
                                        py-1.5
                                        text-xs
                                        text-slate-700
                                    "
                                >

                                    <span
                                        className="
                                            font-semibold
                                            text-slate-800
                                            truncate
                                            max-w-[200px]
                                            sm:max-w-[280px]
                                        "
                                    >
                                        📄 {doc.fileName}
                                    </span>


                                    {doc.fileSize && (

                                        <span
                                            className="
                                                text-slate-400
                                                text-[11px]
                                            "
                                        >
                                            ({doc.fileSize})
                                        </span>

                                    )}


                                    {doc.uploadedAt && (

                                        <span
                                            className="
                                                text-slate-400
                                                text-[11px]
                                            "
                                        >
                                            • {doc.uploadedAt}
                                        </span>

                                    )}

                                </div>

                            )}

                    </div>

                </div>


                <div
                    className="
                        flex
                        items-center
                        gap-2.5
                        shrink-0
                        self-end
                        lg:self-center
                    "
                >

                    {isUploaded ? (

                        <>

                            <button
                                type="button"
                                onClick={onView}
                                className="
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    hover:bg-slate-50
                                    px-3.5
                                    py-2.5
                                    text-xs
                                    sm:text-sm
                                    font-semibold
                                    text-slate-700
                                    shadow-2xs
                                    transition-all
                                "
                            >

                                <Eye size={15} />

                                View

                            </button>


                            <button
                                type="button"
                                onClick={onTriggerUpload}
                                disabled={uploading}
                                className="
                                    inline-flex
                                    items-center
                                    gap-1.5
                                    rounded-xl
                                    border
                                    border-[#0D3B8E]/30
                                    bg-[#EEF4FF]
                                    hover:bg-[#E0ECFF]
                                    px-3.5
                                    py-2.5
                                    text-xs
                                    sm:text-sm
                                    font-semibold
                                    text-[#0D3B8E]
                                    shadow-2xs
                                    transition-all
                                "
                            >

                                {uploading ? (

                                    <RefreshCw
                                        size={15}
                                        className="animate-spin"
                                    />

                                ) : (

                                    <Upload
                                        size={15}
                                    />

                                )}

                                Replace

                            </button>


                            <button
                                type="button"
                                onClick={onRemove}
                                disabled={uploading}
                                title="Remove File"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    h-10
                                    w-10
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    hover:bg-rose-50
                                    hover:border-rose-200
                                    text-slate-400
                                    hover:text-rose-600
                                    shadow-2xs
                                    transition-all
                                    disabled:opacity-50
                                "
                            >

                                <Trash2
                                    size={16}
                                />

                            </button>

                        </>

                    ) : (

                        <div
                            className="
                                flex
                                flex-col
                                items-end
                                gap-1
                            "
                        >

                            <button
                                type="button"
                                onClick={onTriggerUpload}
                                disabled={uploading}
                                className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-xl
                                    bg-[#0D3B8E]
                                    hover:bg-[#092B6B]
                                    px-5
                                    py-2.5
                                    text-xs
                                    sm:text-sm
                                    font-semibold
                                    text-white
                                    shadow-2xs
                                    transition-all
                                    duration-150
                                    disabled:opacity-60
                                "
                            >

                                {uploading ? (

                                    <>
                                        <RefreshCw
                                            size={15}
                                            className="animate-spin"
                                        />

                                        Uploading...
                                    </>

                                ) : (

                                    <>
                                        <Upload
                                            size={15}
                                        />

                                        Upload Document
                                    </>

                                )}

                            </button>


                            <span
                                className="
                                    text-[11px]
                                    text-slate-400
                                    font-medium
                                "
                            >
                                {doc.formats}
                            </span>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}


// =====================================================
// STATUS BADGE
// =====================================================

function DocumentStatusBadge({
    status,
}) {

    switch (status) {

        case "Verified":

            return (

                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        bg-blue-50
                        border
                        border-blue-200
                        px-2
                        py-0.5
                        text-[10.5px]
                        font-semibold
                        text-[#0D3B8E]
                    "
                >

                    <BadgeCheck
                        size={12}
                    />

                    Verified

                </span>

            );


        case "Uploaded":

            return (

                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        bg-emerald-50
                        border
                        border-emerald-200
                        px-2
                        py-0.5
                        text-[10.5px]
                        font-semibold
                        text-emerald-700
                    "
                >

                    <CheckCircle2
                        size={12}
                    />

                    Uploaded

                </span>

            );


        case "Action Required":

            return (

                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        bg-rose-50
                        border
                        border-rose-200
                        px-2
                        py-0.5
                        text-[10.5px]
                        font-semibold
                        text-rose-700
                    "
                >

                    <AlertCircle
                        size={12}
                    />

                    Action Required

                </span>

            );


        default:

            return (

                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        rounded-full
                        bg-amber-50
                        border
                        border-amber-200
                        px-2
                        py-0.5
                        text-[10.5px]
                        font-semibold
                        text-amber-700
                    "
                >

                    <Clock3
                        size={12}
                    />

                    Pending

                </span>

            );

    }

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


// =====================================================
// GUIDELINE
// =====================================================

function GuidelineItem({
    icon: Icon,
    title,
    desc,
}) {

    return (

        <div
            className="
                rounded-xl
                border
                border-slate-100
                bg-slate-50/70
                p-3.5
                flex
                flex-col
                gap-1.5
            "
        >

            <div
                className="
                    flex
                    items-center
                    gap-2
                "
            >

                <Icon
                    size={15}
                    className="
                        text-[#0D3B8E]
                        shrink-0
                    "
                />

                <h4
                    className="
                        text-xs
                        font-bold
                        text-slate-800
                    "
                >
                    {title}
                </h4>

            </div>


            <p
                className="
                    text-[11px]
                    text-slate-500
                    leading-relaxed
                "
            >
                {desc}
            </p>

        </div>

    );

}