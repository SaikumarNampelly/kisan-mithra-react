import CircleButton from "@/components/ui/circle-button";
import AppwriteAccount from "@/src/Appwrite/Account.Services";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

const appwriteAccount = new AppwriteAccount();

const Logout = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const clearAuth = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  async function handleUserLogout() {
    setIsLoggingOut(true);
    try {
      await appwriteAccount.logout();
    } catch {
      // Clear local auth state even if server session already expired
    } finally {
      clearAuth();
      setIsLoggingOut(false);
      toast.success("You've been logged out. See you again soon!", {
        icon: "👏",
      });
      navigate("/");
    }
  }

  return (
    <div className="flex justify-center items-center pt-4">
      <CircleButton
        variant="danger"
        size="sm"
        fullWidth
        loading={isLoggingOut}
        loadingText="Logging out..."
        onClick={handleUserLogout}
      >
        Log out
      </CircleButton>
    </div>
  );
};

export default Logout;
