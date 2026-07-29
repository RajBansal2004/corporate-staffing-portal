"use client";

import { useState, useEffect } from "react";

import { X, CircleX } from "lucide-react";

const initialState = {
    remarks: "",
};

export default function RejectModal({

    open,
    interview,
    loading,
    onClose,
    onSubmit,

}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {

        if (open) {

            setForm(initialState);

        }

    }, [open]);

    if (!open) return null;

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-5">

            <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-red-600">

                            Reject Candidate

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Candidate :

                            <span className="font-semibold">

                                {" "}

                                {

                                    interview?.candidate?.user?.name ||

                                    interview?.candidate?.name

                                }

                            </span>

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20}/>

                    </button>

                </div>

                {/* Body */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-6"

                >

                    <div className="rounded-xl bg-red-50 p-5">

                        <div className="flex gap-3">

                            <CircleX

                                className="text-red-600"

                                size={24}

                            />

                            <div>

                                <h3 className="font-semibold">

                                    Reject this Candidate?

                                </h3>

                                <p className="mt-1 text-sm text-slate-600">

                                    This candidate will be marked as rejected.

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

                            value={form.remarks}

                            onChange={(e)=>

                                setForm({

                                    remarks:e.target.value

                                })

                            }

                            placeholder="Write rejection reason..."

                            className="w-full rounded-xl border px-4 py-3"

                        />

                    </div>

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border px-5 py-3"

                        >

                            Cancel

                        </button>

                        <button

                            disabled={loading}

                            className="rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"

                        >

                            {

                                loading

                                ?

                                "Rejecting..."

                                :

                                "Reject Candidate"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}