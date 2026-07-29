"use client";

import { useEffect, useState } from "react";
import {
    X,
    UserMinus,
    AlertTriangle,
} from "lucide-react";

export default function RelieveModal({

    open,

    onClose,

    onSubmit,

    loading,

    deployment,

}) {

    const [form, setForm] = useState({

        relievingDate: "",

        reason: "",

    });

    useEffect(() => {

        if (open) {

            setForm({

                relievingDate: new Date()

                    .toISOString()

                    .slice(0, 10),

                reason: "",

            });

        }

    }, [open]);

    if (!open) return null;

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({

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

                                Relieve Employee

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Remove employee from current deployment.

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

                        {/* Warning */}

                        <div className="rounded-xl border border-red-200 bg-red-50 p-5">

                            <div className="flex items-start gap-3">

                                <AlertTriangle

                                    size={24}

                                    className="mt-1 text-red-600"

                                />

                                <div>

                                    <h4 className="font-semibold text-red-700">

                                        Confirm Employee Relieving

                                    </h4>

                                    <p className="mt-1 text-sm text-red-600">

                                        This action will change the deployment
                                        status to <strong>Relieved</strong>.
                                        Employee will no longer be active at
                                        this client site.

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Employee */}

                        <div className="rounded-xl border bg-slate-50 p-5">

                            <h4 className="font-semibold">

                                Employee Details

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

                        {/* Relieving Date */}

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Relieving Date *

                            </label>

                            <input

                                required

                                type="date"

                                name="relievingDate"

                                value={form.relievingDate}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500"

                            />

                        </div>

                        {/* Reason */}

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Relieving Reason *

                            </label>

                            <textarea

                                required

                                rows={5}

                                name="reason"

                                value={form.reason}

                                onChange={handleChange}

                                placeholder="Employee resigned, contract completed, transferred, etc."

                                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-red-500"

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

                                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-7 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"

                            >

                                <UserMinus size={18} />

                                {

                                    loading

                                        ? "Processing..."

                                        : "Relieve Employee"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </>

    );

}