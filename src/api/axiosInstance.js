import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://zomato-clone-api-5e4m.onrender.com/api",
});

axiosInstance.interceptors.request.use(
  (config) => {
    const raw = localStorage.getItem("persist:root");
    const rootState = raw ? JSON.parse(raw) : null;
    // Check both "userAuth" (new key) and "auth" (old key) for backward compatibility
    const authRaw = rootState?.userAuth || rootState?.auth;
    const parsedUser = authRaw ? JSON.parse(authRaw) : null;
    const token = parsedUser?.partner?.token || parsedUser?.user?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Something went wrong";
    if (error.response?.status === 401) {
      localStorage.removeItem("persist:root");
      window.location.href = "/";
    }
    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;
