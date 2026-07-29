import api from "../lib/api";


export const createDeployment = async (data) => {

    console.log("Is FormData:", data instanceof FormData);

    for (const pair of data.entries()) {
        console.log(pair[0], pair[1]);
    }

    const res = await api.post(
        "/deployments",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return res.data;
};

export const getDeployments = async (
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

  if (filters.client) {
    params.append("client", filters.client);
  }

  if (filters.site) {
    params.append("site", filters.site);
  }

  if (filters.status) {
    params.append("status", filters.status);
  }

  const res = await api.get(
    `/deployments?${params.toString()}`
  );

  return res.data;
};


export const getDeployment = async (id) => {
  const res = await api.get(
    `/deployments/${id}`
  );

  return res.data;
};


export const getDeploymentDashboard =
  async () => {
    const res = await api.get(
      "/deployments/dashboard"
    );

    return res.data;
  };


export const getActiveDeployments =
  async () => {
    const res = await api.get(
      "/deployments/active"
    );

    return res.data;
  };


export const getExpiringDeployments =
  async () => {
    const res = await api.get(
      "/deployments/expiring"
    );

    return res.data;
  };


export const getDeploymentReport =
  async () => {
    const res = await api.get(
      "/deployments/reports"
    );

    return res.data;
  };


export const transferDeployment =
  async (id, data) => {
    const res = await api.put(
      `/deployments/${id}/transfer`,
      data
    );

    return res.data;
  };


export const relieveDeployment =
  async (id, data = {}) => {
    const res = await api.put(
      `/deployments/${id}/relieve`,
      data
    );

    return res.data;
  };


export const completeDeployment =
  async (id) => {
    const res = await api.put(
      `/deployments/${id}/complete`
    );

    return res.data;
  };


export const deleteDeployment =
  async (id) => {
    const res = await api.delete(
      `/deployments/${id}`
    );

    return res.data;
  };

export const updateDeployment = async (

    id,

    data

) => {

    const res = await api.put(

        `/deployments/${id}`,

        data,

        {

            headers: {

                "Content-Type": "multipart/form-data",

            },

        }

    );

    return res.data;

};