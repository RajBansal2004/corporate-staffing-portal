"use client";

import { useEffect, useState } from "react";

import {

    X,

    UploadCloud,

    FileText,

    Trash2,

} from "lucide-react";

const documentTypes = [

    "Aadhaar Card",

    "PAN Card",

    "Passport",

    "Driving License",

    "Resume",

    "Photograph",

    "Experience Letter",

    "Education Certificate",

    "Bank Passbook",

    "Cancelled Cheque",

    "Medical Certificate",

    "Police Verification",

    "Offer Letter",

    "Other",

];

export default function UploadDocumentModal({

    open,

    onClose,

    onSubmit,

    loading,

    joining,

}) {

    const [documentType, setDocumentType] = useState("");

    const [file, setFile] = useState(null);

    useEffect(() => {

        if (!open) {

            setDocumentType("");

            setFile(null);

        }

    }, [open]);

    if (!open) return null;

    function handleFile(e) {

        const selected = e.target.files[0];

        if (!selected) return;

        setFile(selected);

    }

    function submit(e) {

        e.preventDefault();

        if (!file) return;

        const formData = new FormData();

        formData.append(

            "document",

            file

        );

        formData.append(

            "documentType",

            documentType

        );

        onSubmit(formData);

    }

    return (

        <div className="fixed inset-0 z-[999] overflow-y-auto bg-black/50 backdrop-blur-sm">

            <div className="flex min-h-screen items-start justify-center px-4 py-10">

                <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-5">

                        <div>

                            <h2 className="text-2xl font-bold">

                                Upload Joining Document

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                {

                                    joining?.candidate?.user?.name ||

                                    joining?.candidate?.name ||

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

                        {/* Document Type */}

                        <div>

                            <label className="mb-2 block font-semibold">

                                Document Type

                            </label>

                            <select

                                required

                                value={documentType}

                                onChange={(e)=>

                                    setDocumentType(

                                        e.target.value

                                    )

                                }

                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            >

                                <option value="">

                                    Select Document

                                </option>

                                {

                                    documentTypes.map(item=>(

                                        <option

                                            key={item}

                                            value={item}

                                        >

                                            {item}

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        {/* Upload */}

                        <label

                            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-12 transition hover:border-[#0D3B8E] hover:bg-blue-50"

                        >

                            <UploadCloud

                                size={56}

                                className="text-[#0D3B8E]"

                            />

                            <h3 className="mt-4 text-lg font-semibold">

                                Upload Document

                            </h3>

                            <p className="mt-2 text-sm text-slate-500">

                                PDF, JPG, PNG, DOC, DOCX

                            </p>

                            <input

                                type="file"

                                className="hidden"

                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"

                                onChange={handleFile}

                            />

                        </label>

                        {/* Preview */}

                        {

                            file && (

                                <div className="rounded-2xl border bg-slate-50 p-4">

                                    <div className="flex items-center justify-between">

                                        <div className="flex items-center gap-4">

                                            <div className="rounded-xl bg-blue-100 p-3">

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

                                                    {(file.size/1024/1024).toFixed(2)}

                                                    {" "}MB

                                                </p>

                                            </div>

                                        </div>

                                        <button

                                            type="button"

                                            onClick={()=>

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

                        <div className="flex justify-end gap-3 border-t pt-5">

                            <button

                                type="button"

                                onClick={onClose}

                                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100"

                            >

                                Cancel

                            </button>

                            <button

                                disabled={

                                    loading ||

                                    !file ||

                                    !documentType

                                }

                                className="rounded-xl bg-[#0D3B8E] px-7 py-3 font-semibold text-white hover:bg-[#082F74] disabled:opacity-50"

                            >

                                {

                                    loading

                                        ?

                                        "Uploading..."

                                        :

                                        "Upload Document"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}