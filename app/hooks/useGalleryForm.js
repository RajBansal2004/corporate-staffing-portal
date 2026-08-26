"use client";

import { useState } from "react";

import validateGallery from "../utils/galleryValidation";

import { createGallery } from "../services/gallery.service";


const defaultForm = {
    title: "",
    category: "",
    mediaType: "Image",
    media: null,
    preview: "",
    description: "",
    isFeatured: false,
    status: "Active",
};


export default function useGalleryForm() {

    const [form, setForm] =
        useState(defaultForm);

    const [errors, setErrors] =
        useState({});

    const [loading, setLoading] =
        useState(false);


    const handleChange = (e) => {

        const {
            name,
            value,
            checked,
            type,
            files,
        } = e.target;


        // FILE
        if (type === "file") {

            const file =
                files?.[0];

            if (!file) {
                return;
            }


            const preview =
                URL.createObjectURL(file);


            setForm((prev) => ({
                ...prev,

                media: file,

                preview,
            }));


            setErrors((prev) => ({
                ...prev,

                media: "",
            }));


            return;
        }


        // MEDIA TYPE
        if (name === "mediaType") {

            setForm((prev) => ({
                ...prev,

                mediaType: value,

                media: null,

                preview: "",
            }));


            setErrors((prev) => ({
                ...prev,

                media: "",
            }));


            return;
        }


        // NORMAL INPUT
        setForm((prev) => ({
            ...prev,

            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));

    };


    const handleSubmit = async () => {

        const validation =
            validateGallery(form);


        setErrors(validation);


        if (
            Object.keys(validation).length
        ) {

            return {
                success: false,
            };

        }


        if (!form.media) {

            setErrors({
                media:
                    `Please select a ${form.mediaType.toLowerCase()}.`,
            });

            return {
                success: false,
            };

        }


        try {

            setLoading(true);


            const formData =
                new FormData();


            formData.append(
                "title",
                form.title
            );

            formData.append(
                "category",
                form.category
            );

            formData.append(
                "mediaType",
                form.mediaType
            );

            formData.append(
                "description",
                form.description || ""
            );

            formData.append(
                "isFeatured",
                String(form.isFeatured)
            );

            formData.append(
                "status",
                form.status
            );


            // =========================================
            // VERY IMPORTANT
            // =========================================

            const fieldName =
                form.mediaType === "Video"
                    ? "galleryVideo"
                    : "galleryImage";


            console.log(
                "Uploading field:",
                fieldName
            );

            console.log(
                "Uploading file:",
                form.media
            );

            console.log(
                "File name:",
                form.media.name
            );

            console.log(
                "File type:",
                form.media.type
            );

            console.log(
                "File size:",
                form.media.size
            );


            formData.append(
                fieldName,
                form.media,
                form.media.name
            );


            const response =
                await createGallery(
                    formData
                );


            return response;


        } catch (error) {

            console.error(
                "CREATE GALLERY ERROR:",
                error
            );


            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Unable to create gallery.";


            setErrors({
                submit: message,
            });


            return {
                success: false,
                message,
            };


        } finally {

            setLoading(false);

        }

    };


    return {

        form,

        errors,

        loading,

        handleChange,

        handleSubmit,

    };

}