"use client";

import {
    FileText,
    Download,
    ExternalLink
} from "lucide-react";

export default function Documents({
    employee
}) {
    const documents = employee?.documents || [];

    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-xs overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Documents
                </h2>
            </div>

            <div className="p-5 sm:p-6">
                {documents.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center bg-slate-50/50">
                        <FileText
                            size={36}
                            className="mx-auto text-slate-400"
                        />
                        <p className="mt-3 text-xs sm:text-sm font-semibold text-slate-500">
                            No Documents Uploaded
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-3.5">
                        {documents.map((doc, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 sm:p-4 hover:bg-[#EEF4FF]/30 hover:border-blue-100 transition-all duration-200"
                            >
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] shrink-0 shadow-2xs">
                                        <FileText size={20} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h4 className="text-sm font-bold text-slate-800 truncate">
                                            {doc.title}
                                        </h4>
                                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                                            Uploaded Document
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 shrink-0 ml-3">
                                    <a
                                        href={doc.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-[#EEF4FF] hover:text-[#0D3B8E] transition-colors shadow-2xs"
                                        title="View Document"
                                    >
                                        <ExternalLink size={16} />
                                    </a>

                                    <a
                                        href={doc.url}
                                        download
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600 transition-colors shadow-2xs"
                                        title="Download Document"
                                    >
                                        <Download size={16} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}