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

    const [form, setForm] = useState(defaultForm);

    const [errors, setErrors] = useState({});

    const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    const {

        name,

        value,

        checked,

        type,

        files,

    } = e.target;

    if (type === "file") {

        const file = files[0];

        setForm((prev) => ({

            ...prev,

            media: file,

            preview: URL.createObjectURL(file),

        }));

        return;

    }

    setForm((prev) => ({

        ...prev,

        [name]:

            type === "checkbox"

                ? checked

                : value,

    }));

};

   const handleSubmit = async () => {

    const validation = validateGallery(form);

    setErrors(validation);

    if (Object.keys(validation).length) {

        return {
            success: false,
        };

    }

    try {

        setLoading(true);

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("category", form.category);
        formData.append("mediaType", form.mediaType);
        formData.append("galleryImage", form.media);

        formData.append(
            "description",
            form.description
        );

        formData.append(
            "isFeatured",
            form.isFeatured
        );

        formData.append(
            "status",
            form.status
        );

        const response = await createGallery(formData);

        return response;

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