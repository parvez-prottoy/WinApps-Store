import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/route";
import AppsProvider from "./provider/AppsProvider";
import AuthProvider from "./provider/AuthProvider";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster position="top-center" reverseOrder={false} />
    <AuthProvider>
      <AppsProvider>
        <RouterProvider router={router} />
      </AppsProvider>
    </AuthProvider>
  </StrictMode>
);
