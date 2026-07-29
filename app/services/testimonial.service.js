import api from "../lib/api";

export const getTestimonials = async (params = {}) => {
    const response = await api.get("/testimonials", {
        params,
    });

    return response.data;
};

export const getTestimonial = async (id) => {
    const response = await api.get(`/testimonials/${id}`);

    return response.data;
};
export const createTestimonial = async (values) => {

    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {

        if (value !== undefined && value !== null) {
            formData.append(key, value);
        }

    });

    const response = await api.post(
        "/testimonials",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const updateTestimonial = async (id, values) => {

    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {

        if (value !== undefined && value !== null) {
            formData.append(key, value);
        }

    });

    const response = await api.put(
        `/testimonials/${id}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};


export const deleteTestimonial = async (id) => {
    const response = await api.delete(`/testimonials/${id}`);

    return response.data;
};


export const getTestimonialFilters = async () => {
    const response = await api.get("/testimonials/filters");

    return response.data;
};


export const exportTestimonials = async (params = {}) => {
    const response = await api.get("/testimonials/export", {
        params,
        responseType: "blob",
    });

    const blob = new Blob([
        response.data,
    ]);

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "Testimonials.xlsx";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    window.URL.revokeObjectURL(url);
};