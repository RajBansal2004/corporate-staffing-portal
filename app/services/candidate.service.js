import api from "../lib/api";

/* ==========================================
   Admin APIs
========================================== */

export const createCandidate = async (data) => {

    const res = await api.post(
        "/candidates",
        data
    );

    return res.data;

};

export const getCandidates = async (

    page = 1,

    limit = 10,

    filters = {}

) => {

    const params = new URLSearchParams();

    params.append("page", page);

    params.append("limit", limit);

    if (filters.keyword) {

        params.append(
            "keyword",
            filters.keyword
        );

    }

    if (filters.status) {

        params.append(
            "status",
            filters.status
        );

    }

    const res = await api.get(

        `/candidates?${params.toString()}`

    );

    return res.data;

};

export const searchCandidate = async (

    keyword

) => {

    const res = await api.get(

        `/candidates/search?keyword=${keyword}`

    );

    return res.data;

};

export const getCandidate = async (id) => {

    const res = await api.get(

        `/candidates/${id}`

    );

    return res.data;

};

export const updateCandidate = async (

    id,

    data

) => {

    const res = await api.put(

        `/candidates/${id}`,

        data

    );

    return res.data;

};

export const deleteCandidate = async (

    id

) => {

    const res = await api.delete(

        `/candidates/${id}`

    );

    return res.data;

};

/* ==========================================
   Candidate Portal APIs
========================================== */

export const getMyProfile = async () => {

    const res = await api.get(

        "/candidates/profile/me"

    );

    return res.data;

};

export const updateMyProfile = async (

    data

) => {

    const res = await api.put(

        "/candidates/profile/update",

        data

    );

    return res.data;

};

export const changePassword = async (

    data

) => {

    const res = await api.put(

        "/candidates/change-password",

        data

    );

    return res.data;

};

export const uploadResume = async (

    formData

) => {

    const res = await api.post(

        "/candidates/upload-resume",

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

export const uploadProfileImage = async (

    formData

) => {

    const res = await api.post(

        "/candidates/upload-profile",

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

export const getDashboard = async () => {

    const res = await api.get(

        "/candidates/dashboard/me"

    );

    return res.data;

};

export const getMyApplications = async () => {

    const res = await api.get(

        "/candidates/applications"

    );

    return res.data;

};

export const getApplicationStatus = async (

    id

) => {

    const res = await api.get(

        `/candidates/application/${id}`

    );

    return res.data;

};
export const registerCandidate = async (data) => {

    const res = await api.post(
        "/candidates/register",
        data
    );

    return res.data;

};