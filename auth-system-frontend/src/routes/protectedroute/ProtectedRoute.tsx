import { Navigate } from "react-router-dom";
import { useContext, type JSX } from "react";
import { AppContext } from "../../context/AppContext";


type ProtectedRouteValues = {
  element: JSX.Element;
  allowedRoles?: string[];
};

const ProtectedRoute = ({ element, allowedRoles }: ProtectedRouteValues) => {
  const { auth } = useContext(AppContext);

  if (!auth?.token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(auth.role!)) {
    return <Navigate to="/dashboard" replace />;
  }

  return element;
};

export default ProtectedRoute;
