  import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import useAuthStore from "@/store/authStore";
import CircleButton from "@/components/ui/circle-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";
import RoleExplainerCard from "../components/auth/RoleExplainerCard";
import PasswordInput from "../components/auth/PasswordInput";
import BlurText from "../components/ui/BlurText";
import { ADMIN_ROLE_INFO, SIGNUP_ROLES_BY_KEY } from "../components/auth/signupRoles";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";
import {
  fetchCurrentAppwriteUser,
  requestPasswordRecoveryEmail,
  signInWithEmailPassword,
  signOutCurrentSession,
} from "../Utils/authHelpers";

/**
 * Dedicated route-only sign-in screen for Kisan Mitra administrators (/admin and /admin/login).
 */
function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = useAuthStore((state) => state.currentUser);
  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);
  const clearAuth = useAuthStore((state) => state.logout);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [sendingRecovery, setSendingRecovery] = useState(false);

  const activeRole = getUserRole(currentUser);
  const targetAfterLogin =
    typeof location.state?.from === "string" && location.state.from.startsWith("/admin")
      ? location.state.from
      : "/admin";
  const isOnTargetRoute = location.pathname === targetAfterLogin;

  useEffect(() => {
    let cancelled = false;

    async function syncSession() {
      try {
        const freshUser = await fetchCurrentAppwriteUser();
        if (cancelled || !freshUser) return;
        setCurrentUser(freshUser);
        if (getUserRole(freshUser) === "ADMIN" && !isOnTargetRoute) {
          navigate(targetAfterLogin, { replace: true });
        }
      } catch (error) {
        if (
          !cancelled &&
          (error?.code === 401 || error?.type?.includes("unauthorized"))
        ) {
          if (useAuthStore.getState().currentUser) {
            clearAuth();
          }
        }
      }
    }

    syncSession();
    return () => {
      cancelled = true;
    };
  }, [setCurrentUser, clearAuth, navigate, targetAfterLogin, isOnTargetRoute]);

  const mutation = useMutation({
    mutationFn: async ({ email: adminEmail, password: adminPassword }) => {
      const user = await signInWithEmailPassword(adminEmail, adminPassword);
      const role = getUserRole(user);

      if (role !== "ADMIN") {
        try {
          await signOutCurrentSession();
        } catch {
          // Best-effort cleanup if the signed-in account lacks admin rights
        }
        clearAuth();
        throw new Error(
          "Access denied. This account does not have Administrator permissions."
        );
      }

      return user;
    },
    onSuccess: (user) => {
      setAuthError("");
      setCurrentUser(user);
      toast.success("Welcome back, Admin!", {
        icon: "🛡️",
      });
      if (!isOnTargetRoute) {
        navigate(targetAfterLogin, { replace: true });
      }
    },
    onError: (error) => {
      const message =
        error?.message || "Admin login failed — invalid email or password";
      if (!/access denied/i.test(message)) {
        clearAuth();
      }
      setAuthError(message);
      toast.error(message);
    },
  });

  if (activeRole === "ADMIN" && !isOnTargetRoute) {
    return <Navigate to={targetAfterLogin} replace />;
  }

  async function handleForgotPassword() {
    if (!email.trim()) {
      toast.error("Enter your email first");
      return;
    }

    try {
      setSendingRecovery(true);
      await requestPasswordRecoveryEmail(email);
      toast.success("Password recovery email sent");
    } catch (error) {
      toast.error(error?.message || "Failed to send recovery email");
    } finally {
      setSendingRecovery(false);
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setAuthError("");
    if (!email.trim() || !password) {
      const message = "Please enter both email and password";
      setAuthError(message);
      toast.error(message);
      return;
    }
    mutation.mutate({ email, password });
  };

  const activeRoleLabel =
    SIGNUP_ROLES_BY_KEY[activeRole]?.label || activeRole || "another account";
  const activeDashboardPath = activeRole ? getDashboardPathForRole(activeRole) : "/";

  return (
    <AuthSplitLayout
      leftOverlay={
        <RoleExplainerCard
          roleInfo={ADMIN_ROLE_INFO}
          mode="login"
          hasSwitchedRole={false}
        />
      }
      mobileBannerOverlay={
        <RoleExplainerCard
          roleInfo={ADMIN_ROLE_INFO}
          mode="login"
          compact
          hasSwitchedRole={false}
        />
      }
    >
      <Card className="w-full rounded-3xl border border-emerald-200/80 bg-white py-7 shadow-xl shadow-emerald-950/5">
        <CardHeader className="space-y-3 border-b-0 pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-0.5 text-xs font-semibold text-emerald-900">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              Admin Account
            </span>

            <Link
              to="/login"
              className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              User Login
            </Link>
          </div>

          <div className="pt-0.5">
            <CardTitle className="text-2xl font-bold tracking-tight text-emerald-900">
              <BlurText
                as="span"
                text="Admin Login"
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="load"
                delay={70}
                stepDuration={0.32}
                blur={6}
                distance={16}
              />
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm font-normal text-gray-500 leading-relaxed mt-0.5">
              Sign in with your administrator credentials to access the Kisan
              Mitra control panel.
            </CardDescription>
          </div>

          {currentUser && activeRole !== "ADMIN" && (
            <div className="rounded-xl border border-amber-200/90 bg-amber-50/85 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
              <p>
                Signed in as{" "}
                <span className="font-semibold">{activeRoleLabel}</span>.
                Submitting below switches your active session to Admin.
              </p>
              {activeDashboardPath !== "/" && (
                <Link
                  to={activeDashboardPath}
                  className="mt-1 inline-block font-semibold text-emerald-800 hover:underline"
                >
                  Return to {activeRoleLabel} Dashboard
                </Link>
              )}
            </div>
          )}
        </CardHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <CardContent>
            <div className="flex flex-col gap-4">
              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-800 leading-relaxed"
                >
                  {authError}
                </div>
              )}

              <div className="grid gap-1.5">
                <Label
                  htmlFor="admin-email"
                  className="text-sm font-medium text-gray-700"
                >
                  Admin Email
                </Label>

                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  placeholder="admin@kisanmitra.com"
                  onChange={(e) => {
                    setAuthError("");
                    setEmail(e.target.value);
                  }}
                  required
                  className="h-10 rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="grid gap-1.5">
                <Label
                  htmlFor="admin-password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>

                <PasswordInput
                  id="admin-password"
                  autoComplete="current-password"
                  value={password}
                  placeholder="••••••••"
                  onChange={(e) => {
                    setAuthError("");
                    setPassword(e.target.value);
                  }}
                  required
                  className="h-10 rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="text-right">
                <button
                  type="button"
                  disabled={sendingRecovery}
                  onClick={handleForgotPassword}
                  className="text-xs sm:text-sm font-medium text-emerald-700 hover:text-emerald-800 hover:underline disabled:opacity-50"
                >
                  {sendingRecovery ? "Sending..." : "Forgot Password?"}
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex-col gap-3 border-t-0 pt-0">
            <CircleButton
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              loading={mutation.isPending}
              loadingText="Signing in..."
            >
              Login as Admin
            </CircleButton>

            <p className="text-xs text-gray-500 text-center">
              Looking for Farmer, Customer, or Agri-Expert?{" "}
              <Link
                to="/login"
                className="font-semibold text-emerald-700 hover:underline"
              >
                Go to User Login
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </AuthSplitLayout>
  );
}

export default AdminLoginPage;
