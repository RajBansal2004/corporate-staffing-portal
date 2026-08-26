import api from "../lib/api";


// =====================================================
// WEBSITE VISITOR ANALYTICS
// =====================================================

export const getWebsiteVisitors =
    async (
        range = "month"
    ) => {

        const res =
            await api.get(
                `/analytics/visitors?range=${range}`
            );


        return res.data;

    };