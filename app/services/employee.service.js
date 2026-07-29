import api from "../lib/api";

export const createEmployee = async (formData) => {
  const res = await api.post("/employees", formData);
  return res.data;
};

export const getEmployees = async (
  page = 1,
  limit = 10,
  filters = {}
) => {

  const params = new URLSearchParams();

  params.append("page", page.toString());
  params.append("limit", limit.toString());

  if (filters.keyword)
    params.append("keyword", filters.keyword);

  if (filters.department)
    params.append("department", filters.department);

  if (filters.branch)
    params.append("branch", filters.branch);

  if (filters.status)
    params.append("status", filters.status);

  if (filters.employeeType)
    params.append("employeeType", filters.employeeType);

  const res = await api.get(
    `/employees?${params.toString()}`
  );

  return res.data;
};

export const deleteEmployee = async (id) => {

  const res = await api.delete(`/employees/${id}`);

  return res.data;
};

export const getEmployee = async (id) => {

  const res = await api.get(`/employees/${id}`);

  return res.data;
};

export const updateEmployee = async (
  id,
  formData
) => {

  const res = await api.put(
    `/employees/${id}`,
    formData
  );

  return res.data;
};
  export const getMyProfile = async () => {
    const res = await api.get("/employees/profile/me");
    return res.data;
};
export const updateMyProfile = async (data) => {

    const formData = new FormData();

    Object.keys(data).forEach((key) => {

        if (key === "preview") return;
        if (key === "documents") return;

        if (key === "profileImage") {

            if (data.profileImage instanceof File) {

                formData.append(
                    "employeeProfile",
                    data.profileImage
                );

            }

        } else {

            formData.append(key, data[key]);

        }

    });

    // 👇 ADD THIS
    for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
    }

    const res = await api.put(
        "/employees/profile/me",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return res.data;
};
export const getDashboard = async () => {

    const res = await api.get(

        "/employees/dashboard"

    );

    return res.data;

};