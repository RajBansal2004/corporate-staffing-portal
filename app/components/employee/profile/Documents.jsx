"use client";

import {
    FileText,
    Download,
    ExternalLink
} from "lucide-react";

export default function Documents({
    employee
}) {

    const documents = employee.documents || [];

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Documents

                </h2>

            </div>

            <div className="p-6">

                {

                    documents.length === 0 && (

                        <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">

                            <FileText
                                size={42}
                                className="mx-auto text-slate-400"
                            />

                            <p className="mt-4 text-slate-500">

                                No Documents Uploaded

                            </p>

                        </div>

                    )

                }

                <div className="grid gap-4">

                    {

                        documents.map((doc,index)=>(

                            <div

                                key={index}

                                className="flex items-center justify-between rounded-xl border p-4 hover:bg-slate-50"

                            >

                                <div className="flex items-center gap-4">

                                    <div className="rounded-xl bg-blue-50 p-3">

                                        <FileText
                                            className="text-blue-600"
                                        />

                                    </div>

                                    <div>

                                        <h4 className="font-semibold">

                                            {doc.title}

                                        </h4>

                                        <p className="text-sm text-slate-500">

                                            Uploaded Document

                                        </p>

                                    </div>

                                </div>

                                <div className="flex gap-3">

                                    <a

                                        href={doc.url}

                                        target="_blank"

                                        className="rounded-lg border p-2 hover:bg-blue-50"

                                    >

                                        <ExternalLink size={18}/>

                                    </a>

                                    <a

                                        href={doc.url}

                                        download

                                        className="rounded-lg border p-2 hover:bg-green-50"

                                    >

                                        <Download size={18}/>

                                    </a>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}