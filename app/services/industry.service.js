import api from "./api";

export const getIndustries = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const response = await api.get(
        "/industries",
        {
            params: {
                page,
                limit,
                search: filters.search || "",
                status: filters.status || "",
            },
        }
    );

    return response.data;
};


export const getIndustryDashboard =
    async () => {

        const response =
            await api.get(
                "/industries/dashboard"
            );

        return response.data;

    };


export const getIndustry = async (
    id
) => {

    const response =
        await api.get(
            `/industries/${id}`
        );

    return response.data;

};


export const createIndustry =
    async (formData) => {

        const response =
            await api.post(
                "/industries",
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

        return response.data;

    };


export const updateIndustry =
    async (
        id,
        formData
    ) => {

        const response =
            await api.put(
                `/industries/${id}`,
                formData,
                {
                    headers: {
                        "Content-Type":
                            "multipart/form-data",
                    },
                }
            );

        return response.data;

    };


export const deleteIndustry =
    async (id) => {

        const response =
            await api.delete(
                `/industries/${id}`
            );

        return response.data;

    };