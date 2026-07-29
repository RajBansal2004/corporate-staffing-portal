"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import {
    getGallery,
    deleteGallery,
} from "../../services/gallery.service";

import GalleryGrid from "../../components/admin/gallery/GalleryGrid";
import GalleryFilters from "../../components/admin/gallery/GalleryFilters";
import PageHeader from "@/app/components/admin/common/PageHeader";
import Pagination from "@/app/components/admin/common/Pagination";

const PER_PAGE = 8;

export default function GalleryPage() {

    const [gallery, setGallery] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState({
        search: "",
        category: "",
        mediaType: "",
        status: "",
        featured: "",
    });

    useEffect(() => {
        fetchGallery();
    }, []);

    async function fetchGallery() {

        try {

            setLoading(true);

            const response = await getGallery();

            setGallery(response.data || []);

        } catch (error) {

            toast.error(

                error?.response?.data?.message ||

                "Unable to load gallery."

            );

        } finally {

            setLoading(false);

        }

    }

    async function handleDelete(item) {

        const confirmDelete = window.confirm(

            `Delete "${item.title}" ?`

        );

        if (!confirmDelete) return;

        try {

            await deleteGallery(item._id);

            toast.success("Gallery deleted successfully.");

            setGallery((prev) =>
                prev.filter(
                    (gallery) =>
                        gallery._id !== item._id
                )
            );

        } catch (error) {

            toast.error(

                error?.response?.data?.message ||

                "Unable to delete gallery."

            );

        }

    }

    function handlePreview(item) {

        window.open(item.mediaUrl, "_blank");

    }

    const filteredGallery = useMemo(() => {

        return gallery.filter((item) => {

            const searchMatch =
                item.title
                    .toLowerCase()
                    .includes(filters.search.toLowerCase()) ||

                item.description
                    ?.toLowerCase()
                    .includes(filters.search.toLowerCase());

            const categoryMatch =
                !filters.category ||
                item.category === filters.category;

            const mediaMatch =
                !filters.mediaType ||
                item.mediaType === filters.mediaType;

            const statusMatch =
                !filters.status ||
                item.status === filters.status;

            const featuredMatch =
                filters.featured === ""
                    ? true
                    : item.isFeatured ===
                      (filters.featured === "true");

            return (
                searchMatch &&
                categoryMatch &&
                mediaMatch &&
                statusMatch &&
                featuredMatch
            );

        });

    }, [gallery, filters]);

    useEffect(() => {

        setCurrentPage(1);

    }, [filters]);

    const totalPages = Math.ceil(
        filteredGallery.length / PER_PAGE
    );

    const paginatedGallery = useMemo(() => {

        const start =
            (currentPage - 1) * PER_PAGE;

        return filteredGallery.slice(
            start,
            start + PER_PAGE
        );

    }, [filteredGallery, currentPage]);

    return (

        <div className="space-y-8">

            <PageHeader
                title="Gallery"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Gallery",
                    },
                ]}
                buttonText="Add Gallery"
                buttonLink="/admin/gallery/create"
            />

            <GalleryFilters

                filters={filters}

                setFilters={setFilters}

            />

            {loading ? (

                <div
                    className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        lg:grid-cols-3
                        xl:grid-cols-4
                        gap-6
                    "
                >

                    {Array.from({ length: PER_PAGE }).map((_, index) => (

                        <div
                            key={index}
                            className="
                                h-80
                                rounded-3xl
                                bg-gray-200
                                animate-pulse
                            "
                        />

                    ))}

                </div>

            ) : (

                <>

                    <GalleryGrid

                        gallery={paginatedGallery}

                        onPreview={handlePreview}

                        onDelete={handleDelete}

                    />

                    {filteredGallery.length > 0 && (

                        <Pagination

                            currentPage={currentPage}

                            totalPages={totalPages}

                            totalRecords={filteredGallery.length}

                            perPage={PER_PAGE}

                            onPageChange={setCurrentPage}

                            label="Gallery Items"

                        />

                    )}

                </>

            )}

        </div>

    );

}