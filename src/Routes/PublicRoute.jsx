import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import AppwriteAccount from "../Appwrite/Account.Services";
import useAuthStore from "@/store/authStore";
import Spinner from "@/components/ui/spinner";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";

function PublicRoute({ children }) {
  const [user, setUser] = useState(null);
  const [isCheckingUser, setIsCheckingUser] = useState(true);

  const setCurrentUser = useAuthStore((s) => s.setCurrentUser);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    let cancelled = false;

    async function fetchUser() {
      try {
        const appwriteAccount = new AppwriteAccount();
        const appwriteUser = await appwriteAccount.getAppwriteUser();
        if (!cancelled) {
          setUser(appwriteUser);
          setCurrentUser(appwriteUser);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
          logout();
        }
      } finally {
        if (!cancelled) {
          setIsCheckingUser(false);
        }
      }
    }

    fetchUser();
    return () => {
      cancelled = true;
    };
  }, [setCurrentUser, logout]);

  if (isCheckingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-100">
        <Spinner className="size-10 text-emerald-600" />
      </div>
    );
  }

  if (user) {
    const role = getUserRole(user);
    return <Navigate to={getDashboardPathForRole(role)} replace />;
  }

  return children;
}

export default PublicRoute;
