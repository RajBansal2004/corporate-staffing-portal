"use client";

import { useState, useEffect } from "react";

import {
    X,
    Upload,
    FileText,
} from "lucide-react";

export default function UploadOfferLetterModal({

    open,

    onClose,

    onSubmit,

    loading,

    offer,

}) {

    const [file, setFile] = useState(null);

    useEffect(() => {

        if (open) {

            setFile(null);

        }

    }, [open]);

    if (!open) return null;

    function handleSubmit(e) {

        e.preventDefault();

        if (!file) return;

        onSubmit(file);

    }

    return (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">

            <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-xl font-bold">

                            Upload Offer Letter

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            {

                                offer?.candidate?.user?.name ||

                                offer?.candidate?.name

                            }

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-lg p-2 hover:bg-slate-100"

                    >

                        <X size={20} />

                    </button>

                </div>

                {/* Body */}

                <form

                    onSubmit={handleSubmit}

                    className="space-y-6 p-6"

                >

                    <div

                        className="
                        rounded-2xl
                        border-2
                        border-dashed
                        border-slate-300
                        p-10
                        text-center
                        "

                    >

                        <Upload

                            size={40}

                            className="mx-auto text-[#0D3B8E]"

                        />

                        <p className="mt-4 font-semibold">

                            Choose Offer Letter

                        </p>

                        <p className="mt-1 text-sm text-slate-500">

                            PDF, DOC or DOCX

                        </p>

                        <input

                            type="file"

                            accept=".pdf,.doc,.docx"

                            onChange={(e)=>

                                setFile(

                                    e.target.files[0]

                                )

                            }

                            className="mt-5"

                        />

                        {

                            file && (

                                <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-100 p-3">

                                    <FileText

                                        size={18}

                                    />

                                    <span className="text-sm font-medium">

                                        {

                                            file.name

                                        }

                                    </span>

                                </div>

                            )

                        }

                    </div>

                    <div className="flex justify-end gap-3">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border px-5 py-3"

                        >

                            Cancel

                        </button>

                        <button

                            disabled={loading || !file}

                            className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white disabled:opacity-50"

                        >

                            {

                                loading

                                ?

                                "Uploading..."

                                :

                                "Upload"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}