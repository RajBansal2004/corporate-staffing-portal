import api from "../lib/api";


// =====================================================
// GET ALL GALLERY
// =====================================================

export const getGallery = async () => {

    const { data } =
        await api.get("/gallery");

    return data;

};


// =====================================================
// GET BY CATEGORY
// =====================================================

export const getGalleryByCategory =
    async (category) => {

        const { data } =
            await api.get(
                `/gallery/category/${category}`
            );

        return data;

    };


// =====================================================
// CREATE
// =====================================================

export const createGallery =
    async (payload) => {

        const { data } =
            await api.post(
                "/gallery",
                payload
            );

        return data;

    };


// =====================================================
// DELETE
// =====================================================

export const deleteGallery =
    async (id) => {

        const { data } =
            await api.delete(
                `/gallery/${id}`
            );

        return data;

    };


const galleryService = {

    getGallery,

    getGalleryByCategory,

    createGallery,

    deleteGallery,

};


export default galleryService;