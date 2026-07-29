import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  attendance: [],
  dashboard: null,
  selectedAttendance: null,

  loading: false,
  submitting: false,

  page: 1,
  total: 0,
  totalPages: 1,

  filters: {
    employee: "",
    client: "",
    site: "",
    status: "",
    date: "",
  },
};

const attendanceSlice = createSlice({
  name: "attendance",

  initialState,

  reducers: {
    setLoading(state, action) {
      state.loading = action.payload;
    },

    setSubmitting(state, action) {
      state.submitting = action.payload;
    },

    setAttendance(state, action) {
      state.attendance = action.payload.data;
      state.page = action.payload.page;
      state.total = action.payload.total;
      state.totalPages = action.payload.totalPages;
    },

    setDashboard(state, action) {
      state.dashboard = action.payload;
    },

    setSelectedAttendance(state, action) {
      state.selectedAttendance = action.payload;
    },

    setFilters(state, action) {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },

    clearFilters(state) {
      state.filters = initialState.filters;
    },

    clearAttendance(state) {
      state.attendance = [];
      state.selectedAttendance = null;
    },
  },
});

export const {
  setLoading,
  setSubmitting,
  setAttendance,
  setDashboard,
  setSelectedAttendance,
  setFilters,
  clearFilters,
  clearAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;