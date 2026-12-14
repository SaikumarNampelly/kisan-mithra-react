import { Button } from "@/components/ui/button";
import AppwriteAccount from "@/src/Appwrite/Account.Services";
import useAuthStore from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Spinner from "@/components/ui/spinner";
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
      <Button
        disabled={isLoggingOut}
        onClick={handleUserLogout}
        className={`w-full px-6 py-2 rounded-xl font-medium text-white transition ${
          isLoggingOut
            ? "bg-red-400 cursor-not-allowed"
            : "bg-red-600 hover:bg-red-700 hover:cursor-pointer"
        }`}
      >
        {isLoggingOut ? (
          <Spinner className="size-5 text-white animate-spin" />
        ) : (
          "Log out"
        )}
      </Button>
    </div>
  );
};

export default Logout;
