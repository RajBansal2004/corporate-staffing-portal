import api from "./api";

export const getAttendanceDashboard = async () => {
  const { data } = await api.get("/attendance/dashboard");
  return data;
};

export const getAttendance = async ({
  page = 1,
  limit = 20,
  employee = "",
  client = "",
  site = "",
  status = "",
  date = "",
}) => {
  const { data } = await api.get("/attendance", {
    params: {
      page,
      limit,
      employee,
      client,
      site,
      status,
      date,
    },
  });

  return data;
};

export const getAttendanceById = async (id) => {
  const { data } = await api.get(`/attendance/${id}`);
  return data;
};

export const markAttendance = async (payload) => {
  const { data } = await api.post("/attendance", payload);
  return data;
};

export const manualAttendance = async (payload) => {
  const { data } = await api.post("/attendance/manual", payload);
  return data;
};


export const checkOutAttendance = async (id) => {
  const { data } = await api.put(`/attendance/${id}/checkout`);
  return data;
};


export const approveAttendance = async (id) => {
  const { data } = await api.put(`/attendance/${id}/approve`);
  return data;
};

export const deleteAttendance = async (id) => {
  const { data } = await api.delete(`/attendance/${id}`);
  return data;
};

export const getTodayAttendance = async () => {
  const { data } = await api.get("/attendance/today");
  return data;
};

export const getMonthlyAttendance = async (
  month,
  year
) => {
  const { data } = await api.get("/attendance/monthly", {
    params: {
      month,
      year,
    },
  });

  return data;
};

export const getLateReport = async () => {
  const { data } = await api.get("/attendance/late-report");
  return data;
};

export const getOvertimeReport = async () => {
  const { data } = await api.get("/attendance/overtime-report");
  return data;
};