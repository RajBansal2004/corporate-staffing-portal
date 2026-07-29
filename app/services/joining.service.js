import api from "../lib/api";

export const getJoinings = async (

    page = 1,

    limit = 10,

    filters = {}

) => {

    const params = new URLSearchParams();

    params.append("page", page);

    params.append("limit", limit);

    if (filters.search) {

        params.append("search", filters.search);

    }

    if (filters.status) {

        params.append("status", filters.status);

    }

    const res = await api.get(

        `/joinings?${params.toString()}`

    );

    return res.data;

};

export const getJoining = async (id) => {

    const res = await api.get(

        `/joinings/${id}`

    );

    return res.data;

};

export const createJoining = async (data) => {

    const res = await api.post(

        "/joinings",

        data

    );

    return res.data;

};

export const approveJoining = async (id) => {

    const res = await api.put(

        `/joinings/${id}/approve`

    );

    return res.data;

};

export const uploadJoiningDocument = async (

    id,

    formData

) => {

    const res = await api.post(

        `/joinings/${id}/upload`,

        formData,

        {

            headers: {

                "Content-Type":

                    "multipart/form-data",

            },

        }

    );

    return res.data;

};

export const verifyJoiningDocument = async (

    joiningId,

    documentId

) => {

    const res = await api.put(

        `/joinings/${joiningId}/document/${documentId}/verify`

    );

    return res.data;

};

export const deleteJoining = async (id) => {

    const res = await api.delete(

        `/joinings/${id}`

    );

    return res.data;

};

export const getJoiningDashboard = async () => {

    const res = await api.get(

        "/joinings/dashboard"

    );

    return res.data;

};

export const getPendingJoinings = async () => {

    const res = await api.get(

        "/joinings/pending"

    );

    return res.data;

};

export const getTodayJoinings = async () => {

    const res = await api.get(

        "/joinings/today"

    );

    return res.data;

};

export const getPendingKYC = async () => {

    const res = await api.get(

        "/joinings/pending-kyc"

    );

    return res.data;

};

export const getJoiningReport = async () => {

    const res = await api.get(

        "/joinings/reports/all"

    );

    return res.data;

};