"use client";

import Image from "next/image";
import { Trash2, Star, Play } from "lucide-react";

export default function GalleryCard({
    item,
    onDelete,
}) {

    return (

        <div
            className="
                group
                overflow-hidden
                rounded-2xl
                border
                border-gray-200
                bg-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
            "
        >

            {/* Preview */}

            <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">

                {item.mediaType === "Image" ? (

                    <Image
                        src={item.mediaUrl}
                        alt={item.title}
                        width={600}
                        height={400}
                        sizes="(max-width:768px) 100vw, 33vw"
                        className="
        h-60
        w-full
        object-cover
        transition-transform
        duration-500
        group-hover:scale-110
    "
                    />

                ) : (

                    <video
                        src={item.mediaUrl}
                        className="h-full w-full object-cover"
                        muted
                    />

                )}

                {item.mediaType === "Video" && (

                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">

                            <Play
                                size={24}
                                className="ml-1 text-gray-700"
                            />

                        </div>

                    </div>

                )}

                {item.isFeatured && (

                    <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-white">

                        <Star size={14} />

                        Featured

                    </div>

                )}

            </div>

            {/* Content */}

            <div className="p-5">

                <h3 className="line-clamp-1 text-lg font-semibold text-slate-900">

                    {item.title}

                </h3>

                <p className="mt-1 text-sm text-gray-500">

                    {item.category}

                </p>

                <div className="mt-5 flex items-center justify-between">

                    <div className="flex gap-2">

                        <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                        >
                            {item.status}
                        </span>

                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

                            {item.mediaType}

                        </span>

                    </div>

                    <button
                        onClick={() => onDelete(item)}
                        className="
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-lg
                            bg-red-50
                            text-red-600
                            transition
                            hover:bg-red-600
                            hover:text-white
                        "
                    >

                        <Trash2 size={18} />

                    </button>

                </div>

            </div>

        </div>

    );

}