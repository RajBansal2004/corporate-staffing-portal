"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    Save,
    Loader2,
    Megaphone,
    CalendarDays,
    FileText,
    Settings2,
} from "lucide-react";


// =====================================================
// Notice Types
// =====================================================

const NOTICE_TYPES = [
    "General",
    "Announcement",
    "Recruitment",
    "Holiday",
    "Policy",
    "Compliance",
    "Event",
    "Other",
];


// =====================================================
// Generate Slug
// =====================================================

const generateSlug = (text) => {

    return text
        .toString()
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

};


// =====================================================
// Component
// =====================================================

export default function NoticeForm({

    loading = false,

    defaultValues = null,

    onSubmit,

}) {

    // =====================================================
    // Form State
    // =====================================================

    const [form, setForm] = useState({

        title: "",

        slug: "",

        type: "General",

        shortDescription: "",

        description: "",

        publishDate: "",

        expiryDate: "",

        sortOrder: "0",

        status: "Active",

    });


    // =====================================================
    // Error
    // =====================================================

    const [error, setError] =
        useState("");


    // =====================================================
    // Slug Manual Edit State
    // =====================================================

    const [
        slugManuallyEdited,
        setSlugManuallyEdited,
    ] = useState(false);


    // =====================================================
    // Default Values
    // =====================================================

    useEffect(() => {

        // -------------------------------------------------
        // Create Mode
        // -------------------------------------------------

        if (!defaultValues) {

            setSlugManuallyEdited(false);

            setForm({

                title: "",

                slug: "",

                type: "General",

                shortDescription: "",

                description: "",

                publishDate: "",

                expiryDate: "",

                sortOrder: "0",

                status: "Active",

            });

            setError("");

            return;

        }


        // -------------------------------------------------
        // Edit Mode
        // -------------------------------------------------

        setSlugManuallyEdited(true);

        setForm({

            title:
                defaultValues.title || "",

            slug:
                defaultValues.slug || "",

            type:
                defaultValues.type ||
                "General",

            shortDescription:
                defaultValues.shortDescription ||
                "",

            description:
                defaultValues.description ||
                "",

            publishDate:
                formatDate(
                    defaultValues.publishDate
                ),

            expiryDate:
                formatDate(
                    defaultValues.expiryDate
                ),

            sortOrder:
                String(
                    defaultValues.sortOrder ?? 0
                ),

            status:
                defaultValues.status ||
                "Active",

        });

        setError("");

    }, [defaultValues]);


    // =====================================================
    // Change Handler
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;


        // =================================================
        // TITLE
        // =================================================

        if (name === "title") {

            setForm((prev) => ({

                ...prev,

                title: value,

                slug:
                    slugManuallyEdited
                        ? prev.slug
                        : generateSlug(value),

            }));

            setError("");

            return;

        }


        // =================================================
        // SLUG
        // =================================================

        if (name === "slug") {

            setSlugManuallyEdited(true);

            setForm((prev) => ({

                ...prev,

                slug:
                    generateSlug(value),

            }));

            setError("");

            return;

        }


        // =================================================
        // OTHER FIELDS
        // =================================================

        setForm((prev) => ({

            ...prev,

            [name]: value,

        }));

        setError("");

    };


    // =====================================================
    // Submit
    // =====================================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // =================================================
        // Title Validation
        // =================================================

        if (!form.title.trim()) {

            setError(
                "Notice title is required."
            );

            return;

        }


        // =================================================
        // Short Description Validation
        // =================================================

        if (
            form.shortDescription.length >
            300
        ) {

            setError(
                "Short description cannot exceed 300 characters."
            );

            return;

        }


        // =================================================
        // Date Validation
        // =================================================

        if (
            form.publishDate &&
            form.expiryDate &&
            form.expiryDate <
            form.publishDate
        ) {

            setError(
                "Expiry date cannot be before publish date."
            );

            return;

        }


        // =================================================
        // Generate Final Slug
        // =================================================

        const finalSlug =
            form.slug.trim() ||
            generateSlug(form.title);


        if (!finalSlug) {

            setError(
                "Unable to generate notice slug."
            );

            return;

        }


        // =================================================
        // Final Data
        // =================================================

        const data = {

            title:
                form.title.trim(),

            slug:
                finalSlug,

            type:
                form.type,

            shortDescription:
                form.shortDescription.trim(),

            description:
                form.description.trim(),

            publishDate:
                form.publishDate,

            expiryDate:
                form.expiryDate,

            sortOrder:
                form.sortOrder || "0",

            status:
                form.status,

        };


        // =================================================
        // Submit
        // =================================================

        try {

            await onSubmit(data);

        } catch (submitError) {

            console.error(
                "NOTICE FORM SUBMIT ERROR:",
                submitError
            );

        }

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
                shadow-[0_2px_20px_rgba(15,23,42,0.05)]
            "
        >

            {/* =================================================
                Header
            ================================================= */}

            <div
                className="
                    flex
                    items-center
                    gap-4
                    border-b
                    border-slate-200
                    px-6
                    py-5
                    sm:px-8
                "
            >

                <div
                    className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-[#0D3B8E]/10
                        text-[#0D3B8E]
                    "
                >

                    <Megaphone
                        size={21}
                    />

                </div>


                <div>

                    <h2
                        className="
                            text-lg
                            font-semibold
                            text-slate-900
                        "
                    >
                        Notice Information
                    </h2>


                    <p
                        className="
                            mt-1
                            text-sm
                            text-slate-500
                        "
                    >
                        Add the notice details and publishing information.
                    </p>

                </div>

            </div>


            <div
                className="
                    space-y-8
                    p-6
                    sm:p-8
                "
            >

                {/* =================================================
                    Basic Information
                ================================================= */}

                <section>

                    <SectionTitle
                        icon={FileText}
                        title="Basic Information"
                        description="Provide the main details of the notice."
                    />


                    <div
                        className="
                            mt-5
                            grid
                            grid-cols-1
                            gap-5
                            md:grid-cols-2
                        "
                    >

                        {/* Title */}

                        <Input

                            label="Notice Title"

                            name="title"

                            value={
                                form.title
                            }

                            onChange={
                                handleChange
                            }

                            placeholder="e.g. Office Holiday Notice"

                            required

                        />


                        {/* Slug */}

                        <div>

                            <Input

                                label="Slug"

                                name="slug"

                                value={
                                    form.slug
                                }

                                onChange={
                                    handleChange
                                }

                                placeholder="office-holiday-notice"

                            />

                            <p
                                className="
                                    mt-1.5
                                    text-xs
                                    text-slate-400
                                "
                            >
                                Automatically generated from title. You can edit it manually.
                            </p>

                        </div>


                        {/* Notice Type */}

                        <Select

                            label="Notice Type"

                            name="type"

                            value={
                                form.type
                            }

                            onChange={
                                handleChange
                            }

                            options={
                                NOTICE_TYPES
                            }

                        />


                        {/* Sort Order */}

                        <Input

                            label="Sort Order"

                            name="sortOrder"

                            type="number"

                            min="0"

                            value={
                                form.sortOrder
                            }

                            onChange={
                                handleChange
                            }

                            placeholder="0"

                        />


                        {/* Short Description */}

                        <div
                            className="
                                md:col-span-2
                            "
                        >

                            <Textarea

                                label="Short Description"

                                name="shortDescription"

                                value={
                                    form.shortDescription
                                }

                                onChange={
                                    handleChange
                                }

                                placeholder="Brief summary of this notice..."

                                rows={3}

                            />


                            <div
                                className="
                                    mt-1
                                    flex
                                    justify-end
                                "
                            >

                                <p
                                    className={`
                                        text-xs
                                        ${
                                            form.shortDescription.length >
                                            300
                                                ? "text-red-500"
                                                : "text-slate-400"
                                        }
                                    `}
                                >
                                    {
                                        form.shortDescription.length
                                    }
                                    /300
                                </p>

                            </div>

                        </div>


                        {/* Description */}

                        <div
                            className="
                                md:col-span-2
                            "
                        >

                            <Textarea

                                label="Description"

                                name="description"

                                value={
                                    form.description
                                }

                                onChange={
                                    handleChange
                                }

                                placeholder="Write the complete notice..."

                                rows={8}

                            />

                        </div>

                    </div>

                </section>


                {/* =================================================
                    Publishing
                ================================================= */}

                <section>

                    <SectionTitle

                        icon={CalendarDays}

                        title="Publishing"

                        description="Control when this notice should be visible."

                    />


                    <div
                        className="
                            mt-5
                            grid
                            grid-cols-1
                            gap-5
                            md:grid-cols-3
                        "
                    >

                        {/* Publish Date */}

                        <Input

                            label="Publish Date"

                            name="publishDate"

                            type="date"

                            value={
                                form.publishDate
                            }

                            onChange={
                                handleChange
                            }

                        />


                        {/* Expiry Date */}

                        <Input

                            label="Expiry Date"

                            name="expiryDate"

                            type="date"

                            value={
                                form.expiryDate
                            }

                            onChange={
                                handleChange
                            }

                        />


                        {/* Status */}

                        <Select

                            label="Status"

                            name="status"

                            value={
                                form.status
                            }

                            onChange={
                                handleChange
                            }

                            options={[
                                "Active",
                                "Inactive",
                            ]}

                        />

                    </div>

                </section>


                {/* =================================================
                    Settings Preview
                ================================================= */}

                <section>

                    <SectionTitle

                        icon={Settings2}

                        title="Notice Status"

                        description="Review the current notice configuration."

                    />


                    <div
                        className="
                            mt-5
                            rounded-2xl
                            border
                            border-slate-200
                            bg-slate-50/70
                            p-5
                        "
                    >

                        <div
                            className="
                                flex
                                flex-col
                                gap-4
                                sm:flex-row
                                sm:items-center
                                sm:justify-between
                            "
                        >

                            <div>

                                <p
                                    className="
                                        text-sm
                                        font-semibold
                                        text-slate-800
                                    "
                                >
                                    {form.title ||
                                        "Untitled Notice"}
                                </p>


                                <p
                                    className="
                                        mt-1
                                        text-xs
                                        text-slate-400
                                    "
                                >
                                    /{form.slug ||
                                        "notice-slug"}
                                </p>

                            </div>


                            <span
                                className={`
                                    inline-flex
                                    w-fit
                                    rounded-full
                                    px-3
                                    py-1.5
                                    text-xs
                                    font-semibold
                                    ${
                                        form.status ===
                                        "Active"
                                            ? "bg-emerald-50 text-emerald-600"
                                            : "bg-slate-100 text-slate-500"
                                    }
                                `}
                            >

                                {form.status}

                            </span>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    Error
                ================================================= */}

                {error && (

                    <div
                        className="
                            rounded-xl
                            border
                            border-red-200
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


                {/* =================================================
                    Footer
                ================================================= */}

                <div
                    className="
                        flex
                        flex-col-reverse
                        gap-3
                        border-t
                        border-slate-100
                        pt-6
                        sm:flex-row
                        sm:justify-end
                    "
                >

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
                            px-6
                            py-3
                            text-sm
                            font-semibold
                            text-white
                            shadow-sm
                            transition
                            hover:bg-[#0a3279]
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >

                        {loading ? (

                            <Loader2
                                size={18}
                                className="animate-spin"
                            />

                        ) : (

                            <Save
                                size={18}
                            />

                        )}


                        {loading
                            ? "Saving..."
                            : defaultValues
                                ? "Update Notice"
                                : "Create Notice"
                        }

                    </button>

                </div>

            </div>

        </form>

    );

}


// =====================================================
// Section Title
// =====================================================

function SectionTitle({

    icon: Icon,

    title,

    description,

}) {

    return (

        <div
            className="
                flex
                items-start
                gap-3
            "
        >

            <div
                className="
                    mt-0.5
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-slate-100
                    text-slate-600
                "
            >

                <Icon
                    size={17}
                />

            </div>


            <div>

                <h3
                    className="
                        text-sm
                        font-semibold
                        text-slate-800
                    "
                >

                    {title}

                </h3>


                <p
                    className="
                        mt-1
                        text-xs
                        text-slate-400
                    "
                >

                    {description}

                </p>

            </div>

        </div>

    );

}


// =====================================================
// Input
// =====================================================

function Input({

    label,

    required,

    ...props

}) {

    return (

        <div>

            <label
                className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-slate-700
                "
            >

                {label}

                {required && (

                    <span
                        className="
                            ml-1
                            text-red-500
                        "
                    >
                        *
                    </span>

                )}

            </label>


            <input

                {...props}

                className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-slate-800
                    outline-none
                    transition
                    placeholder:text-slate-400
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-50
                "

            />

        </div>

    );

}


// =====================================================
// Select
// =====================================================

function Select({

    label,

    options,

    ...props

}) {

    return (

        <div>

            <label
                className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-slate-700
                "
            >

                {label}

            </label>


            <select

                {...props}

                className="
                    w-full
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-slate-800
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-50
                "
            >

                {options.map(
                    (option) => (

                        <option
                            key={option}
                            value={option}
                        >

                            {option}

                        </option>

                    )
                )}

            </select>

        </div>

    );

}


// =====================================================
// Textarea
// =====================================================

function Textarea({

    label,

    ...props

}) {

    return (

        <div>

            <label
                className="
                    mb-2
                    block
                    text-sm
                    font-medium
                    text-slate-700
                "
            >

                {label}

            </label>


            <textarea

                {...props}

                className="
                    w-full
                    resize-y
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    py-3
                    text-sm
                    text-slate-800
                    outline-none
                    transition
                    placeholder:text-slate-400
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-blue-50
                "

            />

        </div>

    );

}


// =====================================================
// Date Helper
// =====================================================

function formatDate(value) {

    if (!value) return "";


    const date =
        new Date(value);


    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "";

    }


    return date
        .toISOString()
        .split("T")[0];

}