"use client";

import { X } from "lucide-react";

import DeploymentForm from "./DeploymentForm";

export default function DeploymentModal({

    open,

    onClose,

    onSubmit,

    loading,

    defaultValues,

    title = "Deploy Employee",

}) {

    if (!open) return null;

    return (

        <>

            {/* Overlay */}

            <div

                className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"

                onClick={onClose}

            />



            {/* Modal */}

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

                <div

                    onClick={(e) => e.stopPropagation()}

                    className="relative flex max-h-[95vh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"

                >

                    {/* Header */}

                    <div className="flex items-center justify-between border-b border-slate-200 px-8 py-6">

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">

                                {title}

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Manage employee deployment details, attendance,

                                salary and contract information.

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-slate-100"

                        >

                            <X size={22} />

                        </button>

                    </div>



                    {/* Body */}

                    <div className="flex-1 overflow-y-auto">

                        <DeploymentForm

                            defaultValues={defaultValues}

                            onSubmit={onSubmit}

                            loading={loading}

                        />

                    </div>

                </div>

            </div>

        </>

    );

}