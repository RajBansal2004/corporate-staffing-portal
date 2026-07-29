import api from "../lib/api";

export const getInterviews = async (

  page = 1,

  limit = 10,

  filters = {}

) => {

  const params = new URLSearchParams();

  params.append("page", page);

  params.append("limit", limit);

  if (filters.search) {

    params.append("search", filters.search);

  }

  if (filters.status) {

    params.append("status", filters.status);

  }

  if (filters.interviewer) {

    params.append("interviewer", filters.interviewer);

  }

  if (filters.type) {

    params.append("type", filters.type);

  }

  const res = await api.get(

    `/interviews?${params.toString()}`

  );

  return res.data;

};


export const getInterview = async (id) => {

  const res = await api.get(

    `/interviews/${id}`

  );

  return res.data;

};
export const rescheduleInterview = async (

  id,

  data

) => {

  const res = await api.put(

    `/interviews/${id}/reschedule`,

    data

  );

  return res.data;

};
export const getMyInterviews = getInterviews;

export const getMyInterview = getInterview;

export const completeInterview = async (

  id,

  data

) => {

  const res = await api.put(

    `/interviews/${id}/complete`,

    data

  );

  return res.data;

};


export const scheduleNextRound = async (

  id,

  data

) => {

  const res = await api.post(

    `/interviews/${id}/next-round`,

    data

  );

  return res.data;

};

export const selectCandidate = async (

  id

) => {

  const res = await api.put(

    `/interviews/${id}/select`

  );

  return res.data;

};

export const rejectCandidate = async (

  id,

  data

) => {

  const res = await api.put(

    `/interviews/${id}/reject`,

    data

  );

  return res.data;

};

export const cancelInterview = async (

  id,

  data

) => {

  const res = await api.put(

    `/interviews/${id}/cancel`,

    data

  );

  return res.data;

};

export const getTodayInterviews = async () => {

  const res = await api.get(

    "/interviews/today/list"

  );

  return res.data;

};


export const getInterviewDashboard = async () => {

  const res = await api.get(

    "/interviews/dashboard"

  );

  return res.data;

};