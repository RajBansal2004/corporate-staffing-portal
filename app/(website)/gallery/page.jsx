"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import PageBanner from "@/app/components/PageBanner";
import { getGallery } from "@/app/services/gallery.service";

export default function GalleryPage() {

    const [gallery, setGallery] = useState([]);

    const [loading, setLoading] = useState(true);

    const [activeTab, setActiveTab] = useState("images");

    const [selectedImage, setSelectedImage] =
        useState(null);

    const [visibleItems, setVisibleItems] =
        useState(6);


    // =====================================================
    // FETCH REAL GALLERY DATA
    // =====================================================

    useEffect(() => {

        fetchGallery();

    }, []);


    const fetchGallery = async () => {

        try {

            setLoading(true);

            const response =
                await getGallery();


            const data =
                Array.isArray(response?.data)
                    ? response.data
                    : [];


            // Public website par sirf Active items
            const activeGallery =
                data.filter(
                    (item) =>
                        item?.status === "Active"
                );


            setGallery(activeGallery);

        } catch (error) {

            console.error(
                "PUBLIC GALLERY ERROR:",
                error
            );

            setGallery([]);

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // TAB DATA
    // =====================================================

    const currentData = useMemo(() => {

        if (activeTab === "images") {

            return gallery.filter(
                (item) =>
                    item?.mediaType === "Image"
            );

        }


        if (activeTab === "videos") {

            return gallery.filter(
                (item) =>
                    item?.mediaType === "Video"
            );

        }


        // Events:
        // Gallery me category/event based records
        // ko event tab me show karenge.
        if (activeTab === "events") {

            return gallery.filter((item) => {

                const category =
                    String(
                        item?.category || ""
                    ).toLowerCase();


                return (
                    category.includes("event") ||
                    category.includes("award") ||
                    category.includes("training") ||
                    category.includes("recruitment")
                );

            });

        }


        return [];

    }, [
        gallery,
        activeTab,
    ]);


    // =====================================================
    // TAB CHANGE
    // =====================================================

    const handleTabChange = (tab) => {

        setActiveTab(tab);

        setVisibleItems(6);

        setSelectedImage(null);

    };


    // =====================================================
    // LOAD MORE
    // =====================================================

    const handleLoadMore = () => {

        setVisibleItems(
            (prev) => prev + 6
        );

    };


    // =====================================================
    // IMAGE URL
    // =====================================================

    const getImageUrl = (item) => {

        return (
            item?.thumbnail ||
            item?.mediaUrl ||
            "/about-image.jpg"
        );

    };


    // =====================================================
    // DATE FORMAT
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "";
        }


        const parsedDate =
            new Date(date);


        if (Number.isNaN(
            parsedDate.getTime()
        )) {

            return "";

        }


        return parsedDate.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric",
            }
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="min-h-screen bg-white">

                <PageBanner
                    title="Gallery"
                    image="/about-image.jpg"
                    description="Explore moments that reflect our commitment, workforce excellence, successful projects, client partnerships and professional service delivery across multiple industries."
                    breadcrumbs={[
                        {
                            label: "Home",
                            href: "/",
                        },
                        {
                            label: "Gallery",
                        },
                    ]}
                />


                <div
                    className="
                        mx-auto
                        max-w-7xl
                        px-5
                        py-12
                    "
                >

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-6
                            sm:grid-cols-2
                            lg:grid-cols-3
                        "
                    >

                        {Array.from({
                            length: 6,
                        }).map((_, index) => (

                            <div
                                key={index}
                                className="
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    border-[#E5EAF3]
                                    bg-white
                                "
                            >

                                <div
                                    className="
                                        h-64
                                        animate-pulse
                                        bg-slate-200
                                    "
                                />

                                <div className="p-4">

                                    <div
                                        className="
                                            h-5
                                            w-2/3
                                            animate-pulse
                                            rounded
                                            bg-slate-200
                                        "
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="min-h-screen bg-white">

            {/* =================================================
                PAGE BANNER
            ================================================= */}

            <PageBanner
                title="Gallery"
                image="/about-image.jpg"
                description="Explore moments that reflect our commitment, workforce excellence, successful projects, client partnerships and professional service delivery across multiple industries."
                breadcrumbs={[
                    {
                        label: "Home",
                        href: "/",
                    },
                    {
                        label: "Gallery",
                    },
                ]}
            />


            {/* =================================================
                CONTENT
            ================================================= */}

            <div
                className="
                    mx-auto
                    max-w-7xl
                    px-5
                    py-4
                "
            >

                {/* =================================================
                    TABS
                ================================================= */}

                <div className="mb-12 flex justify-center">

                    <div
                        className="
                            flex
                            flex-wrap
                            justify-center
                            gap-2
                            rounded-2xl
                            border
                            border-[#E5EAF3]
                            bg-white
                            p-2
                            shadow-sm
                        "
                    >

                        {[
                            {
                                key: "images",
                                label: "Images",
                            },
                            {
                                key: "videos",
                                label: "Videos",
                            },
                            {
                                key: "events",
                                label: "Events",
                            },
                        ].map((tab) => (

                            <button
                                key={tab.key}
                                type="button"
                                onClick={() =>
                                    handleTabChange(
                                        tab.key
                                    )
                                }
                                className={`
                                    min-w-[140px]
                                    rounded-xl
                                    px-8
                                    py-3
                                    text-base
                                    font-semibold
                                    transition-all
                                    duration-300

                                    ${
                                        activeTab ===
                                        tab.key

                                            ? "bg-[#0D3B8E] text-white shadow-lg"

                                            : "text-gray-600 hover:bg-[#EEF4FF]"
                                    }
                                `}
                            >

                                {tab.label}

                            </button>

                        ))}

                    </div>

                </div>


                {/* =================================================
                    GALLERY GRID
                ================================================= */}

                {currentData.length > 0 ? (

                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-6
                            sm:grid-cols-2
                            lg:grid-cols-3
                        "
                    >

                        {currentData
                            .slice(
                                0,
                                visibleItems
                            )
                            .map((item) => {


                                // =================================================
                                // IMAGE
                                // =================================================

                                if (
                                    activeTab ===
                                    "images"
                                ) {

                                    const imageUrl =
                                        getImageUrl(
                                            item
                                        );


                                    return (

                                        <div
                                            key={
                                                item._id
                                            }
                                            onClick={() =>
                                                setSelectedImage(
                                                    imageUrl
                                                )
                                            }
                                            className="
                                                group
                                                cursor-pointer
                                                overflow-hidden
                                                rounded-2xl
                                                border
                                                border-[#E5EAF3]
                                                bg-white
                                                shadow-sm
                                                transition-all
                                                duration-300
                                                hover:-translate-y-1
                                                hover:shadow-xl
                                            "
                                        >

                                            <div
                                                className="
                                                    relative
                                                    h-64
                                                    overflow-hidden
                                                "
                                            >

                                                <Image
                                                    src={
                                                        imageUrl
                                                    }
                                                    alt={
                                                        item?.title ||
                                                        "Gallery Image"
                                                    }
                                                    fill
                                                    unoptimized
                                                    className="
                                                        object-cover
                                                        transition-transform
                                                        duration-500
                                                        group-hover:scale-110
                                                    "
                                                />

                                            </div>


                                            <div className="p-4">

                                                <h3
                                                    className="
                                                        font-semibold
                                                        text-[#0D3B8E]
                                                    "
                                                >
                                                    {item?.title ||
                                                        "Gallery Image"}
                                                </h3>


                                                {item?.category && (

                                                    <p
                                                        className="
                                                            mt-1
                                                            text-xs
                                                            text-gray-500
                                                        "
                                                    >
                                                        {
                                                            item.category
                                                        }
                                                    </p>

                                                )}

                                            </div>

                                        </div>

                                    );

                                }


                                // =================================================
                                // VIDEO
                                // =================================================

                                if (
                                    activeTab ===
                                    "videos"
                                ) {

                                    const thumbnail =
                                        getImageUrl(
                                            item
                                        );


                                    return (

                                        <a
                                            key={
                                                item._id
                                            }
                                            href={
                                                item?.mediaUrl ||
                                                "#"
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                                                group
                                                overflow-hidden
                                                rounded-2xl
                                                border
                                                border-[#E5EAF3]
                                                bg-white
                                                shadow-sm
                                                transition-all
                                                duration-300
                                                hover:-translate-y-1
                                                hover:shadow-xl
                                            "
                                        >

                                            <div
                                                className="
                                                    relative
                                                    h-64
                                                    overflow-hidden
                                                    bg-black
                                                "
                                            >

                                                <Image
                                                    src={
                                                        thumbnail
                                                    }
                                                    alt={
                                                        item?.title ||
                                                        "Gallery Video"
                                                    }
                                                    fill
                                                    unoptimized
                                                    className="
                                                        object-cover
                                                        transition-transform
                                                        duration-500
                                                        group-hover:scale-110
                                                    "
                                                />


                                                <div
                                                    className="
                                                        absolute
                                                        inset-0
                                                        flex
                                                        items-center
                                                        justify-center
                                                        bg-black/30
                                                    "
                                                >

                                                    <div
                                                        className="
                                                            flex
                                                            h-16
                                                            w-16
                                                            items-center
                                                            justify-center
                                                            rounded-full
                                                            bg-white
                                                            text-2xl
                                                            text-[#0D3B8E]
                                                            shadow-lg
                                                            transition
                                                            group-hover:scale-110
                                                        "
                                                    >
                                                        ▶
                                                    </div>

                                                </div>

                                            </div>


                                            <div className="p-4">

                                                <h3
                                                    className="
                                                        font-semibold
                                                        text-[#0D3B8E]
                                                    "
                                                >
                                                    {item?.title ||
                                                        "Gallery Video"}
                                                </h3>


                                                {item?.category && (

                                                    <p
                                                        className="
                                                            mt-1
                                                            text-xs
                                                            text-gray-500
                                                        "
                                                    >
                                                        {
                                                            item.category
                                                        }
                                                    </p>

                                                )}

                                            </div>

                                        </a>

                                    );

                                }


                                // =================================================
                                // EVENTS
                                // =================================================

                                return (

                                    <div
                                        key={
                                            item._id
                                        }
                                        className="
                                            group
                                            overflow-hidden
                                            rounded-2xl
                                            border
                                            border-[#E5EAF3]
                                            bg-white
                                            shadow-sm
                                            transition-all
                                            duration-300
                                            hover:-translate-y-1
                                            hover:shadow-xl
                                        "
                                    >

                                        <div
                                            className="
                                                relative
                                                h-64
                                                overflow-hidden
                                            "
                                        >

                                            <Image
                                                src={
                                                    getImageUrl(
                                                        item
                                                    )
                                                }
                                                alt={
                                                    item?.title ||
                                                    "Gallery Event"
                                                }
                                                fill
                                                unoptimized
                                                className="
                                                    object-cover
                                                    transition-transform
                                                    duration-500
                                                    group-hover:scale-110
                                                "
                                            />

                                        </div>


                                        <div className="p-5">

                                            <h3
                                                className="
                                                    font-semibold
                                                    text-[#0D3B8E]
                                                "
                                            >
                                                {item?.title ||
                                                    "Company Event"}
                                            </h3>


                                            {item?.category && (

                                                <p
                                                    className="
                                                        mt-1
                                                        text-xs
                                                        font-medium
                                                        text-[#2563EB]
                                                    "
                                                >
                                                    {
                                                        item.category
                                                    }
                                                </p>

                                            )}


                                            {item?.createdAt && (

                                                <p
                                                    className="
                                                        mt-2
                                                        text-sm
                                                        text-gray-500
                                                    "
                                                >
                                                    {formatDate(
                                                        item.createdAt
                                                    )}
                                                </p>

                                            )}


                                            {item?.description && (

                                                <p
                                                    className="
                                                        mt-3
                                                        line-clamp-2
                                                        text-sm
                                                        leading-6
                                                        text-gray-500
                                                    "
                                                >
                                                    {
                                                        item.description
                                                    }
                                                </p>

                                            )}

                                        </div>

                                    </div>

                                );

                            })}

                    </div>

                ) : (

                    /* =================================================
                       EMPTY STATE
                    ================================================= */

                    <div className="py-16 text-center">

                        <div
                            className="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-[#EEF4FF]
                                text-2xl
                            "
                        >
                            📷
                        </div>


                        <h3
                            className="
                                mt-5
                                text-2xl
                                font-bold
                                text-gray-700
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
                            There are no items available
                            in this category.
                        </p>

                    </div>

                )}


                {/* =================================================
                    LOAD MORE
                ================================================= */}

                {visibleItems <
                    currentData.length && (

                    <div
                        className="
                            mt-12
                            flex
                            justify-center
                        "
                    >

                        <button
                            type="button"
                            onClick={
                                handleLoadMore
                            }
                            className="
                                rounded-xl
                                bg-[#0D3B8E]
                                px-8
                                py-3
                                font-semibold
                                text-white
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:bg-[#0A2F75]
                                hover:shadow-xl
                            "
                        >
                            Load More
                        </button>

                    </div>

                )}

            </div>


            {/* =================================================
                IMAGE LIGHTBOX
            ================================================= */}

            {selectedImage && (

                <div
                    className="
                        fixed
                        inset-0
                        z-[9999]
                        flex
                        items-center
                        justify-center
                        bg-black/90
                        p-5
                    "
                    onClick={() =>
                        setSelectedImage(null)
                    }
                >

                    <button
                        type="button"
                        onClick={() =>
                            setSelectedImage(null)
                        }
                        className="
                            absolute
                            right-6
                            top-6
                            text-5xl
                            leading-none
                            text-white
                            transition
                            hover:text-red-400
                        "
                    >
                        ×
                    </button>


                    <div
                        className="
                            relative
                            h-[80vh]
                            w-full
                            max-w-5xl
                        "
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >

                        <Image
                            src={
                                selectedImage
                            }
                            alt="Gallery Image"
                            fill
                            unoptimized
                            className="
                                object-contain
                            "
                            priority
                        />

                    </div>

                </div>

            )}

        </div>

    );

}