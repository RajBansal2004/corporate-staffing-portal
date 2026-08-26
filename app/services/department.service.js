import api from "./api";


// =====================================================
// LIST
// =====================================================

export const getDepartments = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const response =
        await api.get(
            "/departments",
            {
                params: {
                    page,
                    limit,
                    search:
                        filters.search || "",
                    status:
                        filters.status || "",
                },
            }
        );

    return response.data;
};


// =====================================================
// DASHBOARD
// =====================================================

export const getDepartmentDashboard =
    async () => {

        const response =
            await api.get(
                "/departments/dashboard"
            );

        return response.data;
    };


// =====================================================
// SINGLE
// =====================================================

export const getDepartment =
    async (id) => {

        const response =
            await api.get(
                `/departments/${id}`
            );

        return response.data;
    };


// =====================================================
// CREATE
// =====================================================

export const createDepartment =
    async (data) => {

        const response =
            await api.post(
                "/departments",
                data
            );

        return response.data;
    };


// =====================================================
// UPDATE
// =====================================================

export const updateDepartment =
    async (
        id,
        data
    ) => {

        const response =
            await api.put(
                `/departments/${id}`,
                data
            );

        return response.data;
    };


// =====================================================
// DELETE
// =====================================================

export const deleteDepartment =
    async (id) => {

        const response =
            await api.delete(
                `/departments/${id}`
            );

        return response.data;
    };