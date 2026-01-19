import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../components/page/backoffice/Home";
import Signin from "../components/page/backoffice/Signin";
import Product from "../components/page/backoffice/product";

const router = createBrowserRouter([
  { path: "/", element: <Signin /> },
  { path: "/home", element: <Home /> },
  { path: '/product', element : <Product/>}
]);
const AppRoutes = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default AppRoutes;
