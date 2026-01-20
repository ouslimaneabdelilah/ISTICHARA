import { AuthService } from "./auth.service";

export const HuissierService = {
  getAll: async () => {
    const response = await AuthService.api.get("/huissiers");
    return response.data;
  },
  getById: async (id) => {
    const response = await AuthService.api.get(`/huissiers/${id}`);
    return response.data;
  },
  create: async (data) => {
    return await AuthService.api.post("/huissiers", data);
  },
  update: async (id, data) => {
    return await AuthService.api.put(`/huissiers/${id}`, data);
  },
  delete: async (id) => {
    return await AuthService.api.delete(`/huissiers/${id}`);
  }
};
