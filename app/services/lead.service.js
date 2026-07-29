import api from "../lib/api";

const BASE_URL = "/leads";

export const getLeads = (params = {}) =>
    api.get(BASE_URL, { params });

export const getLead = (id) =>
    api.get(`${BASE_URL}/${id}`);

export const createLead = (data) =>
    api.post(BASE_URL, data);

export const updateLead = (id, data) =>
    api.put(`${BASE_URL}/${id}`, data);

export const deleteLead = (id) =>
    api.delete(`${BASE_URL}/${id}`);

export const getDashboard = () =>
    api.get(`${BASE_URL}/dashboard`);

export const getOverdueLeads = () =>
    api.get(`${BASE_URL}/overdue`);

export const assignExecutive = (id, userId) =>
    api.put(`${BASE_URL}/${id}/assign`, { userId });

export const convertLead = (id) =>
    api.put(`${BASE_URL}/${id}/convert`);

export const getActivities = (id) =>
    api.get(`${BASE_URL}/${id}/activity`);

export const getFollowups = (id) =>
    api.get(`${BASE_URL}/${id}/followups`);

export const createFollowup = (id, data) =>
    api.post(`${BASE_URL}/${id}/followup`, data);

export const completeFollowup = (followupId) =>
    api.put(`${BASE_URL}/followup/${followupId}/complete`);

export const getNotes = (id) =>
    api.get(`${BASE_URL}/${id}/notes`);

export const addNote = (id, data) =>
    api.post(`${BASE_URL}/${id}/note`, data);

export const getFiles = (id) =>
    api.get(`${BASE_URL}/${id}/files`);

export const uploadFile = (id, formData) =>
    api.post(`${BASE_URL}/${id}/upload`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });