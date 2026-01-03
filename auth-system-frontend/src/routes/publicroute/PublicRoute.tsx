
import { Navigate } from "react-router-dom";
import { useContext, type JSX } from "react";
import { AppContext } from "../../context/AppContext";

const PublicRoute = ({ element }: { element: JSX.Element }) => {
  const { auth } = useContext(AppContext);
  if (auth?.token) {
    return <Navigate to="/dashboard" replace />;
  }
  return element;
}

export default PublicRoute;
