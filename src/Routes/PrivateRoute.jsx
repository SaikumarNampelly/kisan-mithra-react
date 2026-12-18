import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import useAuthStore from "@/store/authStore";
import AppwriteAccount from "../Appwrite/Account.Services";

function PrivateRoute({ children, allowedRoles }) {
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
    return <Navigate to="/login" replace />;
  }

  const userRole = currentUser?.prefs?.role;

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
