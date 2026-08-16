"use client";

import {

    CheckCircle2,

    UploadCloud,

    Trash2,

    Printer,

    UserCheck,

} from "lucide-react";

export default function ActionCard({

    joining,

    onApprove,

    onUpload,

    onDelete,

    onPrint,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Quick Actions

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Manage employee joining process.

                </p>

            </div>

            <div className="space-y-4 p-6">

                {

                    joining?.status !== "Joined" && (

                        <button

                            onClick={onApprove}

                            className="
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-3
                            rounded-xl
                            bg-green-600
                            px-5
                            py-3
                            font-semibold
                            text-white
                            transition
                            hover:bg-green-700
                            "

                        >

                            <CheckCircle2 size={20} />

                            Approve Joining

                        </button>

                    )

                }

                <button

                    onClick={onUpload}

                    className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    bg-[#0D3B8E]
                    px-5
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-[#082F74]
                    "

                >

                    <UploadCloud size={20} />

                    Upload Documents

                </button>

                {

                    joining?.employeeCode && (

                        <div className="rounded-xl border border-green-200 bg-green-50 p-4">

                            <div className="flex items-center gap-3">

                                <UserCheck

                                    size={22}

                                    className="text-green-700"

                                />

                                <div>

                                    <p className="text-xs text-slate-500">

                                        Employee Code

                                    </p>

                                    <h4 className="font-bold text-green-700">

                                        {

                                            joining.employeeCode

                                        }

                                    </h4>

                                </div>

                            </div>

                        </div>

                    )

                }

                <button

                    onClick={onPrint}

                    className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    border
                    border-slate-300
                    px-5
                    py-3
                    font-semibold
                    transition
                    hover:bg-slate-100
                    "

                >

                    <Printer size={20} />

                    Print Joining Form

                </button>

                {

                    joining?.status !== "Joined" && (

                        <button

                            onClick={onDelete}

                            className="
                            flex
                            w-full
                            items-center
                            justify-center
                            gap-3
                            rounded-xl
                            bg-red-600
                            px-5
                            py-3
                            font-semibold
                            text-white
                            transition
                            hover:bg-red-700
                            "

                        >

                            <Trash2 size={20} />

                            Delete Joining

                        </button>

                    )

                }

            </div>

        </div>

    );

}