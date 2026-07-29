import api from "../lib/api";

/*
====================================
Create Agreement
POST /clients/:clientId/agreement
====================================
*/

export const createAgreement = async (
  clientId,
  data
) => {

  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {

    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {

      formData.append(key, value);

    }

  });

  const res = await api.post(

    `/clients/${clientId}/agreement`,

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
====================================
Get Agreements
GET /clients/:clientId/agreement
====================================
*/

export const getAgreements = async (
  clientId
) => {

  const res = await api.get(

    `/clients/${clientId}/agreement`

  );

  return res.data;

};

/*
====================================
Renew Agreement
PUT /clients/agreement/:id/renew
====================================
*/

export const renewAgreement = async (
  id,
  data
) => {

  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {

    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {

      formData.append(key, value);

    }

  });

  const res = await api.put(

    `/clients/agreement/${id}/renew`,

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
====================================
Expiring Agreements
GET /clients/agreements/expiring
====================================
*/

export const getExpiringAgreements =
  async () => {

    const res = await api.get(

      "/clients/agreements/expiring"

    );

    return res.data;

  };