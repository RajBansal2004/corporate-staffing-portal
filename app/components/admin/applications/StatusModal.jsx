"use client";

import { useEffect, useState } from "react";

import { X } from "lucide-react";

const statuses = [

    "Applied",

    "Under Review",

    "Shortlisted",

    "Interview Scheduled",

    "Interview Completed",

    "Selected",

    "Offered",

    "Joined",

    "Rejected",

];

export default function StatusModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    application,

}) {

    const [status, setStatus] = useState("Applied");

    const [remarks, setRemarks] = useState("");

    useEffect(() => {

        if (!application) return;

        setStatus(

            application.status ||

            "Applied"

        );

        setRemarks(

            application.hrRemarks ||

            ""

        );

    }, [application]);

    if (!open) return null;

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit({

            status,

            remarks,

        });

    };

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-4">

                    <div>

                        <h2 className="text-xl font-bold text-slate-800">

                            Change Status

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Update application status and HR remarks.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Form */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-6"

                >

                    {/* Status */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold">

                            Status

                        </label>

                        <select

                            value={status}

                            onChange={(e) =>

                                setStatus(

                                    e.target.value

                                )

                            }

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            {

                                statuses.map(item => (

                                    <option

                                        key={item}

                                        value={item}

                                    >

                                        {item}

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    {/* Remarks */}

                    <div>

                        <label className="mb-2 block text-sm font-semibold">

                            HR Remarks

                        </label>

                        <textarea

                            rows={5}

                            value={remarks}

                            onChange={(e) =>

                                setRemarks(

                                    e.target.value

                                )

                            }

                            placeholder="Enter remarks..."

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Footer */}

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border border-slate-300 px-5 py-3 font-medium hover:bg-slate-100"

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            disabled={loading}

                            className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#082F74] disabled:opacity-50"

                        >

                            {

                                loading

                                    ?

                                    "Updating..."

                                    :

                                    "Update Status"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}