import api from "../lib/api";

/*
=============================
Create Contact
=============================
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
=============================
Get Contacts
=============================
*/

export const getContacts = async (
  clientId
) => {

  const res = await api.get(

    `/clients/${clientId}/contact`

  );

  return res.data;

};

/*
=============================
Update Contact
=============================
*/

export const updateContact = async (

  id,

  data

) => {

  const res = await api.put(

    `/contacts/${id}`,

    data

  );

  return res.data;

};

/*
=============================
Delete Contact
=============================
*/

export const deleteContact = async (
  id
) => {

  const res = await api.delete(

    `/contacts/${id}`

  );

  return res.data;

};