import { Navigate, Outlet } from "react-router-dom";
import { TokenService } from "../services/token.service";

export const ProtectedRoute = () => {
  const isAuthenticated = TokenService.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
