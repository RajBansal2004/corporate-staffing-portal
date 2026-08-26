"use client";

export default function GalleryForm({
    form,
    errors,
    loading,
    handleChange,
    onSubmit,
    onCancel,
}) {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            className="space-y-8"
        >
            {/* =====================================================
                BASIC INFORMATION
            ===================================================== */}

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

                <h2 className="mb-6 text-xl font-semibold text-gray-900">
                    Basic Information
                </h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                    {/* TITLE */}

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Title *
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Gallery Title"
                            className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                px-4
                                py-3
                                text-sm
                                outline-none
                                transition
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-500/10
                            "
                        />

                        {errors.title && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.title}
                            </p>
                        )}
                    </div>


                    {/* CATEGORY */}

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Category *
                        </label>

                        <select
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                bg-white
                                px-4
                                py-3
                                text-sm
                                outline-none
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-500/10
                            "
                        >
                            <option value="">
                                Select Category
                            </option>

                            <option value="Corporate Event">
                                Corporate Event
                            </option>

                            <option value="Training Program">
                                Training Program
                            </option>

                            <option value="Site Deployment">
                                Site Deployment
                            </option>

                            <option value="Award Function">
                                Award Function
                            </option>

                            <option value="Recruitment Drive">
                                Recruitment Drive
                            </option>

                            <option value="Security Services">
                                Security Services
                            </option>

                            <option value="Housekeeping">
                                Housekeeping
                            </option>

                            <option value="Facility Management">
                                Facility Management
                            </option>

                            <option value="Other">
                                Other
                            </option>
                        </select>

                        {errors.category && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.category}
                            </p>
                        )}
                    </div>


                    {/* MEDIA TYPE */}

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Media Type *
                        </label>

                        <select
                            name="mediaType"
                            value={form.mediaType}
                            onChange={handleChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                bg-white
                                px-4
                                py-3
                                text-sm
                                outline-none
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-500/10
                            "
                        >
                            <option value="Image">
                                Image
                            </option>

                            <option value="Video">
                                Video
                            </option>
                        </select>
                    </div>


                    {/* STATUS */}

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Status
                        </label>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="
                                w-full
                                rounded-xl
                                border
                                border-gray-300
                                bg-white
                                px-4
                                py-3
                                text-sm
                                outline-none
                                focus:border-blue-500
                                focus:ring-2
                                focus:ring-blue-500/10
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


            {/* =====================================================
                MEDIA UPLOAD
            ===================================================== */}

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

                <h2 className="mb-2 text-xl font-semibold text-gray-900">
                    Media
                </h2>

                <p className="mb-6 text-sm text-gray-500">
                    Upload the {form.mediaType.toLowerCase()} for this gallery item.
                </p>


                <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Select {form.mediaType} *
                    </label>


                    <input
                        key={form.mediaType}
                        type="file"

                        /*
                        IMPORTANT:
                        Image  => galleryImage
                        Video  => galleryVideo
                        */

                        name={
                            form.mediaType === "Video"
                                ? "galleryVideo"
                                : "galleryImage"
                        }

                        accept={
                            form.mediaType === "Image"
                                ? "image/jpeg,image/jpg,image/png,image/webp"
                                : "video/mp4,video/mov,video/quicktime,video/x-msvideo,video/webm"
                        }

                        onChange={handleChange}

                        className="
                            block
                            w-full
                            cursor-pointer
                            rounded-xl
                            border
                            border-gray-300
                            bg-white
                            px-4
                            py-3
                            text-sm
                            text-gray-700
                            outline-none
                            transition
                            hover:border-blue-400
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-500/10
                        "
                    />


                    {/* FILE INFO */}

                    {form.media && (
                        <div className="mt-3 rounded-xl bg-slate-50 px-4 py-3">

                            <p className="text-sm font-medium text-slate-700">
                                {form.media.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                                {(
                                    form.media.size /
                                    1024 /
                                    1024
                                ).toFixed(2)}{" "}
                                MB
                            </p>

                        </div>
                    )}


                    {/* ERROR */}

                    {errors.media && (
                        <p className="mt-2 text-sm text-red-500">
                            {errors.media}
                        </p>
                    )}

                </div>


                {/* =================================================
                    PREVIEW
                ================================================= */}

                {form.preview && (

                    <div className="mt-6">

                        <p className="mb-3 text-sm font-semibold text-slate-700">
                            Preview
                        </p>


                        {form.mediaType === "Image" ? (

                            <img
                                src={form.preview}
                                alt="Gallery preview"
                                className="
                                    h-64
                                    w-full
                                    max-w-2xl
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    object-cover
                                "
                            />

                        ) : (

                            <video
                                key={form.preview}
                                controls
                                preload="metadata"
                                className="
                                    h-64
                                    w-full
                                    max-w-2xl
                                    rounded-2xl
                                    border
                                    border-slate-200
                                    bg-black
                                    object-contain
                                "
                            >
                                <source
                                    src={form.preview}
                                    type={form.media?.type}
                                />

                                Your browser does not support video playback.
                            </video>

                        )}

                    </div>

                )}

            </div>


            {/* =====================================================
                DESCRIPTION
            ===================================================== */}

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

                <h2 className="mb-6 text-xl font-semibold text-gray-900">
                    Description
                </h2>

                <textarea
                    rows={5}
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Write description..."
                    className="
                        w-full
                        rounded-xl
                        border
                        border-gray-300
                        px-4
                        py-3
                        text-sm
                        outline-none
                        transition
                        focus:border-blue-500
                        focus:ring-2
                        focus:ring-blue-500/10
                    "
                />

            </div>


            {/* =====================================================
                SETTINGS
            ===================================================== */}

            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

                <label className="flex cursor-pointer items-center gap-3">

                    <input
                        type="checkbox"
                        name="isFeatured"
                        checked={form.isFeatured}
                        onChange={handleChange}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />

                    <span className="font-medium text-gray-700">
                        Featured Gallery
                    </span>

                </label>

            </div>


            {/* =====================================================
                SUBMIT ERROR
            ===================================================== */}

            {errors.submit && (

                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3">

                    <p className="text-sm text-red-600">
                        {errors.submit}
                    </p>

                </div>

            )}


            {/* =====================================================
                FOOTER
            ===================================================== */}

            <div className="sticky bottom-0 z-20 flex justify-end gap-4 border-t border-gray-200 bg-white py-5">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="
                        rounded-xl
                        border
                        border-gray-300
                        px-6
                        py-3
                        text-sm
                        font-medium
                        text-gray-700
                        transition
                        hover:bg-gray-50
                        disabled:opacity-50
                    "
                >
                    Cancel
                </button>


                <button
                    type="submit"
                    disabled={loading}
                    className="
                        rounded-xl
                        bg-blue-600
                        px-6
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        shadow-sm
                        transition
                        hover:bg-blue-700
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                    "
                >
                    {loading
                        ? "Uploading..."
                        : "Save Gallery"}
                </button>

            </div>

        </form>
    );
}