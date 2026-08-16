"use client";

import {

    FileText,

    Download,

    CheckCircle2,

    Clock3,

    FolderOpen,

} from "lucide-react";

export default function DocumentsCard({

    joining,

}) {

    const documents = joining?.documents || [];

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b px-6 py-5">

                <div>

                    <h2 className="text-lg font-bold text-slate-800">

                        Joining Documents

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Uploaded employee documents.

                    </p>

                </div>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">

                    {documents.length} Files

                </span>

            </div>

            {/* Body */}

            {

                documents.length === 0 ? (

                    <div className="flex flex-col items-center justify-center py-14">

                        <FolderOpen

                            size={54}

                            className="text-slate-300"

                        />

                        <h3 className="mt-4 text-lg font-semibold text-slate-700">

                            No Documents Uploaded

                        </h3>

                        <p className="mt-1 text-sm text-slate-500">

                            Upload candidate joining documents.

                        </p>

                    </div>

                ) : (

                    <div className="divide-y">

                        {

                            documents.map((doc) => (

                                <div

                                    key={doc._id}

                                    className="flex items-center justify-between px-6 py-5"

                                >

                                    <div className="flex items-center gap-4">

                                        <div className="rounded-xl bg-blue-100 p-3">

                                            <FileText

                                                size={24}

                                                className="text-[#0D3B8E]"

                                            />

                                        </div>

                                        <div>

                                            <h4 className="font-semibold text-slate-800">

                                                {

                                                    doc.documentType ||

                                                    "Document"

                                                }

                                            </h4>

                                            <div className="mt-1 flex items-center gap-2">

                                                {

                                                    doc.verified ? (

                                                        <>

                                                            <CheckCircle2

                                                                size={16}

                                                                className="text-green-600"

                                                            />

                                                            <span className="text-sm font-medium text-green-600">

                                                                Verified

                                                            </span>

                                                        </>

                                                    ) : (

                                                        <>

                                                            <Clock3

                                                                size={16}

                                                                className="text-orange-500"

                                                            />

                                                            <span className="text-sm font-medium text-orange-600">

                                                                Pending Verification

                                                            </span>

                                                        </>

                                                    )

                                                }

                                            </div>

                                        </div>

                                    </div>

                                    {

                                        doc.url && (

                                            <a

                                                href={doc.url}

                                                target="_blank"

                                                rel="noreferrer"

                                                className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#082F74]"

                                            >

                                                <Download

                                                    size={16}

                                                />

                                                View

                                            </a>

                                        )

                                    }

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}