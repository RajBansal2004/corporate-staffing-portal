import api from "../lib/api";

/*
====================================
Create Job
====================================
*/
export const createJob = async (data) => {
    const res = await api.post("/jobs", data);
    return res.data;
};

/*
====================================
Get Jobs
====================================
*/
export const getJobs = async (params = {}) => {

    const res = await api.get("/jobs", {
        params,
    });

    return res.data;
};

/*
====================================
Get Single Job
====================================
*/
export const getJob = async (id) => {

    const res = await api.get(`/jobs/${id}`);

    return res.data;
};

/*
====================================
Update Job
====================================
*/
export const updateJob = async (id, data) => {

    const res = await api.put(`/jobs/${id}`, data);

    return res.data;
};

/*
====================================
Delete Job
====================================
*/
export const deleteJob = async (id) => {

    const res = await api.delete(`/jobs/${id}`);

    return res.data;
};