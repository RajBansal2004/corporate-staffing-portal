import api from "./api";

// =====================================================
// GET NOTIFICATIONS
// =====================================================

export const getNotifications = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const response = await api.get(
        "/notifications",
        {
            params: {
                page,
                limit,
                type: filters.type || "",
                unread:
                    filters.unread
                        ? "true"
                        : "",
            },
        }
    );

    return response.data;
};


// =====================================================
// UNREAD COUNT
// =====================================================

export const getUnreadNotificationCount =
    async () => {

        const response =
            await api.get(
                "/notifications/unread-count"
            );

        return response.data;
    };


// =====================================================
// SINGLE
// =====================================================

export const getNotification =
    async (id) => {

        const response =
            await api.get(
                `/notifications/${id}`
            );

        return response.data;
    };


// =====================================================
// MARK AS READ
// =====================================================

export const markNotificationAsRead =
    async (id) => {

        const response =
            await api.patch(
                `/notifications/${id}/read`
            );

        return response.data;
    };


// =====================================================
// MARK ALL AS READ
// =====================================================

export const markAllNotificationsAsRead =
    async () => {

        const response =
            await api.patch(
                "/notifications/read-all"
            );

        return response.data;
    };


// =====================================================
// DELETE
// =====================================================

export const deleteNotification =
    async (id) => {

        const response =
            await api.delete(
                `/notifications/${id}`
            );

        return response.data;
    };