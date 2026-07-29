import api from "../lib/api";

// Get All Gallery
export const getGallery = async () => {

    const { data } = await api.get("/gallery");

    return data;

};

// Get Gallery By Category
export const getGalleryByCategory = async (category) => {

    const { data } = await api.get(

        `/gallery/category/${category}`

    );

    return data;

};

export const createGallery = async (payload) => {

    const { data } = await api.post(

        "/gallery",

        payload,

        {

            headers: {

                "Content-Type": "multipart/form-data",

            },

        }

    );

    return data;

};

// Delete Gallery
export const deleteGallery = async (id) => {

    const { data } = await api.delete(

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