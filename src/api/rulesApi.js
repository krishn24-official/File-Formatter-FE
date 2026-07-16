import axiosClient from "./axiosClient";

export const rulesApi = {
  listTemplates: async () => {
    const { data } = await axiosClient.get("/rule-templates");
    return data;
  },

  createTemplate: async (payload) => {
    const { data } = await axiosClient.post("/rule-templates", payload);
    return data;
  },
};
