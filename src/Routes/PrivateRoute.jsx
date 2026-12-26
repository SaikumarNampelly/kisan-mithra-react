import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import AppwriteAccount from "../Appwrite/Account.Services";
import { getUserRole, normalizeRole } from "../Utils/roleRoutes";

function PrivateRoute({ children, allowedRoles, redirectTo = "/login", fallback }) {
  const location = useLocation();
  const currentUser = useAuthStore((s) => s.currentUser);
  const setCurrentUser = useAuthStore((s) => s.setCurrentUser);
  const logout = useAuthStore((s) => s.logout);
  const userId = currentUser?.$id;

  useEffect(() => {
    if (!userId) return;

    let cancelled = false;
    const verifySession = async () => {
      try {
        const appwriteAccount = new AppwriteAccount();
        const freshUser = await appwriteAccount.getAppwriteUser();
        if (!cancelled && freshUser) {
          setCurrentUser(freshUser);
        }
      } catch (error) {
        if (!cancelled && (error?.code === 401 || error?.type?.includes("unauthorized"))) {
          logout();
        }
      }
    };

    verifySession();
    return () => {
      cancelled = true;
    };
  }, [userId, setCurrentUser, logout]);

  if (!currentUser) {
    if (fallback) {
      return fallback;
    }

    return (
      <Navigate
        to={redirectTo}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  const userRole = getUserRole(currentUser);
  const normalizedAllowed = allowedRoles?.map((role) => normalizeRole(role));

  if (normalizedAllowed && !normalizedAllowed.includes(userRole)) {
    if (fallback) {
      return fallback;
    }

    const unauthorizedTarget = redirectTo !== "/login" ? redirectTo : "/";
    return (
      <Navigate
        to={unauthorizedTarget}
        state={{ from: location.pathname, unauthorizedRole: userRole }}
        replace
      />
    );
  }

  return children;
}

export default PrivateRoute;
