import api from "../lib/api";

export const createSite = async (data) => {

  const res = await api.post(
    "/client-sites",
    data
  );

  return res.data;

};

export const getSites = async (

  page = 1,

  limit = 10,

  filters = {}

) => {

  const params = new URLSearchParams();

  params.append("page", page);

  params.append("limit", limit);

  if (filters.client) {

    params.append(
      "client",
      filters.client
    );

  }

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

    `/client-sites?${params.toString()}`

  );

  return res.data;

};

export const getSite = async (id) => {

  const res = await api.get(
    `/client-sites/${id}`
  );

  return res.data;

};

export const updateSite = async (
  id,
  data
) => {

  const res = await api.put(
    `/client-sites/${id}`,
    data
  );

  return res.data;

};


export const deleteSite = async (id) => {

  const res = await api.delete(
    `/client-sites/${id}`
  );

  return res.data;

};