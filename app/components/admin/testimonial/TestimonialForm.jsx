"use client";

import { useState } from "react";
import { Star, UploadCloud } from "lucide-react";

export default function TestimonialForm({
    initialValues = {},
    onSubmit,
    onCancel,
    loading = false,
}) {

    const [form, setForm] = useState({
    clientName: initialValues.clientName || "",
    company: initialValues.company || "",
    designation: initialValues.designation || "",
    testimonial: initialValues.testimonial || "",
    rating: initialValues.rating || 5,
    status: initialValues.status || "Active",
    featured: initialValues.featured || false,

    testimonialImage: null,
});

    const [preview, setPreview] = useState(initialValues.image || "");

    function handleChange(key, value) {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    }

    function handleImage(e) {
        const file = e.target.files?.[0];

        if (!file) return;

        handleChange("testimonialImage", file);

        setPreview(URL.createObjectURL(file));
    }

    function submit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <form
            onSubmit={submit}
            className="space-y-6"
        >

            {/* Basic Info */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Client Name *
                    </label>

                    <input
                        type="text"
                        value={form.clientName}
                        onChange={(e) =>
                            handleChange("clientName", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 px-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Company
                    </label>

                    <input
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                            handleChange("company", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 px-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Designation
                    </label>

                    <input
                        type="text"
                        value={form.designation}
                        onChange={(e) =>
                            handleChange("designation", e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 px-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Rating
                    </label>

                    <div className="flex items-center gap-2">

                        {[1,2,3,4,5].map((star)=>(
                            <button
                                key={star}
                                type="button"
                                onClick={()=>handleChange("rating",star)}
                            >
                                <Star
                                    size={24}
                                    className={
                                        star<=form.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-slate-300"
                                    }
                                />
                            </button>
                        ))}

                    </div>

                </div>

            </div>

            {/* Testimonial */}

            <div>

                <label className="mb-2 block text-sm font-medium">
                    Testimonial *
                </label>

                <textarea
                    rows={5}
                    value={form.testimonial}
                    onChange={(e)=>
                        handleChange("testimonial",e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 p-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />

            </div>

            {/* Upload */}

            <div>

                <label className="mb-2 block text-sm font-medium">
                    Client Photo
                </label>

                <label className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-slate-300 p-6 transition hover:border-blue-400">

                    <div className="text-center">

                        <UploadCloud
                            className="mx-auto mb-2 text-slate-400"
                            size={34}
                        />

                        <p className="text-sm text-slate-500">
                            Click to upload image
                        </p>

                    </div>

                    <input
                        hidden
                        type="file"
                        name="testimonialImage"
                        accept="image/*"
                        onChange={handleImage}
                    />

                </label>

                {preview && (

                    <img
                        src={preview}
                        alt=""
                        className="mt-4 h-28 w-28 rounded-xl object-cover border"
                    />

                )}

            </div>

            {/* Settings */}

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Status
                    </label>

                    <select
                        value={form.status}
                        onChange={(e)=>
                            handleChange("status",e.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>

                </div>

                <div className="flex items-center gap-3 pt-8">

                    <input
                        id="featured"
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e)=>
                            handleChange("featured",e.target.checked)
                        }
                    />

                    <label
                        htmlFor="featured"
                        className="text-sm font-medium"
                    >
                        Featured Testimonial
                    </label>

                </div>

            </div>

            {/* Footer */}

            <div className="flex justify-end gap-3 border-t pt-5">

                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium hover:bg-slate-50"
                >
                    Cancel
                </button>

                <button
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                >
                    {loading
                        ? "Saving..."
                        : "Save Testimonial"}
                </button>

            </div>

        </form>
    );
}