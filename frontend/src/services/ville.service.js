import { AuthService } from "./auth.service";

export const VilleService = {
  getAll: async () => {
    try {
      const response = await AuthService.api.get("/villes");
      return response.data;
    } catch (error) {
      console.error("Failed to fetch cities", error);
      throw error;
    }
  }
};
