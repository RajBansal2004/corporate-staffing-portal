"use client";

import { FileText, Upload, Trash2 } from "lucide-react";

export default function DocumentsUpload({
    formData,
    setFormData
}) {

    const handleFiles = (e) => {

        const files = Array.from(e.target.files);

        const newDocs = files.map(file => ({

            title: file.name,

            file

        }));

        setFormData(prev => ({

            ...prev,

            documents: [

                ...(prev.documents || []),

                ...newDocs

            ]

        }));

    };

    const removeDocument = (index) => {

        setFormData(prev => ({

            ...prev,

            documents: prev.documents.filter(

                (_, i) => i !== index

            )

        }));

    };

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b px-6 py-5">

                <h2 className="text-xl font-bold">

                    Documents

                </h2>

            </div>

            <div className="p-6">

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 py-10 transition hover:border-blue-500 hover:bg-blue-50">

                    <Upload

                        className="text-blue-600"

                        size={40}

                    />

                    <p className="mt-4 font-medium">

                        Upload Documents

                    </p>

                    <p className="text-sm text-slate-500">

                        PDF, JPG, PNG

                    </p>

                    <input

                        hidden

                        multiple

                        type="file"

                        onChange={handleFiles}

                    />

                </label>

                <div className="mt-6 space-y-3">

                    {

                        formData.documents?.map((doc, index) => (

                            <div

                                key={index}

                                className="flex items-center justify-between rounded-xl border p-4"

                            >

                                <div className="flex items-center gap-3">

                                    <FileText

                                        className="text-blue-600"

                                    />

                                    <span>

                                        {doc.title}

                                    </span>

                                </div>

                                <button

                                    type="button"

                                    onClick={() => removeDocument(index)}

                                    className="rounded-lg p-2 text-red-500 hover:bg-red-50"

                                >

                                    <Trash2 size={18} />

                                </button>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}