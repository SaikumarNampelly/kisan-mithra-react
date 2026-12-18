import { Navigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import { getDashboardPathForRole } from "../Utils/roleRoutes";

function MarketplaceRedirect({ targetRole, initialTab }) {
  const currentUser = useAuthStore((s) => s.currentUser);

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  const userRole = currentUser?.prefs?.role;
  const dashboardPath = getDashboardPathForRole(userRole);

  if (userRole === targetRole) {
    return <Navigate to={dashboardPath} state={{ initialTab }} replace />;
  }

  return <Navigate to={dashboardPath} replace />;
}

export default MarketplaceRedirect;
