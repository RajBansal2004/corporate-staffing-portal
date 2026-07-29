import api from "./api";

// Today
export const getTodayAttendance = async () => {
  const { data } = await api.get("/attendance/me/today");
  return data;
};

// History
export const getAttendanceHistory = async (
    page = 1,
    limit = 10
) => {

    const { data } = await api.get(
        "/attendance/me/history",
        {
            params: {
                page,
                limit
            }
        }
    );

    return data;
};

// Check In
export const employeeCheckIn = async (payload) => {
  const { data } = await api.post(
    "/attendance/me/checkin",
    payload
  );

  return data;
};

// Check Out
export const employeeCheckOut = async (payload) => {
  const { data } = await api.put(
    "/attendance/me/checkout",
    payload
  );

  return data;
};

// Monthly
export const employeeMonthlyAttendance = async (
  month,
  year
) => {
  const { data } = await api.get(
    "/attendance/me/monthly",
    {
      params: { month, year },
    }
  );

  return data;
};