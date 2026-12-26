import { Navigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";

function MarketplaceRedirect({ targetRole, initialTab }) {
  const currentUser = useAuthStore((s) => s.currentUser);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const userRole = getUserRole(currentUser);
  const dashboardPath = getDashboardPathForRole(userRole);

  if (userRole === targetRole) {
    return <Navigate to={dashboardPath} state={{ initialTab }} replace />;
  }

  return <Navigate to={dashboardPath} replace />;
}

export default MarketplaceRedirect;
