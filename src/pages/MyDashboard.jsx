import { Button } from "@/components/ui/button";
import AppwriteAccount from "../Appwrite/Account.Services";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const appwriteAccount = new AppwriteAccount();

const MyDashboard = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const clearAuth = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  async function handleUserLogout() {
    setIsLoggingOut(true);
    try {
      await appwriteAccount.logout();
    } catch {
      // Clear local session state even if remote session expired
    } finally {
      clearAuth();
      setIsLoggingOut(false);
      navigate("/");
    }
  }

  return (
    <div>
      <Button
        disabled={isLoggingOut}
        variant="destructive"
        onClick={handleUserLogout}
      >
        {isLoggingOut ? "Logging out..." : "Log Out"}
      </Button>
    </div>
  );
};

export default MyDashboard;
