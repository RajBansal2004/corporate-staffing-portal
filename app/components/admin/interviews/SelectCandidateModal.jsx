"use client";

import { useEffect, useState } from "react";
import { X, UserCheck } from "lucide-react";

const initialState = {

    joiningDate: "",

    offeredCTC: "",

    remarks: "",

};

export default function SelectCandidateModal({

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

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value,

        }));

    }

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-5">

            <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-7 py-5">

                    <div>

                        <h2 className="text-xl font-bold text-green-700">

                            Select Candidate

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

                {/* Form */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-7"

                >

                    <div className="rounded-2xl bg-green-50 p-5">

                        <div className="flex items-center gap-3">

                            <UserCheck className="text-green-700"/>

                            <div>

                                <h3 className="font-semibold">

                                    Candidate Selected

                                </h3>

                                <p className="text-sm text-slate-600">

                                    Fill joining information.

                                </p>

                            </div>

                        </div>

                    </div>

                    {/* Joining Date */}

                    <div>

                        <label className="mb-2 block font-medium">

                            Expected Joining Date

                        </label>

                        <input

                            type="date"

                            name="joiningDate"

                            value={form.joiningDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border px-4 py-3"

                            required

                        />

                    </div>

                    {/* Offered Salary */}

                    <div>

                        <label className="mb-2 block font-medium">

                            Offered CTC

                        </label>

                        <input

                            type="number"

                            name="offeredCTC"

                            value={form.offeredCTC}

                            onChange={handleChange}

                            placeholder="500000"

                            className="w-full rounded-xl border px-4 py-3"

                            required

                        />

                    </div>

                    {/* Remarks */}

                    <div>

                        <label className="mb-2 block font-medium">

                            Remarks

                        </label>

                        <textarea

                            rows={4}

                            name="remarks"

                            value={form.remarks}

                            onChange={handleChange}

                            className="w-full rounded-xl border px-4 py-3"

                            placeholder="Selection remarks..."

                        />

                    </div>

                    {/* Footer */}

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

                            className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"

                        >

                            {

                                loading

                                ?

                                "Saving..."

                                :

                                "Confirm Selection"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}