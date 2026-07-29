import api from "../lib/api";

export const getEmployeeReport = async (params) => {

    const { data } = await api.get("/reports/employees", {
        params
    });

    return data;
};

export const getEmployeeReportFilters = async () => {

    const { data } = await api.get("/reports/employee-filters");

    return data;
};

export const exportEmployeeReport = async (params = {}) => {

    const response = await api.get(
        "/reports/employees/export",
        {
            params,
            responseType: "blob",
        }
    );

    return response.data;
};
export const getAttendanceReport = async (params) => {

    const { data } = await api.get(
        "/reports/attendance",
        {
            params
        }
    );

    return data;

};
export const exportAttendanceReport = async (params = {}) => {

    const response = await api.get(
        "/reports/attendance/export",
        {
            params,
            responseType: "blob",
        }
    );

    return response.data;
};

export const getAttendanceReportFilters = async () => {

    const { data } = await api.get(
        "/reports/attendance-filters"
    );

    return data;

};

export const getLeaveReport = async (params) => {

    const { data } = await api.get(
        "/reports/leaves",
        {
            params
        }
    );

    return data;

};

export const getLeaveReportFilters = async () => {

    const { data } = await api.get(
        "/reports/leave-filters"
    );

    return data;

};

export const exportLeaveReport = async (params = {}) => {

    const response = await api.get(
        "/reports/leaves/export",
        {
            params,
            responseType: "blob",
        }
    );

    return response.data;

};
export const getPayrollReport = async (params = {}) => {

    const response = await api.get(
        "/reports/payroll",
        {
            params
        }
    );

    return response.data;

};

export const getPayrollReportFilters = async () => {

    const response = await api.get(
        "/reports/payroll-filters"
    );

    return response.data;

};

export const exportPayrollReport = async (params = {}) => {

    const response = await api.get(
        "/reports/payroll/export",
        {
            params,
            responseType: "blob"
        }
    );

    return response.data;

};