"use client";

import Image from "next/image";
import {
    CheckCircle2,
    XCircle,
    Star,
    MoreVertical,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

export default function TestimonialRow({ testimonial, onView, onDelete, }) {

    const {
        clientName,
        company,
        designation,
        testimonial: message,
        rating,
        featured,
        status,
        image,
        createdAt,
    } = testimonial;

    return (
        <tr className="border-t border-slate-200 transition hover:bg-slate-50">

            {/* Client */}

            <td className="sticky left-0 z-10 bg-white px-5 py-4">

                <div className="flex items-center gap-3">

                    <div className="relative h-11 w-11 overflow-hidden rounded-full border border-slate-200 bg-slate-100">

                        {image ? (
                            <Image
                                src={image}
                                alt={clientName}
                                fill
                                className="object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-slate-600">
                                {clientName?.charAt(0)}
                            </div>
                        )}

                    </div>

                    <div>

                        <p className="font-medium text-slate-800">
                            {clientName}
                        </p>

                    </div>

                </div>

            </td>

            {/* Company */}

            <td className="px-5 py-4 text-sm text-slate-700">
                {company}
            </td>

            {/* Designation */}

            <td className="px-5 py-4 text-sm text-slate-700">
                {designation}
            </td>

            {/* Rating */}

            <td className="px-5 py-4">

                <div className="flex justify-center gap-1">

                    {[1, 2, 3, 4, 5].map((star) => (

                        <Star
                            key={star}
                            size={16}
                            className={
                                star <= rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-slate-300"
                            }
                        />

                    ))}

                </div>

            </td>

            {/* Testimonial */}

            <td className="max-w-md px-5 py-4">

                <p className="line-clamp-2 text-sm text-slate-600">
                    {message}
                </p>

            </td>

            {/* Status */}

            <td className="px-5 py-4 text-center">

                {status === "Active" ? (

                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">

                        <CheckCircle2 size={14} />

                        Active

                    </span>

                ) : (

                    <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">

                        <XCircle size={14} />

                        Inactive

                    </span>

                )}

            </td>

            {/* Featured */}

            <td className="px-5 py-4 text-center">

                {featured ? (

                    <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">

                        <Star size={14} className="fill-current" />

                        Featured

                    </span>

                ) : (

                    <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">

                        Normal

                    </span>

                )}

            </td>

            {/* Created */}

            <td className="px-5 py-4 text-sm text-slate-600">

                {new Date(createdAt).toLocaleDateString()}

            </td>

            {/* Actions */}

            <td className="px-5 py-4">

                <div className="flex justify-center gap-2">

                    <button
                        onClick={() => onView(testimonial)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-100 hover:text-blue-600"
                        title="View"
                    >
                        <Eye size={18} />
                    </button>

                    <button
                        onClick={() => onDelete(testimonial)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-100 hover:text-red-600"
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </td>

        </tr>
    );
}