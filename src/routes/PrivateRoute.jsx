import { use } from "react";
import { Navigate, useLocation } from "react-router";
import AuthContext from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { user } = use(AuthContext);
  const location = useLocation();
  if (!user) {
    return <Navigate to="/auth/login" state={location.pathname} replace />;
  }
  return children;
}
