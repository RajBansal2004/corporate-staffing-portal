"use client";

import { useEffect, useRef, useState } from "react";
import {
    ImagePlus,
    X,
    Save,
    Loader2,
} from "lucide-react";

export default function IndustryForm({
    loading = false,
    defaultValues = null,
    onSubmit,
}) {

    const fileInputRef =
        useRef(null);

    const [form, setForm] = useState({
        name: "",
        slug: "",
        shortDescription: "",
        description: "",
        sortOrder: 0,
        status: "Active",
    });

    const [imageFile, setImageFile] =
        useState(null);

    const [preview, setPreview] =
        useState("");

    const [slugManuallyEdited, setSlugManuallyEdited] =
        useState(false);


    // =====================================================
    // Fill Existing Data
    // =====================================================

    useEffect(() => {

        if (!defaultValues) {
            return;
        }

        setForm({
            name:
                defaultValues.name || "",

            slug:
                defaultValues.slug || "",

            shortDescription:
                defaultValues.shortDescription || "",

            description:
                defaultValues.description || "",

            sortOrder:
                defaultValues.sortOrder ?? 0,

            status:
                defaultValues.status || "Active",
        });

        setPreview(
            defaultValues.image || ""
        );

        setSlugManuallyEdited(true);

    }, [defaultValues]);


    // =====================================================
    // Input Change
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));


        // Auto slug only when user
        // hasn't manually edited slug.

        if (
            name === "name" &&
            !slugManuallyEdited
        ) {

            setForm((current) => ({
                ...current,
                slug: generateSlug(value),
            }));

        }

    };


    // =====================================================
    // Slug Change
    // =====================================================

    const handleSlugChange = (e) => {

        setSlugManuallyEdited(true);

        setForm((current) => ({
            ...current,
            slug: e.target.value,
        }));

    };


    // =====================================================
    // Image Select
    // =====================================================

    const handleImageChange = (
        e
    ) => {

        const file =
            e.target.files?.[0];

        if (!file) {
            return;
        }


        // 5MB validation

        if (
            file.size >
            5 * 1024 * 1024
        ) {

            alert(
                "Image size must be less than 5MB."
            );

            e.target.value = "";

            return;

        }


        // Image validation

        if (
            ![
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp",
            ].includes(
                file.type
            )
        ) {

            alert(
                "Only JPG, JPEG, PNG and WEBP images are allowed."
            );

            e.target.value = "";

            return;

        }


        setImageFile(file);

        setPreview(
            URL.createObjectURL(file)
        );

    };


    // =====================================================
    // Remove Selected Image
    // =====================================================

    const removeImage = () => {

        setImageFile(null);

        /*
         * If editing existing record,
         * restore existing image.
         *
         * If creating new record,
         * clear preview.
         */

        setPreview(
            defaultValues?.image || ""
        );

        if (fileInputRef.current) {

            fileInputRef.current.value =
                "";

        }

    };


    // =====================================================
    // Submit
    // =====================================================

    const handleSubmit = async (
        e
    ) => {

        e.preventDefault();

        if (!form.name.trim()) {

            alert(
                "Industry name is required."
            );

            return;

        }


        const formData =
            new FormData();


        formData.append(
            "name",
            form.name.trim()
        );

        formData.append(
            "slug",
            form.slug.trim()
        );

        formData.append(
            "shortDescription",
            form.shortDescription.trim()
        );

        formData.append(
            "description",
            form.description.trim()
        );

        formData.append(
            "sortOrder",
            String(form.sortOrder)
        );

        formData.append(
            "status",
            form.status
        );


        /*
         * Only append image when
         * a NEW file has been selected.
         *
         * This is important for edit.
         *
         * Backend will keep old image
         * when no new file is uploaded.
         */

        if (imageFile) {

            formData.append(
                "industryImage",
                imageFile
            );

        }


        await onSubmit(
            formData
        );

    };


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

            {/* =================================================
                Form Header
            ================================================= */}

            <div
                className="
                    border-b
                    border-slate-100
                    px-6
                    py-5
                "
            >

                <h2 className="text-lg font-bold text-slate-900">
                    Industry Information
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                    Add or update industry details.
                </p>

            </div>


            {/* =================================================
                Form Body
            ================================================= */}

            <div className="space-y-6 p-6">


                {/* =================================================
                    Name + Slug
                ================================================= */}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* Name */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            Industry Name

                            <span className="ml-1 text-red-500">
                                *
                            </span>

                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="e.g. Manufacturing"
                            disabled={loading}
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
                                focus:ring-[#0D3B8E]/10
                                disabled:bg-slate-50
                            "
                        />

                    </div>


                    {/* Slug */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Slug
                        </label>

                        <input
                            type="text"
                            name="slug"
                            value={form.slug}
                            onChange={handleSlugChange}
                            placeholder="manufacturing"
                            disabled={loading}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-4
                                py-3
                                font-mono
                                text-sm
                                text-slate-800
                                outline-none
                                transition
                                placeholder:text-slate-400
                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-[#0D3B8E]/10
                                disabled:bg-slate-50
                            "
                        />

                        <p className="mt-1.5 text-xs text-slate-400">
                            Used in the public website URL.
                        </p>

                    </div>

                </div>


                {/* =================================================
                    Short Description
                ================================================= */}

                <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        Short Description

                    </label>

                    <textarea
                        name="shortDescription"
                        value={
                            form.shortDescription
                        }
                        onChange={handleChange}
                        rows={3}
                        maxLength={300}
                        placeholder="Brief description of this industry..."
                        disabled={loading}
                        className="
                            w-full
                            resize-none
                            rounded-xl
                            border
                            border-slate-200
                            px-4
                            py-3
                            text-sm
                            text-slate-800
                            outline-none
                            transition
                            placeholder:text-slate-400
                            focus:border-[#0D3B8E]
                            focus:ring-4
                            focus:ring-[#0D3B8E]/10
                            disabled:bg-slate-50
                        "
                    />

                    <p className="mt-1 text-right text-xs text-slate-400">
                        {form.shortDescription.length}/300
                    </p>

                </div>


                {/* =================================================
                    Description
                ================================================= */}

                <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        Description

                    </label>

                    <textarea
                        name="description"
                        value={
                            form.description
                        }
                        onChange={handleChange}
                        rows={6}
                        placeholder="Write detailed information about this industry..."
                        disabled={loading}
                        className="
                            w-full
                            resize-y
                            rounded-xl
                            border
                            border-slate-200
                            px-4
                            py-3
                            text-sm
                            leading-6
                            text-slate-800
                            outline-none
                            transition
                            placeholder:text-slate-400
                            focus:border-[#0D3B8E]
                            focus:ring-4
                            focus:ring-[#0D3B8E]/10
                            disabled:bg-slate-50
                        "
                    />

                </div>


                {/* =================================================
                    Image
                ================================================= */}

                <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        Industry Image

                    </label>


                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">


                        {/* Preview */}

                        <div
                            className="
                                relative
                                aspect-[4/3]
                                overflow-hidden
                                rounded-2xl
                                border
                                border-slate-200
                                bg-slate-100
                            "
                        >

                            {preview ? (

                                <>

                                    <img
                                        src={preview}
                                        alt="Industry preview"
                                        className="
                                            h-full
                                            w-full
                                            object-cover
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={removeImage}
                                        disabled={loading}
                                        className="
                                            absolute
                                            right-2
                                            top-2
                                            flex
                                            h-8
                                            w-8
                                            items-center
                                            justify-center
                                            rounded-full
                                            bg-black/60
                                            text-white
                                            transition
                                            hover:bg-black/80
                                        "
                                        title="Remove image"
                                    >

                                        <X size={16} />

                                    </button>

                                </>

                            ) : (

                                <div
                                    className="
                                        flex
                                        h-full
                                        flex-col
                                        items-center
                                        justify-center
                                        gap-2
                                        text-slate-400
                                    "
                                >

                                    <ImagePlus
                                        size={30}
                                    />

                                    <span className="text-xs">
                                        No image selected
                                    </span>

                                </div>

                            )}

                        </div>


                        {/* Upload */}

                        <div
                            className="
                                flex
                                flex-col
                                justify-center
                                rounded-2xl
                                border
                                border-dashed
                                border-slate-300
                                bg-slate-50/70
                                p-6
                            "
                        >

                            <p className="text-sm font-semibold text-slate-700">
                                Upload industry image
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                Recommended: 1200 × 800px
                                <br />
                                JPG, PNG or WEBP
                                <br />
                                Maximum size: 5MB
                            </p>


                            <button
                                type="button"
                                onClick={() =>
                                    fileInputRef.current?.click()
                                }
                                disabled={loading}
                                className="
                                    mt-4
                                    inline-flex
                                    w-fit
                                    items-center
                                    gap-2
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    px-4
                                    py-2.5
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                    transition
                                    hover:bg-slate-50
                                    disabled:cursor-not-allowed
                                    disabled:opacity-50
                                "
                            >

                                <ImagePlus size={17} />

                                {preview
                                    ? "Change Image"
                                    : "Choose Image"}

                            </button>


                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/jpg,image/png,image/webp"
                                onChange={
                                    handleImageChange
                                }
                                className="hidden"
                            />

                        </div>

                    </div>

                </div>


                {/* =================================================
                    Sort Order + Status
                ================================================= */}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* Sort */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Display Order
                        </label>

                        <input
                            type="number"
                            name="sortOrder"
                            min="0"
                            value={form.sortOrder}
                            onChange={handleChange}
                            disabled={loading}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-200
                                px-4
                                py-3
                                text-sm
                                outline-none
                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-[#0D3B8E]/10
                                disabled:bg-slate-50
                            "
                        />

                    </div>


                    {/* Status */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Status
                        </label>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            disabled={loading}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-slate-200
                                bg-white
                                px-4
                                py-3
                                text-sm
                                outline-none
                                focus:border-[#0D3B8E]
                                focus:ring-4
                                focus:ring-[#0D3B8E]/10
                                disabled:bg-slate-50
                            "
                        >

                            <option value="Active">
                                Active
                            </option>

                            <option value="Inactive">
                                Inactive
                            </option>

                        </select>

                    </div>

                </div>

            </div>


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
                    bg-slate-50/50
                    px-6
                    py-4
                    sm:flex-row
                    sm:items-center
                    sm:justify-end
                "
            >

                <button
                    type="button"
                    onClick={() =>
                        window.history.back()
                    }
                    disabled={loading}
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
                        hover:bg-[#092d6d]
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                    "
                >

                    {loading ? (

                        <>

                            <Loader2
                                size={17}
                                className="animate-spin"
                            />

                            Saving...

                        </>

                    ) : (

                        <>

                            <Save size={17} />

                            {defaultValues
                                ? "Update Industry"
                                : "Create Industry"}

                        </>

                    )}

                </button>

            </div>

        </form>

    );

}


// =====================================================
// Generate Slug
// =====================================================

function generateSlug(text) {

    return text
        .toString()
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

}