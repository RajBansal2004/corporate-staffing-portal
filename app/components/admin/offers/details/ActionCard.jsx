"use client";

import {
    Send,
    UploadCloud,
    Pencil,
    Trash2,
    CheckCircle,
    XCircle,
    Clock3,
    Briefcase,
    UserCheck,
} from "lucide-react";

export default function ActionCard({
    offer,
    onUpload,
    onSend,
    onAccept,
    onReject,
    onExpire,
    onEdit,
    onDelete,
    onCreateJoining,
}) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            {/* Header */}
            <div className="border-b border-slate-100 px-6 py-5">
                <h2 className="text-lg font-bold text-slate-800">
                    Quick Actions
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Manage this offer.
                </p>
            </div>

            {/* Body */}
            <div className="space-y-3 p-6">

                {/* Upload Letter */}
                {!offer.offerLetter?.url && (
                    <button
                        onClick={() => onUpload(offer)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                        <UploadCloud size={18} />
                        Upload Offer Letter
                    </button>
                )}

                {/* Draft */}
                {offer.status === "Draft" && (
                    <button
                        onClick={() => onSend(offer)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
                    >
                        <Send size={18} />
                        Send Offer
                    </button>
                )}

                {/* Sent */}
                {offer.status === "Sent" && (
                    <>
                        <button
                            onClick={() => onAccept(offer)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                        >
                            <CheckCircle size={18} />
                            Mark Accepted
                        </button>

                        <button
                            onClick={() => onReject(offer)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                        >
                            <XCircle size={18} />
                            Reject Offer
                        </button>

                        <button
                            onClick={() => onExpire(offer)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white transition hover:bg-amber-600"
                        >
                            <Clock3 size={18} />
                            Mark Expired
                        </button>
                    </>
                )}

                {/* Accepted */}
                {offer.status === "Accepted" && (
                    <>
                        <button
                            onClick={() => onCreateJoining(offer)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
                        >
                            <Briefcase size={18} />
                            Create Joining
                        </button>

                        <button
                            onClick={() => onReject(offer)}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                        >
                            <XCircle size={18} />
                            Reject Offer
                        </button>
                    </>
                )}

                {/* Joining Scheduled */}
                {offer.status === "Joining Scheduled" && (
                    <button
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700"
                    >
                        <Briefcase size={18} />
                        View Joining
                    </button>
                )}

                {/* Joined */}
                {offer.status === "Joined" && (
                    <button
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700"
                    >
                        <UserCheck size={18} />
                        View Employee
                    </button>
                )}

                {/* Common Buttons */}

                <button
                    onClick={() => onEdit(offer)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                    <Pencil size={18} />
                    Edit Offer
                </button>

                <button
                    onClick={() => onDelete(offer)}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-300 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-50"
                >
                    <Trash2 size={18} />
                    Delete Offer
                </button>
            </div>
        </div>
    );
}