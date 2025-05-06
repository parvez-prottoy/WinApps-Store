import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import AppsPage from "../pages/AppsPage";
import AppDetail from "../components/appDetail/AppDetail";
import AppDetailsPage from "../pages/AppDetailsPage";
import AuthLayout from "../layouts/AuthLayout";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SignUpPage";
import PageNotFound from "../pages/PageNotFound";
import PrivateRoute from "./PrivateRoute";
import ProfilePage from "../pages/ProfilePage";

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
        element: (
          <PrivateRoute>
            <AppDetailsPage />
          </PrivateRoute>
        ),
      },
      {
        path: "/auth",
        Component: AuthLayout,
        children: [
          {
            path: "/auth/login",
            Component: LoginPage,
          },
          {
            path: "/auth/register",
            Component: SignUpPage,
          },
        ],
      },
      {
        path: "profile",
        element: (
          <PrivateRoute>
            <ProfilePage />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    Component: PageNotFound,
  },
]);

export default router;
