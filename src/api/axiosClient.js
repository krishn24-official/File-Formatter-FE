import axios from "axios";

// Single shared axios instance so base URL / interceptors are configured once
// and reused by every feature's API module (documentsApi, rulesApi, etc).
const axiosClient = axios.create({
  baseURL: "/api/v1",
  headers: {
    Accept: "application/json",
  },
});

// Turns any failed request into one human-readable sentence.
export function extractErrorMessage(error) {
  const detail = error.response?.data?.detail;

  // FastAPI validation errors (422) arrive as an array:
  // [{ loc: ["body", "margins", "top_inch"], msg: "Input should be a valid number" }, ...]
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        const field = (item.loc || []).filter((part) => part !== "body").join(".");
        return field ? `${field}: ${item.msg}` : item.msg;
      })
      .join("; ");
  }
  if (typeof detail === "string" && detail) return detail;
  if (error.response) return `Request failed (HTTP ${error.response.status}). Please try again.`;
  if (error.request) return "Could not reach the server. Is the backend running?";
  return error.message || "Something went wrong. Please try again.";
}

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(new Error(extractErrorMessage(error)))
);

export default axiosClient;
