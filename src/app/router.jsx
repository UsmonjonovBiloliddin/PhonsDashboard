import { createBrowserRouter, Navigate } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout";
import Home from "../Pages/Home";
import Inventory from "../Pages/Inventory";
import SoldPhones from "../Pages/SoldPhones";


// (ixtiyoriy) 404 page qo‘shsang bo‘ladi
// import NotFound from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "inventory", element: <Inventory /> }, // ✅ shu yerga kiradi
      { path: "sold", element: <SoldPhones /> },

      // { path: "*", element: <NotFound /> },
    ],
  },

  // agar xohlasang: hamma noma'lum route'larni homega yuborish
  { path: "*", element: <Navigate to="/" replace /> },
]);
