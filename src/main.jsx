import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/route";
import AppsProvider from "./provider/AppsProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppsProvider>
      <RouterProvider router={router} />
    </AppsProvider>
  </StrictMode>
);
