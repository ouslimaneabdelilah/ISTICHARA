import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import AdminLayout from "../layouts/AdminLayout";
import AvocatList from "../pages/admin/avocats/AvocatList";
import HuissierList from "../pages/admin/huissiers/HuissierList";
import Statistics from "../pages/admin/Statistics";
import ProfessionalForm from "../pages/admin/ProfessionalForm";
import { ProtectedRoute } from "../components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/dashboard",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Statistics />,
          },
          {
            path: "avocats",
            element: <AvocatList />,
          },
          {
            path: "avocats/create",
            element: <ProfessionalForm />,
          },
          {
            path: "avocats/edit/:id",
            element: <ProfessionalForm />,
          },
          {
            path: "huissiers",
            element: <HuissierList />,
          },
          {
            path: "huissiers/create",
            element: <ProfessionalForm />,
          },
          {
            path: "huissiers/edit/:id",
            element: <ProfessionalForm />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);
