import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import AppsPage from "../pages/AppsPage";
import AppDetail from "../components/appDetail/AppDetail";
import AppDetailsPage from "../pages/AppDetailsPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: AppsPage,
      },
      {
        path: "/apps/:appName",
        Component: AppDetailsPage,
      },
    ],
  },
]);

export default router;
