import api from "../lib/api";

export const globalSearch = async (query) => {

    try {

        const response = await api.get(
            "/search",
            {
                params: {
                    q: query,
                },
            }
        );

        return response.data;

    } catch (error) {

        console.error(
            "GLOBAL SEARCH SERVICE ERROR:",
            error?.response?.data
        );

        throw error;

    }

};