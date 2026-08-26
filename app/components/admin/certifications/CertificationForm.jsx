"use client";

import { useEffect, useRef, useState } from "react";

import {
    FileText,
    Upload,
    X,
    Save,
    Image as ImageIcon,
    ExternalLink,
} from "lucide-react";


// =====================================================
// Certification Types
// =====================================================

const TYPES = [
    "PF Registration",
    "ESIC Registration",
    "Labour License",
    "ISO Certification",
    "MSME",
    "GST",
    "Other",
];


// =====================================================
// Allowed Files
// =====================================================

const ALLOWED_TYPES = [
    "application/pdf",

    "application/msword",

    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    "image/jpeg",

    "image/jpg",

    "image/png",

    "image/webp",
];


// =====================================================
// Component
// =====================================================

export default function CertificationForm({
    loading = false,
    defaultValues = null,
    onSubmit,
}) {

    const fileRef = useRef(null);

    const [form, setForm] = useState({
        name: "",
        type: "",
        issuingAuthority: "",
        certificateNumber: "",
        issueDate: "",
        expiryDate: "",
        description: "",
        sortOrder: 0,
        status: "Active",
    });

    const [file, setFile] = useState(null);

    const [existingDocument, setExistingDocument] =
        useState("");

    const [error, setError] = useState("");


    // =====================================================
    // Edit / Default Data
    // =====================================================

    useEffect(() => {

        if (!defaultValues) {

            setForm({
                name: "",
                type: "",
                issuingAuthority: "",
                certificateNumber: "",
                issueDate: "",
                expiryDate: "",
                description: "",
                sortOrder: 0,
                status: "Active",
            });

            setFile(null);

            setExistingDocument("");

            if (fileRef.current) {
                fileRef.current.value = "";
            }

            return;
        }


        setForm({

            name:
                defaultValues.name || "",

            type:
                defaultValues.type || "",

            issuingAuthority:
                defaultValues.issuingAuthority || "",

            certificateNumber:
                defaultValues.certificateNumber || "",

            issueDate:
                toInputDate(
                    defaultValues.issueDate
                ),

            expiryDate:
                toInputDate(
                    defaultValues.expiryDate
                ),

            description:
                defaultValues.description || "",

            sortOrder:
                defaultValues.sortOrder ?? 0,

            status:
                defaultValues.status || "Active",

        });


        setExistingDocument(
            defaultValues.document || ""
        );

        setFile(null);

        setError("");

        if (fileRef.current) {
            fileRef.current.value = "";
        }

    }, [defaultValues]);


    // =====================================================
    // Input Change
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;


        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };


    // =====================================================
    // File Selection
    // =====================================================

    const handleFile = (e) => {

        const selected =
            e.target.files?.[0];


        if (!selected) {
            return;
        }


        // -------------------------------------------------
        // Type validation
        // -------------------------------------------------

        if (
            !ALLOWED_TYPES.includes(
                selected.type
            )
        ) {

            setError(
                "Only PDF, DOC, DOCX, JPG, JPEG, PNG and WEBP files are allowed."
            );

            e.target.value = "";

            return;
        }


        // -------------------------------------------------
        // Size validation
        // -------------------------------------------------

        if (
            selected.size >
            25 * 1024 * 1024
        ) {

            setError(
                "File size must be less than 25 MB."
            );

            e.target.value = "";

            return;
        }


        // -------------------------------------------------
        // Valid
        // -------------------------------------------------

        setError("");

        setFile(selected);

    };


    // =====================================================
    // Remove Selected File
    // =====================================================

    const removeFile = () => {

        setFile(null);

        if (fileRef.current) {
            fileRef.current.value = "";
        }

    };


    // =====================================================
    // Submit
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // -------------------------------------------------
        // Name
        // -------------------------------------------------

        if (!form.name.trim()) {

            setError(
                "Certification name is required."
            );

            return;
        }


        // -------------------------------------------------
        // Type
        // -------------------------------------------------

        if (!form.type) {

            setError(
                "Certification type is required."
            );

            return;
        }


        // -------------------------------------------------
        // Date Validation
        // -------------------------------------------------

        if (
            form.issueDate &&
            form.expiryDate &&
            new Date(form.expiryDate) <
                new Date(form.issueDate)
        ) {

            setError(
                "Expiry date cannot be before issue date."
            );

            return;
        }


        // -------------------------------------------------
        // FormData
        // -------------------------------------------------

        const formData =
            new FormData();


        formData.append(
            "name",
            form.name.trim()
        );


        formData.append(
            "type",
            form.type
        );


        formData.append(
            "issuingAuthority",
            form.issuingAuthority
        );


        formData.append(
            "certificateNumber",
            form.certificateNumber
        );


        formData.append(
            "issueDate",
            form.issueDate
        );


        formData.append(
            "expiryDate",
            form.expiryDate
        );


        formData.append(
            "description",
            form.description
        );


        formData.append(
            "sortOrder",
            String(form.sortOrder)
        );


        formData.append(
            "status",
            form.status
        );


        // -------------------------------------------------
        // File
        // -------------------------------------------------

        if (file) {

            formData.append(
                "complianceDocument",
                file
            );

        }


        // -------------------------------------------------
        // Submit
        // -------------------------------------------------

        await onSubmit(formData);

    };


    // =====================================================
    // Render
    // =====================================================

    return (

        <form
            onSubmit={handleSubmit}
            className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
            "
        >

            {/* =====================================================
                Header
            ===================================================== */}

            <div
                className="
                    border-b
                    border-slate-100
                    px-6
                    py-5
                    sm:px-8
                "
            >

                <div className="flex items-center gap-3">

                    <div
                        className="
                            flex
                            h-10
                            w-10
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]/10
                            text-[#0D3B8E]
                        "
                    >

                        <FileText size={20} />

                    </div>


                    <div>

                        <h2
                            className="
                                text-base
                                font-bold
                                text-slate-900
                            "
                        >
                            Certification Details
                        </h2>


                        <p
                            className="
                                mt-0.5
                                text-xs
                                text-slate-400
                            "
                        >
                            Add certification and compliance information.
                        </p>

                    </div>

                </div>

            </div>


            {/* =====================================================
                Body
            ===================================================== */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-5
                    p-6
                    sm:p-8
                    lg:grid-cols-2
                "
            >

                {/* =================================================
                    Certification Name
                ================================================= */}

                <Field
                    label="Certification Name"
                    required
                >

                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. ISO 9001:2015"
                        className={inputClass}
                    />

                </Field>


                {/* =================================================
                    Type
                ================================================= */}

                <Field
                    label="Certification Type"
                    required
                >

                    <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className={inputClass}
                    >

                        <option value="">
                            Select certification type
                        </option>


                        {TYPES.map((type) => (

                            <option
                                key={type}
                                value={type}
                            >
                                {type}
                            </option>

                        ))}

                    </select>

                </Field>


                {/* =================================================
                    Issuing Authority
                ================================================= */}

                <Field
                    label="Issuing Authority"
                >

                    <input
                        name="issuingAuthority"
                        value={
                            form.issuingAuthority
                        }
                        onChange={handleChange}
                        placeholder="e.g. EPFO / ESIC / ISO Body"
                        className={inputClass}
                    />

                </Field>


                {/* =================================================
                    Certificate Number
                ================================================= */}

                <Field
                    label="Certificate Number"
                >

                    <input
                        name="certificateNumber"
                        value={
                            form.certificateNumber
                        }
                        onChange={handleChange}
                        placeholder="Enter certificate number"
                        className={inputClass}
                    />

                </Field>


                {/* =================================================
                    Issue Date
                ================================================= */}

                <Field
                    label="Issue Date"
                >

                    <input
                        type="date"
                        name="issueDate"
                        value={
                            form.issueDate
                        }
                        onChange={handleChange}
                        className={inputClass}
                    />

                </Field>


                {/* =================================================
                    Expiry Date
                ================================================= */}

                <Field
                    label="Expiry Date"
                >

                    <input
                        type="date"
                        name="expiryDate"
                        value={
                            form.expiryDate
                        }
                        onChange={handleChange}
                        className={inputClass}
                    />

                    <p
                        className="
                            mt-1.5
                            text-[11px]
                            text-slate-400
                        "
                    >
                        Leave empty if the certification has no expiry.
                    </p>

                </Field>


                {/* =================================================
                    Display Order
                ================================================= */}

                <Field
                    label="Display Order"
                >

                    <input
                        type="number"
                        min="0"
                        name="sortOrder"
                        value={
                            form.sortOrder
                        }
                        onChange={handleChange}
                        className={inputClass}
                    />

                </Field>


                {/* =================================================
                    Status
                ================================================= */}

                <Field
                    label="Status"
                >

                    <select
                        name="status"
                        value={
                            form.status
                        }
                        onChange={handleChange}
                        className={inputClass}
                    >

                        <option value="Active">
                            Active
                        </option>

                        <option value="Inactive">
                            Inactive
                        </option>

                    </select>

                </Field>


                {/* =================================================
                    Description
                ================================================= */}

                <div className="lg:col-span-2">

                    <Field
                        label="Description"
                    >

                        <textarea
                            name="description"
                            value={
                                form.description
                            }
                            onChange={handleChange}
                            rows={5}
                            placeholder="Enter certification description..."
                            className={`
                                ${inputClass}
                                h-auto
                                resize-y
                                py-3
                            `}
                        />

                    </Field>

                </div>


                {/* =================================================
                    Document Upload
                ================================================= */}

                <div className="lg:col-span-2">

                    <Field
                        label="Certificate Document"
                    >

                        {/* Hidden Input */}

                        <input
                            ref={fileRef}
                            type="file"
                            accept="
                                .pdf,
                                .doc,
                                .docx,
                                .jpg,
                                .jpeg,
                                .png,
                                .webp
                            "
                            onChange={handleFile}
                            className="hidden"
                            id="certification-document"
                        />


                        {/* =================================================
                            New File
                        ================================================= */}

                        {file ? (

                            <SelectedFile
                                file={file}
                                onRemove={removeFile}
                            />

                        ) : (

                            <UploadBox />

                        )}


                        {/* =================================================
                            Existing Document
                        ================================================= */}

                        {!file &&
                            existingDocument && (

                                <ExistingDocument
                                    url={
                                        existingDocument
                                    }
                                />

                            )}

                    </Field>

                </div>


                {/* =================================================
                    Error
                ================================================= */}

                {error && (

                    <div
                        className="
                            lg:col-span-2
                            rounded-xl
                            border
                            border-red-100
                            bg-red-50
                            px-4
                            py-3
                            text-sm
                            text-red-600
                        "
                    >
                        {error}
                    </div>

                )}

            </div>


            {/* =====================================================
                Footer
            ===================================================== */}

            <div
                className="
                    flex
                    flex-col-reverse
                    gap-3
                    border-t
                    border-slate-100
                    px-6
                    py-5
                    sm:flex-row
                    sm:justify-end
                    sm:px-8
                "
            >

                <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                        window.history.back()
                    }
                    className="
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-slate-600
                        transition
                        hover:bg-slate-50
                        disabled:opacity-50
                    "
                >
                    Cancel
                </button>


                <button
                    type="submit"
                    disabled={loading}
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-[#0D3B8E]
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-white
                        shadow-sm
                        transition
                        hover:bg-[#092f72]
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                    "
                >

                    <Save size={16} />

                    {loading
                        ? "Saving..."
                        : "Save Certification"}

                </button>

            </div>

        </form>

    );
}


// =====================================================
// Upload Box
// =====================================================

function UploadBox() {

    return (

        <label
            htmlFor="certification-document"
            className="
                flex
                cursor-pointer
                flex-col
                items-center
                justify-center
                rounded-2xl
                border-2
                border-dashed
                border-slate-200
                bg-slate-50/50
                px-6
                py-10
                text-center
                transition
                hover:border-[#0D3B8E]/40
                hover:bg-[#0D3B8E]/5
            "
        >

            <div
                className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-white
                    text-[#0D3B8E]
                    shadow-sm
                "
            >
                <Upload size={21} />
            </div>


            <p
                className="
                    mt-3
                    text-sm
                    font-semibold
                    text-slate-700
                "
            >
                Click to upload certificate
            </p>


            <p
                className="
                    mt-1
                    text-xs
                    text-slate-400
                "
            >
                PDF, DOC, DOCX, JPG, PNG or WEBP · Maximum 25 MB
            </p>

        </label>

    );
}


// =====================================================
// Selected File
// =====================================================

function SelectedFile({
    file,
    onRemove,
}) {

    const isImage =
        file.type.startsWith("image/");


    return (

        <div
            className="
                overflow-hidden
                rounded-2xl
                border
                border-blue-100
                bg-blue-50/50
            "
        >

            <div
                className="
                    flex
                    items-center
                    justify-between
                    gap-4
                    px-4
                    py-4
                "
            >

                <div
                    className="
                        flex
                        min-w-0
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
                            overflow-hidden
                            rounded-lg
                            bg-white
                            text-blue-600
                        "
                    >

                        {isImage ? (

                            <ImageIcon size={18} />

                        ) : (

                            <FileText size={18} />

                        )}

                    </div>


                    <div className="min-w-0">

                        <p
                            className="
                                truncate
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            {file.name}
                        </p>


                        <p
                            className="
                                text-xs
                                text-slate-400
                            "
                        >
                            {formatFileSize(file.size)}
                        </p>

                    </div>

                </div>


                <button
                    type="button"
                    onClick={onRemove}
                    className="
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        text-slate-400
                        transition
                        hover:bg-white
                        hover:text-red-500
                    "
                >
                    <X size={17} />
                </button>

            </div>


            {/* Image Preview */}

            {isImage && (

                <div
                    className="
                        border-t
                        border-blue-100
                        bg-white
                        p-4
                    "
                >

                    <img
                        src={URL.createObjectURL(file)}
                        alt="Selected certificate"
                        className="
                            max-h-64
                            w-auto
                            max-w-full
                            rounded-xl
                            border
                            border-slate-200
                            object-contain
                        "
                    />

                </div>

            )}

        </div>

    );
}


// =====================================================
// Existing Document
// =====================================================

function ExistingDocument({
    url,
}) {

    const isImage =
        /\.(jpg|jpeg|png|webp)(\?.*)?$/i.test(
            url
        );


    return (

        <div
            className="
                mt-3
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-slate-50
            "
        >

            <div
                className="
                    flex
                    items-center
                    justify-between
                    gap-4
                    px-4
                    py-3
                "
            >

                <div
                    className="
                        flex
                        min-w-0
                        items-center
                        gap-3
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
                            bg-white
                            text-slate-500
                        "
                    >

                        {isImage ? (
                            <ImageIcon size={17} />
                        ) : (
                            <FileText size={17} />
                        )}

                    </div>


                    <div className="min-w-0">

                        <p
                            className="
                                text-xs
                                font-semibold
                                text-slate-700
                            "
                        >
                            Existing certificate
                        </p>


                        <p
                            className="
                                mt-0.5
                                truncate
                                text-[11px]
                                text-slate-400
                            "
                        >
                            Document already uploaded
                        </p>

                    </div>

                </div>


                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                        inline-flex
                        shrink-0
                        items-center
                        gap-1.5
                        rounded-lg
                        border
                        border-slate-200
                        bg-white
                        px-3
                        py-2
                        text-xs
                        font-semibold
                        text-[#0D3B8E]
                        transition
                        hover:bg-[#0D3B8E]/5
                    "
                >
                    View
                    <ExternalLink size={13} />
                </a>

            </div>


            {/* Existing Image Preview */}

            {isImage && (

                <div
                    className="
                        border-t
                        border-slate-200
                        bg-white
                        p-4
                    "
                >

                    <img
                        src={url}
                        alt="Existing certificate"
                        className="
                            max-h-64
                            w-auto
                            max-w-full
                            rounded-xl
                            border
                            border-slate-200
                            object-contain
                        "
                    />

                </div>

            )}

        </div>

    );
}


// =====================================================
// Field
// =====================================================

function Field({
    label,
    required = false,
    children,
}) {

    return (

        <div>

            <label
                className="
                    mb-2
                    block
                    text-xs
                    font-semibold
                    text-slate-600
                "
            >

                {label}

                {required && (

                    <span className="ml-1 text-red-500">
                        *
                    </span>

                )}

            </label>


            {children}

        </div>

    );

}


// =====================================================
// Input Class
// =====================================================

const inputClass = `
    h-11
    w-full
    rounded-xl
    border
    border-slate-200
    bg-white
    px-3.5
    text-sm
    text-slate-700
    outline-none
    transition
    placeholder:text-slate-400
    focus:border-[#0D3B8E]
    focus:ring-2
    focus:ring-[#0D3B8E]/10
`;


// =====================================================
// Date Helper
// =====================================================

function toInputDate(date) {

    if (!date) {
        return "";
    }


    const d =
        new Date(date);


    if (
        Number.isNaN(
            d.getTime()
        )
    ) {
        return "";
    }


    return d
        .toISOString()
        .split("T")[0];

}


// =====================================================
// File Size
// =====================================================

function formatFileSize(bytes) {

    if (!bytes) {
        return "0 KB";
    }


    const mb =
        bytes /
        (1024 * 1024);


    if (mb >= 1) {

        return `${mb.toFixed(2)} MB`;

    }


    return `${Math.ceil(
        bytes / 1024
    )} KB`;

}