import api from "./api";

// =====================================================
// LIST
// =====================================================

export const getCertifications = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const response = await api.get(
        "/certifications",
        {
            params: {
                page,
                limit,
                search: filters.search || "",
                status: filters.status || "",
                type: filters.type || "",
            },
        }
    );

    return response.data;
};


// =====================================================
// DASHBOARD
// =====================================================

export const getCertificationDashboard =
    async () => {

        const response =
            await api.get(
                "/certifications/dashboard"
            );

        return response.data;
    };


// =====================================================
// SINGLE
// =====================================================

export const getCertification =
    async (id) => {

        const response =
            await api.get(
                `/certifications/${id}`
            );

        return response.data;
    };


// =====================================================
// CREATE
// =====================================================

export const createCertification =
    async (formData) => {

        if (!(formData instanceof FormData)) {

            throw new Error(
                "Certification data must be FormData."
            );

        }

        const response =
            await api.post(
                "/certifications",
                formData
            );

        return response.data;
    };


// =====================================================
// UPDATE
// =====================================================

export const updateCertification =
    async (
        id,
        formData
    ) => {

        if (!(formData instanceof FormData)) {

            throw new Error(
                "Certification data must be FormData."
            );

        }

        const response =
            await api.put(
                `/certifications/${id}`,
                formData
            );

        return response.data;
    };


// =====================================================
// DELETE
// =====================================================

export const deleteCertification =
    async (id) => {

        const response =
            await api.delete(
                `/certifications/${id}`
            );

        return response.data;
    };