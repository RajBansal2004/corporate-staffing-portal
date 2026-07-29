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

            {/* Basic Information */}

            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

                <h2 className="text-xl font-semibold mb-6">

                    Basic Information

                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div>

                        <label className="block mb-2 text-sm font-medium">

                            Title *

                        </label>

                        <input

                            type="text"

                            name="title"

                            value={form.title}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"

                            placeholder="Gallery Title"

                        />

                        {errors.title && (

                            <p className="text-red-500 text-sm mt-1">

                                {errors.title}

                            </p>

                        )}

                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-medium">

                            Category *

                        </label>

                        <select

                            name="category"

                            value={form.category}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-gray-300 px-4 py-3"

                        >

                            <option value="">

                                Select Category

                            </option>

                            <option>

                                Corporate Event

                            </option>

                            <option>

                                Training Program

                            </option>

                            <option>

                                Site Deployment

                            </option>

                            <option>

                                Award Function

                            </option>

                            <option>

                                Recruitment Drive

                            </option>

                            <option>

                                Security Services

                            </option>

                            <option>

                                Housekeeping

                            </option>

                            <option>

                                Facility Management

                            </option>

                            <option>

                                Other

                            </option>

                        </select>

                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-medium">

                            Media Type

                        </label>

                        <select

                            name="mediaType"

                            value={form.mediaType}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-gray-300 px-4 py-3"

                        >

                            <option>

                                Image

                            </option>

                            <option>

                                Video

                            </option>

                        </select>

                    </div>

                    <div>

                        <label className="block mb-2 text-sm font-medium">

                            Status

                        </label>

                        <select

                            name="status"

                            value={form.status}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-gray-300 px-4 py-3"

                        >

                            <option>

                                Active

                            </option>

                            <option>

                                Inactive

                            </option>

                        </select>

                    </div>

                </div>

            </div>

            {/* Media */}

            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

                <h2 className="text-xl font-semibold mb-6">

                    Media

                </h2>

                {/* Media Upload */}

                <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

                    <h2 className="text-xl font-semibold mb-6">

                        Upload Media

                    </h2>

                    <div>

                        <label className="block mb-2 text-sm font-medium">

                            Select {form.mediaType}

                        </label>

                        <input

                            type="file"

                            name="galleryImage"

                            accept={
                                form.mediaType === "Image"
                                    ? "image/*"
                                    : "video/*"
                            }

                            onChange={handleChange}

                            className="
                block
                w-full
                rounded-xl
                border
                border-gray-300
                px-4
                py-3
            "

                        />

                    </div>

                    {form.preview && (

                        <div className="mt-6">

                            {form.mediaType === "Image" ? (

                                <img

                                    src={form.preview}

                                    className="
                        h-56
                        rounded-xl
                        object-cover
                    "

                                    alt="Preview"

                                />

                            ) : (

                                <video

                                    controls

                                    className="
                        h-56
                        rounded-xl
                    "

                                >

                                    <source src={form.preview} />

                                </video>

                            )}

                        </div>

                    )}

                </div>
                {errors.media && (

                    <p className="mt-2 text-sm text-red-500">

                        {errors.media}

                    </p>

                )}

            </div>

            {/* Description */}

            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

                <h2 className="text-xl font-semibold mb-6">

                    Description

                </h2>

                <textarea

                    rows={5}

                    name="description"

                    value={form.description}

                    onChange={handleChange}

                    placeholder="Write description..."

                    className="w-full rounded-xl border border-gray-300 px-4 py-3"

                />

            </div>

            {/* Settings */}

            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8">

                <label className="flex items-center gap-3">

                    <input

                        type="checkbox"

                        name="isFeatured"

                        checked={form.isFeatured}

                        onChange={handleChange}

                    />

                    <span className="font-medium">

                        Featured Gallery

                    </span>

                </label>

            </div>

            {/* Footer */}

            <div className="sticky bottom-0 bg-white border-t border-gray-200 py-5 flex justify-end gap-4">

                <button

                    type="button"

                    onClick={onCancel}

                    className="px-6 py-3 rounded-xl border border-gray-300"

                >

                    Cancel

                </button>

                <button

                    type="submit"

                    disabled={loading}

                    className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"

                >

                    {loading ? "Saving..." : "Save Gallery"}

                </button>

            </div>

        </form>

    );

}