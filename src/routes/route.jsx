import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import AppsPage from "../pages/AppsPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: AppsPage,
      },
    ],
  },
]);

export default router;
