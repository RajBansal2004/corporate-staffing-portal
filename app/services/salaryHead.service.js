import api from "./api";

const BASE_URL = "/salary-heads";

export const getSalaryHeads = async (params = {}) => {
    const res = await api.get(BASE_URL, { params });
    return res.data;
};

export const createSalaryHead = async (data) => {
    const res = await api.post(BASE_URL, data);
    return res.data;
};

export const updateSalaryHead = async (id, data) => {
    const res = await api.put(`${BASE_URL}/${id}`, data);
    return res.data;
};

export const deleteSalaryHead = async (id) => {
    const res = await api.delete(`${BASE_URL}/${id}`);
    return res.data;
};

export const getSalaryHead = async (id) => {
    const res = await api.get(`${BASE_URL}/${id}`);
    return res.data;
};