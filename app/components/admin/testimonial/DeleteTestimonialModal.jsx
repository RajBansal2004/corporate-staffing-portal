"use client";

export default function DeleteTestimonialModal({
    open,
    testimonial,
    onClose,
    onConfirm,
    loading = false,
}) {
    if (!open || !testimonial) return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="border-b px-6 py-4">
                    <h2 className="text-lg font-semibold">
                        Delete Testimonial
                    </h2>
                </div>

                <div className="px-6 py-5">
                    <p className="text-slate-600">
                        Are you sure you want to delete
                        <span className="font-semibold">
                            {" "}{testimonial.clientName}
                        </span>
                        ?
                    </p>
                </div>

                <div className="flex justify-end gap-3 border-t px-6 py-4">
                    <button
                        onClick={onClose}
                        className="rounded-lg border px-5 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-50"
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}