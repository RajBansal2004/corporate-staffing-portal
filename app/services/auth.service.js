import api from "./api";

export const loginAPI = (data) => {
  return api.post("/auth/login", data);
};
export const candidateLoginAPI = (data) => {
  return api.post("/auth/candidate/login", data);
};
export const meAPI = () => {
  return api.get("/auth/me");
};

export const refreshAPI = (refreshToken) => {
  return api.post("/auth/refresh-token", {
    refreshToken,
  });
};

export const logoutAPI = () => {
  return api.post("/auth/logout");
};

export const forgotPasswordAPI = (email) => {
  return api.post("/auth/forgot-password", {
    email,
  });
};

export const resetPasswordAPI = (data) => {
  return api.post("/auth/reset-password", data);
};

