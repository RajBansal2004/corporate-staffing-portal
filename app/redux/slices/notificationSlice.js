import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

// =====================================================
// GET UNREAD COUNT
// =====================================================

export const fetchUnreadNotificationCount =
    createAsyncThunk(
        "notification/fetchUnreadCount",
        async (_, { rejectWithValue }) => {

            try {

                const response =
                    await api.get(
                        "/notifications/unread-count"
                    );

                return (
                    response.data?.data?.count || 0
                );

            } catch (error) {

                return rejectWithValue(
                    error.response?.data?.message ||
                    "Unable to load notification count."
                );

            }

        }
    );


// =====================================================
// GET NOTIFICATIONS
// =====================================================

export const fetchNotifications =
    createAsyncThunk(
        "notification/fetchNotifications",
        async (
            {
                page = 1,
                limit = 10,
                type = "",
                unread = false,
            } = {},
            { rejectWithValue }
        ) => {

            try {

                const response =
                    await api.get(
                        "/notifications",
                        {
                            params: {
                                page,
                                limit,
                                type,
                                unread: unread
                                    ? "true"
                                    : "",
                            },
                        }
                    );

                return response.data;

            } catch (error) {

                return rejectWithValue(
                    error.response?.data?.message ||
                    "Unable to load notifications."
                );

            }

        }
    );


// =====================================================
// MARK AS READ
// =====================================================

export const markNotificationAsRead =
    createAsyncThunk(
        "notification/markAsRead",
        async (id, { rejectWithValue }) => {

            try {

                const response =
                    await api.patch(
                        `/notifications/${id}/read`
                    );

                return response.data;

            } catch (error) {

                return rejectWithValue(
                    error.response?.data?.message ||
                    "Unable to mark notification as read."
                );

            }

        }
    );


// =====================================================
// MARK ALL AS READ
// =====================================================

export const markAllNotificationsAsRead =
    createAsyncThunk(
        "notification/markAllAsRead",
        async (_, { rejectWithValue }) => {

            try {

                const response =
                    await api.patch(
                        "/notifications/read-all"
                    );

                return response.data;

            } catch (error) {

                return rejectWithValue(
                    error.response?.data?.message ||
                    "Unable to mark notifications as read."
                );

            }

        }
    );


// =====================================================
// DELETE NOTIFICATION
// =====================================================

export const deleteNotification =
    createAsyncThunk(
        "notification/deleteNotification",
        async (id, { rejectWithValue }) => {

            try {

                await api.delete(
                    `/notifications/${id}`
                );

                return id;

            } catch (error) {

                return rejectWithValue(
                    error.response?.data?.message ||
                    "Unable to delete notification."
                );

            }

        }
    );


// =====================================================
// INITIAL STATE
// =====================================================

const initialState = {

    notifications: [],

    unreadCount: 0,

    total: 0,

    page: 1,

    totalPages: 1,

    loading: false,

    countLoading: false,

    error: null,

};


// =====================================================
// SLICE
// =====================================================

const notificationSlice = createSlice({

    name: "notification",

    initialState,

    reducers: {

        // ---------------------------------------------
        // Clear notifications
        // ---------------------------------------------

        clearNotifications: (state) => {

            state.notifications = [];

            state.total = 0;

            state.page = 1;

            state.totalPages = 1;

        },

        // ---------------------------------------------
        // Reset error
        // ---------------------------------------------

        clearNotificationError: (state) => {

            state.error = null;

        },

        // ---------------------------------------------
        // Set unread count manually
        // ---------------------------------------------

        setUnreadCount: (state, action) => {

            state.unreadCount =
                Number(action.payload) || 0;

        },

    },

    extraReducers: (builder) => {

        // =================================================
        // UNREAD COUNT
        // =================================================

        builder

            .addCase(
                fetchUnreadNotificationCount.pending,
                (state) => {

                    state.countLoading = true;

                }
            )

            .addCase(
                fetchUnreadNotificationCount.fulfilled,
                (state, action) => {

                    state.countLoading = false;

                    state.unreadCount =
                        Number(action.payload) || 0;

                }
            )

            .addCase(
                fetchUnreadNotificationCount.rejected,
                (state, action) => {

                    state.countLoading = false;

                    state.error =
                        action.payload ||
                        "Unable to load notification count.";

                }
            );


        // =================================================
        // NOTIFICATIONS
        // =================================================

        builder

            .addCase(
                fetchNotifications.pending,
                (state) => {

                    state.loading = true;

                    state.error = null;

                }
            )

            .addCase(
                fetchNotifications.fulfilled,
                (state, action) => {

                    state.loading = false;

                    state.notifications =
                        action.payload?.data || [];

                    state.total =
                        action.payload?.total || 0;

                    state.page =
                        action.payload?.page || 1;

                    state.totalPages =
                        action.payload?.totalPages || 1;

                }
            )

            .addCase(
                fetchNotifications.rejected,
                (state, action) => {

                    state.loading = false;

                    state.error =
                        action.payload ||
                        "Unable to load notifications.";

                }
            );


        // =================================================
        // MARK AS READ
        // =================================================

        builder

            .addCase(
                markNotificationAsRead.fulfilled,
                (state, action) => {

                    const updated =
                        action.payload?.data;

                    if (!updated) return;

                    const index =
                        state.notifications.findIndex(
                            (item) =>
                                item._id ===
                                updated._id
                        );

                    if (index !== -1) {

                        state.notifications[index] =
                            updated;

                    }

                    if (
                        !updated.isRead &&
                        state.unreadCount > 0
                    ) {

                        state.unreadCount -= 1;

                    }

                }
            );


        // =================================================
        // MARK ALL AS READ
        // =================================================

        builder

            .addCase(
                markAllNotificationsAsRead.fulfilled,
                (state) => {

                    state.notifications =
                        state.notifications.map(
                            (notification) => ({

                                ...notification,

                                isRead: true,

                                readAt:
                                    notification.readAt ||
                                    new Date().toISOString(),

                            })
                        );

                    state.unreadCount = 0;

                }
            );


        // =================================================
        // DELETE
        // =================================================

        builder

            .addCase(
                deleteNotification.fulfilled,
                (state, action) => {

                    const id =
                        action.payload;

                    const deleted =
                        state.notifications.find(
                            (notification) =>
                                notification._id === id
                        );

                    state.notifications =
                        state.notifications.filter(
                            (notification) =>
                                notification._id !== id
                        );

                    state.total =
                        Math.max(
                            0,
                            state.total - 1
                        );

                    if (
                        deleted &&
                        !deleted.isRead &&
                        state.unreadCount > 0
                    ) {

                        state.unreadCount -= 1;

                    }

                }
            );

    },

});


// =====================================================
// ACTIONS
// =====================================================

export const {
    clearNotifications,
    clearNotificationError,
    setUnreadCount,
} =
    notificationSlice.actions;


// =====================================================
// SELECTORS
// =====================================================

export const selectNotifications =
    (state) =>
        state.notification?.notifications || [];

export const selectUnreadCount =
    (state) =>
        state.notification?.unreadCount || 0;

export const selectNotificationLoading =
    (state) =>
        state.notification?.loading || false;


// =====================================================
// EXPORT
// =====================================================

export default notificationSlice.reducer;