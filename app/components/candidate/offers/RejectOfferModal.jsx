"use client";

import { useEffect, useState } from "react";

import {

    Loader2,
    XCircle,
    X

} from "lucide-react";

import {

    rejectOffer

} from "../../../services/offer.service";

export default function RejectOfferModal({

    open,

    offer,

    onClose,

    onSuccess

}) {

    const [reason, setReason] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    useEffect(() => {

        if (open) {

            setReason("");

            setError("");

        }

    }, [open]);

    if (!open) {

        return null;

    }

    async function handleReject() {

        if (!reason.trim()) {

            setError("Please provide a rejection reason.");

            return;

        }

        if (reason.trim().length < 10) {

            setError("Reason should contain at least 10 characters.");

            return;

        }

        try {

            setLoading(true);

            setError("");

            await rejectOffer(

                offer._id,

                {

                    reason

                }

            );

            onSuccess?.();

        }

        catch (err) {

            setError(

                err?.response?.data?.message ||

                "Unable to reject offer."

            );

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div

            className="
                fixed
                inset-0
                z-50
                flex
                items-center
                justify-center
                bg-black/50
                p-4
            "

        >

            <div

                className="
                    w-full
                    max-w-lg
                    rounded-3xl
                    bg-white
                    shadow-2xl
                "

            >

                {/* Header */}

                <div

                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        border-slate-100
                        p-6
                    "

                >

                    <div>

                        <h2 className="text-2xl font-bold">

                            Reject Offer

                        </h2>

                        <p className="mt-2 text-sm text-slate-500">

                            Please let HR know why you're declining this offer.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        disabled={loading}

                        className="
                            rounded-full
                            p-2
                            transition
                            hover:bg-slate-100
                        "

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Body */}

                <div className="p-6">

                    <label

                        className="
                            mb-2
                            block
                            font-semibold
                        "

                    >

                        Rejection Reason

                    </label>

                    <textarea

                        rows={6}

                        value={reason}

                        onChange={(e) =>

                            setReason(

                                e.target.value

                            )

                        }

                        placeholder="Write your reason here..."

                        className="
                            w-full
                            rounded-2xl
                            border
                            p-4
                            outline-none
                            transition
                            focus:border-red-500
                        "

                    />

                    {

                        error &&

                        <div

                            className="
                                mt-3
                                rounded-xl
                                border
                                border-red-200
                                bg-red-50
                                p-3
                                text-sm
                                text-red-600
                            "

                        >

                            {error}

                        </div>

                    }

                </div>

                {/* Footer */}

                <div

                    className="
                        flex
                        justify-end
                        gap-3
                        border-t
                        border-slate-100
                        p-6
                    "

                >

                    <button

                        onClick={onClose}

                        disabled={loading}

                        className="
                            rounded-xl
                            border
                            border-slate-200
                            px-5
                            py-3
                            font-semibold
                            hover:bg-slate-50
                        "

                    >

                        Cancel

                    </button>

                    <button

                        onClick={handleReject}

                        disabled={loading}

                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-red-600
                            px-6
                            py-3
                            font-semibold
                            text-white
                            transition
                            hover:bg-red-700
                        "

                    >

                        {

                            loading ?

                            <Loader2

                                size={18}

                                className="animate-spin"

                            />

                            :

                            <XCircle size={18} />

                        }

                        Reject Offer

                    </button>

                </div>

            </div>

        </div>

    );

}