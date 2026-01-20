import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import AdminLayout from "../layouts/AdminLayout";
import AvocatList from "../pages/admin/avocats/AvocatList";
import AvocatForm from "../pages/admin/avocats/AvocatForm";
import HuissierList from "../pages/admin/huissiers/HuissierList";
import HuissierForm from "../pages/admin/huissiers/HuissierForm";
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
            element: <Navigate to="/dashboard/avocats" replace />,
          },
          {
            path: "avocats",
            element: <AvocatList />,
          },
          {
            path: "avocats/create",
            element: <AvocatForm />,
          },
          {
            path: "avocats/edit/:id",
            element: <AvocatForm />,
          },
          {
            path: "huissiers",
            element: <HuissierList />,
          },
          {
            path: "huissiers/create",
            element: <HuissierForm />,
          },
          {
            path: "huissiers/edit/:id",
            element: <HuissierForm />,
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
