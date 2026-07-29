"use client";

import {

    FileText,

    Download,

    ExternalLink,

    UploadCloud,

    CalendarDays,

} from "lucide-react";

export default function OfferLetterCard({

    offer,

    onUpload,

}) {

    const letter = offer?.offerLetter;

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-100 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Offer Letter

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Upload, preview and download offer letter.

                </p>

            </div>

            {/* Body */}

            <div className="p-7">

                {

                    letter?.url ?

                    (

                        <>

                            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100">

                                        <FileText

                                            size={28}

                                            className="text-[#0D3B8E]"

                                        />

                                    </div>

                                    <div>

                                        <h4 className="font-semibold text-slate-800">

                                            Offer Letter Uploaded

                                        </h4>

                                        <p className="mt-1 text-sm text-slate-500">

                                            Candidate offer letter is available.

                                        </p>

                                    </div>

                                </div>

                                <div className="mt-6 flex flex-wrap gap-3">

                                    <a

                                        href={letter.url}

                                        target="_blank"

                                        className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1149ab]"

                                    >

                                        <ExternalLink size={17} />

                                        View Letter

                                    </a>

                                    <a

                                        href={letter.url}

                                        download

                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-slate-100"

                                    >

                                        <Download size={17} />

                                        Download

                                    </a>

                                    <button

                                        onClick={onUpload}

                                        className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-semibold text-[#0D3B8E] hover:bg-blue-100"

                                    >

                                        <UploadCloud size={17} />

                                        Replace Letter

                                    </button>

                                </div>

                            </div>

                            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">

                                <CalendarDays size={16} />

                                Uploaded :

                                {

                                    offer.updatedAt

                                        ?

                                        new Date(

                                            offer.updatedAt

                                        ).toLocaleString()

                                        :

                                        "-"

                                }

                            </div>

                        </>

                    )

                    :

                    (

                        <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 py-14">

                            <UploadCloud

                                size={60}

                                className="text-slate-400"

                            />

                            <h3 className="mt-5 text-lg font-bold text-slate-700">

                                No Offer Letter Uploaded

                            </h3>

                            <p className="mt-2 text-sm text-slate-500">

                                Upload candidate offer letter.

                            </p>

                            <button

                                onClick={onUpload}

                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#1149ab]"

                            >

                                <UploadCloud size={18} />

                                Upload Letter

                            </button>

                        </div>

                    )

                }

            </div>

        </div>

    );

}