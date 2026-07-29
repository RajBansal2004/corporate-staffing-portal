"use client";

import Image from "next/image";
import { Camera, User } from "lucide-react";

export default function ImageUploader({
    formData,
    setFormData
}) {

    const handleImage = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setFormData(prev => ({
            ...prev,
            profileImage: file,
            preview: URL.createObjectURL(file)
        }));

    };

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b px-6 py-5">

                <h2 className="text-xl font-bold">

                    Profile Photo

                </h2>

            </div>

            <div className="flex flex-col items-center p-8">

                <div className="relative">

                    {

                        (formData.preview || formData.profileImage) ?

                            (

                                <Image

                                    src={formData.preview || formData.profileImage}

                                    alt="Profile"

                                    width={150}

                                    height={150}

                                    className="h-36 w-36 rounded-full object-cover border"

                                />

                            )

                            :

                            (

                                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-slate-100">

                                    <User

                                        size={70}

                                        className="text-slate-400"

                                    />

                                </div>

                            )

                    }

                    <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700">

                        <Camera size={18} />

                        <input

                            type="file"

                            accept="image/*"

                            hidden

                            onChange={handleImage}

                        />

                    </label>

                </div>

                <p className="mt-5 text-center text-sm text-slate-500">

                    JPG, PNG up to 5MB

                </p>

            </div>

        </div>

    );

}