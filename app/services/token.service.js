const ACCESS_TOKEN = "accessToken";
const REFRESH_TOKEN = "refreshToken";

export const getAccessToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN);
};

export const getRefreshToken = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN);
};

export const setTokens = (accessToken, refreshToken) => {
  if (typeof window === "undefined") return;

  localStorage.setItem(ACCESS_TOKEN, accessToken);

  if (refreshToken) {
    localStorage.setItem(
      REFRESH_TOKEN,
      refreshToken
    );
  }

  document.cookie = `accessToken=${accessToken}; Path=/; SameSite=Lax`;
};

export const clearTokens = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(ACCESS_TOKEN);
  localStorage.removeItem(REFRESH_TOKEN);

  document.cookie =
    "accessToken=; Path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
};