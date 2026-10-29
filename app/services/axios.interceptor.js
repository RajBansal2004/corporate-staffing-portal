import api from "./api";

import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "./token.service";

import { refreshAPI } from "./auth.service";

let isRefreshing = false;

let failedQueue = [];

const processQueue = (
  error,
  token = null
) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

/*
-------------------------
Request
-------------------------
*/

api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

/*
-------------------------
Response
-------------------------
*/

api.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest =
      error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {

      if (isRefreshing) {

        return new Promise(
          (resolve, reject) => {

            failedQueue.push({
              resolve,
              reject,
            });

          }
        ).then((token) => {

          originalRequest.headers.Authorization =
            `Bearer ${token}`;

          return api(originalRequest);

        });

      }

      originalRequest._retry = true;

      isRefreshing = true;

      try {

        const refreshToken =
          getRefreshToken();

        if (!refreshToken) {
          throw new Error();
        }

        const response =
          await refreshAPI(refreshToken);

        const newAccess =
          response.data.accessToken;

        const newRefresh =
          response.data.refreshToken;

        setTokens(
          newAccess,
          newRefresh
        );

        processQueue(
          null,
          newAccess
        );

        originalRequest.headers.Authorization =
          `Bearer ${newAccess}`;

        return api(originalRequest);

      } catch (err) {

        processQueue(err);

        // clearTokens();

        // window.location.href =
        //   "/login";

        // return Promise.reject(err);

        clearTokens();

        const pathname = window.location.pathname;

        if (pathname.startsWith("/admin")) {
          window.location.href = "/admin/login";
        } else if (pathname.startsWith("/employee")) {
          window.location.href = "/employee/login";
        } else if (pathname.startsWith("/candidate")) {
          window.location.href = "/candidate/login";
        } else {
          // Public pages ko login par redirect mat karo.
          // Protected non-role routes ke liye redirect yahan
          // tabhi add karo jab unka correct login route decide ho.
        }

        return Promise.reject(err);

      } finally {

        isRefreshing = false;

      }

    }

    return Promise.reject(error);

  }
);

export default api;