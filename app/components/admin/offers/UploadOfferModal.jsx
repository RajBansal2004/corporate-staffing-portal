"use client";

import { useEffect, useState } from "react";

import {

    X,

    UploadCloud,

    FileText,

    Trash2,

} from "lucide-react";

export default function UploadOfferModal({

    open,

    onClose,

    onSubmit,

    loading,

    offer,

}) {

    const [file, setFile] = useState(null);

    useEffect(() => {

        if (!open) {

            setFile(null);

        }

    }, [open]);

    if (!open) return null;

    function handleFile(e) {

        const selected = e.target.files[0];

        if (!selected) return;

        const allowed = [

            "application/pdf",

            "application/msword",

            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

        ];

        if (!allowed.includes(selected.type)) {

            alert("Only PDF, DOC or DOCX allowed");

            return;

        }

        setFile(selected);

    }

    function submit(e) {

        e.preventDefault();

        if (!file) return;

        onSubmit(file);

    }

    return (

        <div className="fixed inset-0 z-[999] overflow-y-auto bg-black/50 backdrop-blur-sm">

            <div className="flex min-h-screen items-start justify-center px-4 py-10">

                <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-5">

                        <div>

                            <h2 className="text-2xl font-bold">

                                Upload Offer Letter

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                {

                                    offer?.candidate?.user?.name ||

                                    offer?.candidate?.name ||

                                    "Candidate"

                                }

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="rounded-xl p-2 hover:bg-slate-100"

                        >

                            <X size={22} />

                        </button>

                    </div>

                    <form

                        onSubmit={submit}

                        className="space-y-6 p-7"

                    >
                                                {/* Upload Area */}

                        <label
                            className="
                            flex
                            cursor-pointer
                            flex-col
                            items-center
                            justify-center
                            rounded-2xl
                            border-2
                            border-dashed
                            border-slate-300
                            bg-slate-50
                            px-6
                            py-14
                            transition
                            hover:border-[#0D3B8E]
                            hover:bg-blue-50
                            "
                        >

                            <UploadCloud

                                size={60}

                                className="text-[#0D3B8E]"

                            />

                            <h3 className="mt-5 text-lg font-semibold">

                                Click to Upload Offer Letter

                            </h3>

                            <p className="mt-2 text-sm text-slate-500">

                                PDF, DOC or DOCX

                                (Maximum 10 MB)

                            </p>

                            <input

                                type="file"

                                accept=".pdf,.doc,.docx"

                                onChange={handleFile}

                                className="hidden"

                            />

                        </label>

                        {/* File Preview */}

                        {

                            file && (

                                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                                    <div className="flex items-center justify-between">

                                        <div className="flex items-center gap-4">

                                            <div

                                                className="
                                                flex
                                                h-12
                                                w-12
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-blue-100
                                                "

                                            >

                                                <FileText

                                                    size={24}

                                                    className="text-[#0D3B8E]"

                                                />

                                            </div>

                                            <div>

                                                <h4 className="font-semibold">

                                                    {file.name}

                                                </h4>

                                                <p className="text-sm text-slate-500">

                                                    {(file.size / 1024 / 1024).toFixed(2)}

                                                    {" "}MB

                                                </p>

                                            </div>

                                        </div>

                                        <button

                                            type="button"

                                            onClick={() =>

                                                setFile(null)

                                            }

                                            className="rounded-xl p-2 hover:bg-red-100"

                                        >

                                            <Trash2

                                                size={18}

                                                className="text-red-600"

                                            />

                                        </button>

                                    </div>

                                </div>

                            )

                        }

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

                                type="submit"

                                disabled={loading || !file}

                                className="rounded-xl bg-[#0D3B8E] px-7 py-3 font-semibold text-white hover:bg-[#082F74] disabled:cursor-not-allowed disabled:opacity-50"

                            >

                                {

                                    loading

                                        ? "Uploading..."

                                        : "Upload Offer Letter"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}