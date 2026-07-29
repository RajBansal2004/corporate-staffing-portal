"use client";

import { useState } from "react";

import {

    CheckCircle2,
    XCircle,
    Download,
    Loader2,
    AlertCircle,
    ShieldCheck,

} from "lucide-react";

import {

    acceptOffer,
    rejectOffer

} from "../../../services/offer.service";

import RejectOfferModal from "./RejectOfferModal";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function OfferActions({

    offer,

    onSuccess

}) {

    const [loading, setLoading] = useState(false);

    const [rejectOpen, setRejectOpen] = useState(false);

    async function handleAccept() {

        const result = await Swal.fire({
            title: "Accept Offer?",
            text: "Are you sure you want to accept this offer?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#16a34a",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, Accept",
        });

        if (!result.isConfirmed) return;

        try {

            setLoading(true);

            await acceptOffer(offer._id);

            toast.success("Offer accepted successfully.");

            onSuccess?.();

        }

        catch (err) {

            toast.error(
                err?.response?.data?.message ||
                "Unable to accept offer."
            );

        }

        finally {

            setLoading(false);

        }

    }

    function handleDownload() {

        if (!offer.offerLetter) {

            toast.error("Offer letter not uploaded yet.");

            return;

        }

        window.open(

            offer.offerLetter,

            "_blank"

        );

    }

    const disabled =

        loading ||

        offer.status === "Accepted" ||

        offer.status === "Rejected" ||

        offer.status === "Expired";

    return (

        <>
            <div
                className="
            rounded-3xl
            bg-white
            p-7
            shadow-sm
            ring-1
            ring-slate-200
        "
            >

                <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

                        <ShieldCheck size={22} />

                    </div>

                    <div>

                        <h3 className="text-xl font-bold text-slate-900">

                            Offer Actions

                        </h3>

                        <p className="text-sm text-slate-500">

                            Review before taking action.

                        </p>

                    </div>

                </div>

                <div className="mt-6">

                    {offer.status === "Accepted" && (
                        <StatusAlert
                            color="green"
                            icon={<CheckCircle2 size={18} />}
                            title="Offer Accepted"
                            text="You have accepted this offer."
                        />
                    )}

                    {offer.status === "Rejected" && (
                        <StatusAlert
                            color="red"
                            icon={<XCircle size={18} />}
                            title="Offer Rejected"
                            text="You rejected this offer."
                        />
                    )}

                    {offer.status === "Expired" && (
                        <StatusAlert
                            color="yellow"
                            icon={<AlertCircle size={18} />}
                            title="Offer Expired"
                            text="This offer is no longer valid."
                        />
                    )}

                </div>

                {

                    !disabled &&

                    <div className="mt-6 space-y-3">

                        <button

                            onClick={handleAccept}

                            disabled={loading}

                            className="
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-2xl
                        bg-emerald-600
                        py-3.5
                        font-semibold
                        text-white
                        transition-all
                        hover:bg-emerald-700
                    "

                        >

                            {

                                loading ?

                                    <Loader2
                                        size={18}
                                        className="animate-spin"
                                    />

                                    :

                                    <CheckCircle2 size={18} />

                            }

                            Accept Offer

                        </button>

                        <button

                            onClick={() => setRejectOpen(true)}

                            className="
                        flex
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-2xl
                        border
                        border-red-300
                        py-3.5
                        font-semibold
                        text-red-600
                        transition
                        hover:bg-red-50
                    "

                        >

                            <XCircle size={18} />

                            Reject Offer

                        </button>

                    </div>

                }

                <button

                    onClick={handleDownload}

                    className="
                mt-6
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-2xl
                bg-slate-900
                py-3.5
                font-semibold
                text-white
                transition
                hover:bg-slate-800
            "

                >

                    <Download size={18} />

                    Download Offer Letter

                </button>

            </div>

            <RejectOfferModal

                open={rejectOpen}

                offer={offer}

                onClose={() => setRejectOpen(false)}

                onSuccess={() => {

                    setRejectOpen(false);

                    onSuccess?.();

                }}

            />

        </>
    );

}

function StatusAlert({

    color,

    icon,

    title,

    text,

}) {

    const colors = {

        green: "bg-green-50 border-green-200 text-green-700",

        red: "bg-red-50 border-red-200 text-red-700",

        yellow: "bg-yellow-50 border-yellow-200 text-yellow-700",

    };

    return (

        <div className={`rounded-2xl border p-4 ${colors[color]}`}>

            <div className="flex items-start gap-3">

                {icon}

                <div>

                    <h4 className="font-semibold">

                        {title}

                    </h4>

                    <p className="mt-1 text-sm opacity-80">

                        {text}

                    </p>

                </div>

            </div>

        </div>

    );

}