"use client";

import {
    X,
    Send,
    User,
    Building2,
} from "lucide-react";

export default function SendOfferModal({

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

                        <h2 className="text-xl font-bold">

                            Send Offer Letter

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Confirm before sending.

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

                    <div className="rounded-2xl bg-slate-50 p-5">

                        <div className="flex items-center gap-3">

                            <User

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                            <div>

                                <p className="text-sm text-slate-500">

                                    Candidate

                                </p>

                                <h4 className="font-semibold">

                                    {

                                        offer?.candidate?.user?.name ||

                                        offer?.candidate?.name ||

                                        "-"

                                    }

                                </h4>

                            </div>

                        </div>

                        <div className="mt-5 flex items-center gap-3">

                            <Building2

                                size={18}

                                className="text-[#0D3B8E]"

                            />

                            <div>

                                <p className="text-sm text-slate-500">

                                    Client

                                </p>

                                <h4 className="font-semibold">

                                    {

                                        offer?.client?.companyName ||

                                        "-"

                                    }

                                </h4>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">

                        Once the offer is sent, the candidate can review and accept or reject it. Make sure the offer letter has already been uploaded.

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

                        className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#1149ab] disabled:opacity-50"

                    >

                        <Send size={18} />

                        {

                            loading

                                ?

                                "Sending..."

                                :

                                "Send Offer"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}