import api from "../lib/api";

export const getOffers = async (
    page = 1,
    limit = 10,
    filters = {}
) => {

    const params = new URLSearchParams();

    params.append("page", page);
    params.append("limit", limit);

    if (filters.search)
        params.append("search", filters.search);

    if (filters.status)
        params.append("status", filters.status);

    if (filters.client)
        params.append("client", filters.client);

    const res = await api.get(
        `/offers?${params.toString()}`
    );

    return res.data;
};

export const getOffer = async (id) => {

    const res = await api.get(
        `/offers/${id}`
    );

    return res.data;
};

export const createOffer = async (data) => {

    const res = await api.post(
        "/offers",
        data
    );

    return res.data;
};

export const updateOffer = async (
    id,
    data
) => {

    const res = await api.put(
        `/offers/${id}`,
        data
    );

    return res.data;
};

export const deleteOffer = async (id) => {

    const res = await api.delete(
        `/offers/${id}`
    );

    return res.data;
};

export const uploadOfferLetter = async (
    id,
    file
) => {

    const form = new FormData();

    form.append(
        "offerLetter",
        file
    );

    const res = await api.put(
        `/offers/${id}/upload`,
        form
    );

    return res.data;
};

export const sendOffer = async (id) => {

    const res = await api.put(
        `/offers/${id}/send`
    );

    return res.data;
};

export const expireOffer = async (id) => {

    const res = await api.put(
        `/offers/${id}/expire`
    );

    return res.data;
};

export const dashboard = async () => {

    const res = await api.get(
        "/offers/dashboard"
    );

    return res.data;
};

export const expiringOffers = async () => {

    const res = await api.get(
        "/offers/expiring"
    );

    return res.data;
};

export const acceptOffer = async (id) => {
    const res = await api.put(`/offers/${id}/accept`);
    return res.data;
};

export const rejectOffer = async (id, data) => {
    const res = await api.put(`/offers/${id}/reject`, data);
    return res.data;
};