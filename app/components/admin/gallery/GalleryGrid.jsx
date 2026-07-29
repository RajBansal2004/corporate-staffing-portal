"use client";

import GalleryCard from "./GalleryCard";

export default function GalleryGrid({

    gallery,

    onPreview,

    onDelete,

}) {

    if (!gallery?.length) {

        return (

            <div
                className="
                    rounded-3xl
                    border
                    border-dashed
                    border-gray-300
                    bg-white
                    py-20
                    text-center
                "
            >

                <div className="mx-auto max-w-md">

                    <h3
                        className="
                            text-2xl
                            font-semibold
                            text-gray-900
                        "
                    >
                        No Gallery Found
                    </h3>

                    <p
                        className="
                            mt-3
                            text-gray-500
                        "
                    >
                        No images or videos have been uploaded yet.

                    </p>

                </div>

            </div>

        );

    }

    return (

        <div
            className="
                grid
                gap-6

                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
            "
        >

            {gallery.map((item) => (

                <GalleryCard

                    key={item._id}

                    item={item}

                    onPreview={onPreview}

                    onDelete={onDelete}

                />

            ))}

        </div>

    );

}