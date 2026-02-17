import { Navigate } from "react-router-dom";
import { isLoggedIn } from "./auth";

function ProtectedRoute({ children }) {
  const auth = isLoggedIn();

  if (!auth) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;