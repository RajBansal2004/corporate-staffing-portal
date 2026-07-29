"use client";

import { useEffect, useState } from "react";

import {

    X,

    AlertTriangle,

} from "lucide-react";

export default function RejectOfferModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    offer,

}) {

    const [remarks, setRemarks] = useState("");

    useEffect(() => {

        if (open) {

            setRemarks(

                offer?.remarks || ""

            );

        }

    }, [

        open,

        offer,

    ]);

    if (!open) return null;

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit({

            remarks,

        });

    }

    return (

        <div className="fixed inset-0 z-[999] overflow-y-auto bg-black/50 backdrop-blur-sm">

            <div className="flex min-h-screen items-start justify-center px-4 py-10">

                <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-5">

                        <div>

                            <h2 className="text-xl font-bold text-slate-800">

                                Reject Offer

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Provide a reason for rejecting this offer.

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="rounded-xl p-2 hover:bg-slate-100"

                        >

                            <X size={22} />

                        </button>

                    </div>

                    {/* Body */}

                    <form

                        onSubmit={handleSubmit}

                        className="space-y-6 p-7"

                    >

                        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">

                            <div className="flex items-start gap-3">

                                <AlertTriangle

                                    size={22}

                                    className="mt-1 text-red-600"

                                />

                                <div>

                                    <h4 className="font-semibold text-red-700">

                                        Reject Confirmation

                                    </h4>

                                    <p className="mt-1 text-sm text-red-600">

                                        This action will mark the offer as rejected.

                                        Please enter a proper reason.

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div>

                            <label className="mb-2 block font-medium">

                                Rejection Reason

                            </label>

                            <textarea

                                rows={5}

                                required

                                value={remarks}

                                onChange={(e) =>

                                    setRemarks(

                                        e.target.value

                                    )

                                }

                                placeholder="Write rejection reason..."

                                className="
                                w-full
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-3
                                outline-none
                                focus:border-[#0D3B8E]
                                "

                            />

                        </div>

                        {/* Footer */}

                        <div className="flex justify-end gap-3 border-t pt-5">

                            <button

                                type="button"

                                onClick={onClose}

                                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100"

                            >

                                Cancel

                            </button>

                            <button

                                type="submit"

                                disabled={loading}

                                className="
                                rounded-xl
                                bg-red-600
                                px-6
                                py-3
                                font-semibold
                                text-white
                                hover:bg-red-700
                                disabled:opacity-50
                                "

                            >

                                {

                                    loading

                                        ? "Rejecting..."

                                        : "Reject Offer"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}