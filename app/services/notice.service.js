import api from "./api";


// =====================================================
// LIST
// =====================================================

export const getNotices = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const response =
        await api.get(
            "/notices",
            {
                params: {

                    page,

                    limit,

                    search:
                        filters.search || "",

                    status:
                        filters.status || "",

                    type:
                        filters.type || "",

                },
            }
        );

    return response.data;
};


// =====================================================
// DASHBOARD
// =====================================================

export const getNoticeDashboard =
    async () => {

        const response =
            await api.get(
                "/notices/dashboard"
            );

        return response.data;
    };


// =====================================================
// SINGLE
// =====================================================

export const getNotice =
    async (id) => {

        const response =
            await api.get(
                `/notices/${id}`
            );

        return response.data;
    };


// =====================================================
// CREATE
// =====================================================

export const createNotice =
    async (data) => {

        const response =
            await api.post(
                "/notices",
                data
            );

        return response.data;
    };


// =====================================================
// UPDATE
// =====================================================

export const updateNotice =
    async (
        id,
        data
    ) => {

        const response =
            await api.put(
                `/notices/${id}`,
                data
            );

        return response.data;
    };


// =====================================================
// DELETE
// =====================================================

export const deleteNotice =
    async (id) => {

        const response =
            await api.delete(
                `/notices/${id}`
            );

        return response.data;
    };


// =====================================================
// PUBLIC
// =====================================================

export const getPublicNotices =
    async () => {

        const response =
            await api.get(
                "/notices/public"
            );

        return response.data;
    };


// =====================================================
// PUBLIC SINGLE
// =====================================================

export const getPublicNotice =
    async (id) => {

        const response =
            await api.get(
                `/notices/public/${id}`
            );

        return response.data;
    };