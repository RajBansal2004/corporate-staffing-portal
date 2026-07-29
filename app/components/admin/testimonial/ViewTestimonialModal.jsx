"use client";

import Image from "next/image";
import {
    X,
    Star,
    CheckCircle2,
    XCircle,
    Calendar,
    Building2,
    UserRound,
    Briefcase,
} from "lucide-react";

export default function ViewTestimonialModal({
    open,
    testimonial,
    onClose,
}) {
    if (!open || !testimonial) return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
        >
            <div
                className="flex w-full max-w-3xl max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}

                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 shrink-0">
                    <h2 className="text-xl font-semibold text-slate-800">
                        View Testimonial
                    </h2>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Scrollable Body */}

                <div className="flex-1 overflow-y-auto p-6 space-y-6">

                    {/* Profile */}

                    <div className="flex flex-col items-center gap-4 md:flex-row">

                        <div className="relative h-24 w-24 overflow-hidden rounded-full border border-slate-200">

                            {testimonial.image ? (
                                <Image
                                    src={testimonial.image}
                                    alt={testimonial.clientName}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-slate-100 text-3xl font-bold text-slate-600">
                                    {testimonial.clientName?.charAt(0)}
                                </div>
                            )}

                        </div>

                        <div>

                            <h3 className="text-2xl font-bold text-slate-800">
                                {testimonial.clientName}
                            </h3>

                            <p className="mt-1 text-slate-500">
                                {testimonial.designation}
                            </p>

                        </div>

                    </div>

                    {/* Info */}

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <InfoCard
                            icon={<Building2 size={18} />}
                            title="Company"
                            value={testimonial.company}
                        />

                        <InfoCard
                            icon={<Briefcase size={18} />}
                            title="Designation"
                            value={testimonial.designation}
                        />

                        <InfoCard
                            icon={<UserRound size={18} />}
                            title="Status"
                            value={
                                testimonial.status === "Active" ? (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-green-700">
                                        <CheckCircle2 size={14} />
                                        Active
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-red-700">
                                        <XCircle size={14} />
                                        Inactive
                                    </span>
                                )
                            }
                        />

                        <InfoCard
                            icon={<Calendar size={18} />}
                            title="Created"
                            value={new Date(
                                testimonial.createdAt
                            ).toLocaleDateString()}
                        />

                    </div>

                    {/* Rating */}

                    <div>

                        <h4 className="mb-3 font-semibold text-slate-700">
                            Rating
                        </h4>

                        <div className="flex gap-2">

                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    size={24}
                                    className={
                                        star <= testimonial.rating
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-slate-300"
                                    }
                                />
                            ))}

                        </div>

                    </div>

                    {/* Featured */}

                    <div>

                        <h4 className="mb-2 font-semibold text-slate-700">
                            Featured
                        </h4>

                        {testimonial.featured ? (
                            <span className="inline-flex rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700">
                                ⭐ Featured
                            </span>
                        ) : (
                            <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
                                Normal
                            </span>
                        )}

                    </div>

                    {/* Testimonial */}

                    <div>

                        <h4 className="mb-3 font-semibold text-slate-700">
                            Testimonial
                        </h4>

                        <div className="rounded-xl bg-slate-50 p-5 leading-7 text-slate-700">
                            "{testimonial.testimonial}"
                        </div>

                    </div>

                </div>

                {/* Footer */}

                <div className="flex justify-end border-t border-slate-200 bg-white px-6 py-4 shrink-0">

                    <button
                        onClick={onClose}
                        className="rounded-lg bg-[#0D3B8E] px-6 py-2.5 text-white transition hover:bg-[#082F74]"
                    >
                        Close
                    </button>

                </div>

            </div>
        </div>
    );
}

function InfoCard({
    icon,
    title,
    value,
}) {
    return (
        <div className="rounded-xl border border-slate-200 p-4">

            <div className="mb-2 flex items-center gap-2 text-slate-500">
                {icon}
                <span className="text-sm">{title}</span>
            </div>

            <div className="font-medium text-slate-800">
                {value}
            </div>

        </div>
    );
}