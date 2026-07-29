import api from "./api";

/*
|--------------------------------------------------------------------------
| Employee Salary
|--------------------------------------------------------------------------
*/

export const getEmployeeSalaryList = async (params = {}) => {
  const { data } = await api.get("/employee-salary", {
    params,
  });

  return data;
};

export const getEmployeeSalary = async (employeeId) => {
  const { data } = await api.get(
    `/employee-salary/employee/${employeeId}`
  );

  return data;
};

export const assignEmployeeSalary = async (payload) => {
  const { data } = await api.post(
    "/employee-salary/assign",
    payload
  );

  return data;
};

export const reviseEmployeeSalary = async (salaryId, payload) => {
  const { data } = await api.put(
    `/employee-salary/${salaryId}/revise`,
    payload
  );

  return data;
};

export const getSalaryStructures = async () => {
  const { data } = await api.get(
    "/employee-salary/salary-structures"
  );

  return data;
};

export const getSalaryRevisionHistory = async (employeeId) => {
  const { data } = await api.get(
    `/employee-salary/employee/${employeeId}/history`
  );

  return data;
};

/*
|--------------------------------------------------------------------------
| Employees
|--------------------------------------------------------------------------
*/

export const getEmployees = async () => {
  const { data } = await api.get("/employees", {
    params: {
      page: 1,
      limit: 500,
      status: "Active",
    },
  });

  return data;
};