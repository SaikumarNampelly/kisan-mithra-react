import { Button } from "@/components/ui/button";
import CircleButton from "@/components/ui/circle-button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppwriteAccount from "../Appwrite/Account.Services";
import { useMutation } from "@tanstack/react-query";
import useAuthStore from "@/store/authStore";
import toast from "react-hot-toast";
import { getDashboardPathForRole } from "../Utils/roleRoutes";

const appwriteAccount = new AppwriteAccount();

function LogInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sendingRecovery, setSendingRecovery] = useState(false);

  const navigate = useNavigate();
  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);

  function handleNavigateToRegisterPage() {
    navigate("/loginSelection");
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      toast.error("Enter your email first");
      return;
    }

    try {
      setSendingRecovery(true);
      await appwriteAccount.createPasswordRecovery(
        email.trim(),
        `${window.location.origin}/reset-password`
      );
      toast.success("Password recovery email sent");
    } catch (error) {
      toast.error(error?.message || "Failed to send recovery email");
    } finally {
      setSendingRecovery(false);
    }
  }

  const mutation = useMutation({
    mutationFn: async ({ email: userEmail, password: userPassword }) => {
      const session = await appwriteAccount.createAppwriteEmailPasswordSession(
        userEmail.trim(),
        userPassword
      );
      if (!session) throw new Error("Session not created");

      const user = await appwriteAccount.getAppwriteUser();
      if (!user) throw new Error("User fetch failed");
      return user;
    },
    onSuccess: (user) => {
      setCurrentUser(user);
      const userRole = user?.prefs?.role;
      const target = getDashboardPathForRole(userRole);

      if (target === "/") {
        toast.error("Account role is missing. Contact support.");
        return;
      }

      toast.success("Welcome back! You're now logged in.", {
        icon: "👏",
      });
      navigate(target);
    },
    onError: (error) => {
      console.error("Login failed:", error);
      toast.error(error?.message || "Login failed — invalid email or password");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password");
      return;
    }
    mutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-green-50 via-white to-emerald-100 px-4 py-8">
      <div className="w-full max-w-sm mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
      <Card className="relative w-full max-w-sm rounded-3xl border border-emerald-200 bg-white backdrop-blur shadow-xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl font-bold text-emerald-700">
            Welcome back 👋
          </CardTitle>

          <CardDescription className="text-sm text-gray-500">
            Login to continue to{" "}
            <span className="font-medium text-emerald-600">Kisan-Mitra</span>
          </CardDescription>

          <CardAction>
            <Button
              type="button"
              onClick={handleNavigateToRegisterPage}
              variant="ghost"
              className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100 rounded-full px-4"
            >
              Sign Up
            </Button>
          </CardAction>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent>
            <div className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email address
                </Label>

                <Input
                  id="email"
                  type="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="grid gap-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>

                <Input
                  id="password"
                  type="password"
                  value={password}
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="text-right">
                <button
                  type="button"
                  disabled={sendingRecovery}
                  onClick={handleForgotPassword}
                  className="text-sm text-emerald-600 hover:underline disabled:opacity-50"
                >
                  {sendingRecovery ? "Sending..." : "Forgot Password?"}
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-3 mt-4">
            <CircleButton
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              loading={mutation.isPending}
              loadingText="Logging in..."
            >
              Login
            </CircleButton>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

export default LogInPage;
