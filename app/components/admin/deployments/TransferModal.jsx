"use client";

import { useEffect, useState } from "react";
import { X, ArrowRightLeft } from "lucide-react";

export default function TransferModal({

    open,

    onClose,

    onSubmit,

    loading,

    deployment,

}) {

    const [form, setForm] = useState({

        site: "",

        transferDate: "",

        reason: "",

    });

    useEffect(() => {

        if (open) {

            setForm({

                site: "",

                transferDate: new Date()

                    .toISOString()

                    .slice(0, 10),

                reason: "",

            });

        }

    }, [open]);

    if (!open) return null;

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({

            ...prev,

            [name]: value,

        }));

    };

    const submit = (e) => {

        e.preventDefault();

        onSubmit(form);

    };

    return (

        <>

            {/* Overlay */}

            <div
                className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="
            relative
            w-full
            max-w-2xl
            max-h-[90vh]
            overflow-y-auto
            rounded-3xl
            bg-white
            shadow-2xl
        "
                >

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-6">

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">

                                Transfer Employee

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Transfer employee to another client site.

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100"

                        >

                            <X size={20} />

                        </button>

                    </div>

                    {/* Body */}

                    <form

                        onSubmit={submit}

                        className="space-y-6 p-7"

                    >

                        {/* Current */}

                        <div className="rounded-xl border bg-slate-50 p-5">

                            <h4 className="font-semibold">

                                Current Deployment

                            </h4>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Employee

                                    </p>

                                    <p className="font-medium">

                                        {deployment?.employee?.firstName}

                                        {" "}

                                        {deployment?.employee?.lastName}

                                    </p>

                                </div>

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Current Site

                                    </p>

                                    <p className="font-medium">

                                        {deployment?.site?.siteName}

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* New Site */}

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                New Site *

                            </label>

                            <select

                                required

                                name="site"

                                value={form.site}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            >

                                <option value="">

                                    Select Site

                                </option>

                                {/* Load Sites Here */}

                            </select>

                        </div>

                        {/* Date */}

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Transfer Date *

                            </label>

                            <input

                                required

                                type="date"

                                name="transferDate"

                                value={form.transferDate}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            />

                        </div>

                        {/* Reason */}

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Transfer Reason

                            </label>

                            <textarea

                                rows={4}

                                name="reason"

                                value={form.reason}

                                onChange={handleChange}

                                placeholder="Reason for transfer..."

                                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            />

                        </div>

                        {/* Footer */}

                        <div className="flex justify-end gap-3 border-t pt-6">

                            <button

                                type="button"

                                onClick={onClose}

                                className="rounded-xl border border-slate-300 px-6 py-3"

                            >

                                Cancel

                            </button>

                            <button

                                type="submit"

                                disabled={loading}

                                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-3 font-semibold text-white hover:bg-amber-600"

                            >

                                <ArrowRightLeft size={18} />

                                {

                                    loading

                                        ? "Transferring..."

                                        : "Transfer Employee"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </>

    );

}