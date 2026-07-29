"use client";

import {

    X,

    User,

    Building2,

    Briefcase,

    CalendarDays,

    AlertCircle,

} from "lucide-react";

export default function JoiningModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    joining,

}) {

    if (!open) return null;

    const candidate =

        joining?.candidate?.user?.name ||

        joining?.candidate?.name ||

        "-";

    const client =

        joining?.client?.companyName ||

        "-";

    return (

        <div className="fixed inset-0 z-[999] overflow-y-auto bg-black/50 backdrop-blur-sm">

            <div className="flex min-h-screen items-center justify-center px-4 py-10">

                <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-5">

                        <div>

                            <h2 className="text-2xl font-bold">

                                Approve Joining

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                This will create Employee Record automatically.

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

                    <div className="space-y-6 p-7">

                        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">

                            <div className="grid gap-5">

                                <div className="flex items-center gap-3">

                                    <User

                                        size={20}

                                        className="text-[#0D3B8E]"

                                    />

                                    <div>

                                        <p className="text-xs text-slate-500">

                                            Candidate

                                        </p>

                                        <h4 className="font-semibold">

                                            {candidate}

                                        </h4>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <Building2

                                        size={20}

                                        className="text-[#0D3B8E]"

                                    />

                                    <div>

                                        <p className="text-xs text-slate-500">

                                            Client

                                        </p>

                                        <h4 className="font-semibold">

                                            {client}

                                        </h4>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <Briefcase

                                        size={20}

                                        className="text-[#0D3B8E]"

                                    />

                                    <div>

                                        <p className="text-xs text-slate-500">

                                            Designation

                                        </p>

                                        <h4 className="font-semibold">

                                            {joining?.designation || "-"}

                                        </h4>

                                    </div>

                                </div>

                                <div className="flex items-center gap-3">

                                    <CalendarDays

                                        size={20}

                                        className="text-[#0D3B8E]"

                                    />

                                    <div>

                                        <p className="text-xs text-slate-500">

                                            Joining Date

                                        </p>

                                        <h4 className="font-semibold">

                                            {

                                                joining?.joiningDate

                                                    ?

                                                    new Date(

                                                        joining.joiningDate

                                                    ).toLocaleDateString()

                                                    :

                                                    "-"

                                            }

                                        </h4>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Warning */}

                        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4">

                            <div className="flex items-start gap-3">

                                <AlertCircle

                                    size={22}

                                    className="mt-1 text-yellow-600"

                                />

                                <div>

                                    <h4 className="font-semibold text-yellow-700">

                                        Confirmation

                                    </h4>

                                    <p className="mt-1 text-sm text-yellow-700">

                                        After approval, an Employee record and Employee Code

                                        will be generated automatically.

                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Footer */}

                        <div className="flex justify-end gap-3 border-t pt-6">

                            <button

                                type="button"

                                onClick={onClose}

                                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100"

                            >

                                Cancel

                            </button>

                            <button

                                onClick={onSubmit}

                                disabled={loading}

                                className="rounded-xl bg-green-600 px-7 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"

                            >

                                {

                                    loading

                                        ?

                                        "Approving..."

                                        :

                                        "Approve Joining"

                                }

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}