// api.js  (or whatever your file name is)
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

// ------- TOKEN HELPERS -------
export function setAccessToken(token) {
  localStorage.setItem("accessToken", token);
}

export function getAccessToken() {
  return localStorage.getItem("accessToken");
}

export function clearAccessToken() {
  localStorage.removeItem("accessToken");
}

// ------- AXIOS INSTANCE -------
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // VERY IMPORTANT for refreshToken cookie
  headers: { "Content-Type": "application/json" },
});

// Attach access token to every request
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto refresh on 401 and retry original request
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshRes = await api.post("/refereshToken"); // cookie sent automatically
        const newAccess = refreshRes.data.accessToken;

        setAccessToken(newAccess);
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest); // retry
      } catch (err) {
        clearAccessToken(); // refresh failed -> full logout on frontend
        throw err;
      }
    }

    throw error;
  }
);

// ------- INVOKE API FUNCTION -------
export async function invokeApi(endpoint, method = "GET", body = null) {
  try {
    const config = { url: endpoint, method: method.toUpperCase() };
    if (["POST", "PUT", "PATCH"].includes(method.toUpperCase()) && body) {
      config.data = body;
    }
    const response = await api(config);
    return response.data;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
}

export default api;
