import api from "../lib/api";

/*
=====================================
Create Client
POST /clients
=====================================
*/

export const createClient = async (
  formData
) => {

  const res = await api.post(

    "/clients",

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

/*
=====================================
Get Clients
GET /clients
=====================================
*/

export const getClients = async (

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

  if (filters.city) {

    params.append(
      "city",
      filters.city
    );

  }

  const res = await api.get(

    `/clients?${params.toString()}`

  );

  return res.data;

};

/*
=====================================
Get Single Client
GET /clients/:id
=====================================
*/

export const getClient = async (
  id
) => {

  const res = await api.get(

    `/clients/${id}`

  );

  return res.data;

};

/*
=====================================
Update Client
PUT /clients/:id
=====================================
*/

export const updateClient = async (

  id,

  formData

) => {

  const res = await api.put(

    `/clients/${id}`,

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

/*
=====================================
Delete Client
DELETE /clients/:id
=====================================
*/

export const deleteClient = async (
  id
) => {

  const res = await api.delete(

    `/clients/${id}`

  );

  return res.data;

};