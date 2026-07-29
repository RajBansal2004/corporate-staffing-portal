import api from "../lib/api";

/*
==============================
Get Contacts
==============================
*/

export const getContacts = async (clientId) => {
  const res = await api.get(
    `/clients/${clientId}/contact`
  );

  return res.data;
};

/*
==============================
Create Contact
==============================
*/

export const createContact = async (
  clientId,
  data
) => {
  const res = await api.post(
    `/clients/${clientId}/contact`,
    data
  );

  return res.data;
};

/*
==============================
Update Contact
==============================
*/

export const updateContact = async (
  id,
  data
) => {
  const res = await api.put(
    `/clients/contact/${id}`,
    data
  );

  return res.data;
};

/*
==============================
Delete Contact
==============================
*/

export const deleteContact = async (
  id
) => {
  const res = await api.delete(
    `/clients/contact/${id}`
  );

  return res.data;
};