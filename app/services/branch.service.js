import api from "../lib/api";

/* =========================
   Create
========================= */

export const createBranch = async (data) => {

    const res = await api.post(
        "/branches",
        data
    );

    return res.data;

};

/* =========================
   List
========================= */

export const getBranches = async (

    page = 1,

    limit = 10,

    filters = {}

) => {

    const params = new URLSearchParams();

    params.append("page", page);

    params.append("limit", limit);

    if (filters.search) {

        params.append(
            "search",
            filters.search
        );

    }

    if (filters.status) {

        params.append(
            "status",
            filters.status
        );

    }

    const res = await api.get(

        `/branches?${params.toString()}`

    );

    return res.data;

};

/* =========================
   Dashboard
========================= */

export const getBranchDashboard =
async () => {

    const res = await api.get(
        "/branches/dashboard"
    );

    return res.data;

};

/* =========================
   Single
========================= */

export const getBranch =
async (id) => {

    const res = await api.get(
        `/branches/${id}`
    );

    return res.data;

};

/* =========================
   Update
========================= */

export const updateBranch =
async (id, data) => {

    const res = await api.put(

        `/branches/${id}`,

        data

    );

    return res.data;

};

/* =========================
   Delete
========================= */

export const deleteBranch =
async (id) => {

    const res = await api.delete(
        `/branches/${id}`
    );

    return res.data;

};