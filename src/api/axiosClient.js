import axios from "axios";

// Single shared axios instance so base URL / interceptors are configured once
// and reused by every feature's API module (documentsApi, rulesApi, etc).
const axiosClient = axios.create({
  baseURL: "/api/v1",
  headers: {
    Accept: "application/json",
  },
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail || error.message || "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
