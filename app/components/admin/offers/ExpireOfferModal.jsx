"use client";

import {
    X,
    TriangleAlert,
    CalendarX2,
} from "lucide-react";

export default function ExpireOfferModal({

    open,

    onClose,

    onSubmit,

    loading,

    offer,

}) {

    if (!open) return null;

    return (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">

            <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-slate-800">

                            Expire Offer

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            This action will mark the offer as expired.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Body */}

                <div className="space-y-5 p-6">

                    <div className="flex items-center gap-4 rounded-2xl bg-orange-50 p-5">

                        <div className="rounded-full bg-orange-100 p-3">

                            <CalendarX2

                                size={28}

                                className="text-orange-600"

                            />

                        </div>

                        <div>

                            <h3 className="font-semibold text-slate-800">

                                {

                                    offer?.candidate?.user?.name ||

                                    offer?.candidate?.name ||

                                    "-"

                                }

                            </h3>

                            <p className="text-sm text-slate-500">

                                {

                                    offer?.offerNo ||

                                    ""

                                }

                            </p>

                        </div>

                    </div>

                    <div className="flex gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">

                        <TriangleAlert

                            size={20}

                            className="mt-0.5 text-orange-600"

                        />

                        <p className="text-sm text-orange-700">

                            After expiring this offer, the candidate will no longer be able to accept it. This action can be reversed later by updating the offer status if required.

                        </p>

                    </div>

                </div>

                {/* Footer */}

                <div className="flex justify-end gap-3 border-t px-6 py-5">

                    <button

                        onClick={onClose}

                        className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"

                    >

                        Cancel

                    </button>

                    <button

                        onClick={onSubmit}

                        disabled={loading}

                        className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"

                    >

                        <CalendarX2 size={18} />

                        {

                            loading

                                ? "Expiring..."

                                : "Expire Offer"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}