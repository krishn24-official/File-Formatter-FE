import axiosClient from "./axiosClient";

// All raw HTTP calls related to documents/jobs live here. Thunks call these
// functions; components never call axios directly.
export const documentsApi = {
  upload: async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await axiosClient.post("/documents/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },

  getJob: async (jobId) => {
    const { data } = await axiosClient.get(`/documents/${jobId}`);
    return data;
  },

  listJobs: async () => {
    const { data } = await axiosClient.get("/documents");
    return data;
  },

  analyze: async (jobId, rules) => {
    const { data } = await axiosClient.post(`/documents/${jobId}/analyze`, rules);
    return data;
  },

  getReport: async (jobId) => {
    const { data } = await axiosClient.get(`/documents/${jobId}/report`);
    return data;
  },

  autofix: async (jobId, rules, fixTypes = null) => {
    const { data } = await axiosClient.post(`/documents/${jobId}/autofix`, {
      rules,
      fix_types: fixTypes,
    });
    return data;
  },

  downloadUrl: (jobId) => `/api/v1/documents/${jobId}/download`,
};
