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
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import useAuthStore from "@/store/authStore";
import toast from "react-hot-toast";
import { getDashboardPathForRole, getUserRole } from "../Utils/roleRoutes";
import {
  requestPasswordRecoveryEmail,
  signInWithEmailPassword,
} from "../Utils/authHelpers";
import { cn } from "@/lib/utils";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";
import RoleExplainerCard from "../components/auth/RoleExplainerCard";
import {
  getRoleFlipDirection,
  SIGNUP_ROLE_LIST,
  SIGNUP_ROLES_BY_KEY,
} from "../components/auth/signupRoles";
import PasswordInput from "../components/auth/PasswordInput";
import BlurText from "../components/ui/BlurText";

function LogInForm({ initialRole }) {
  const navigate = useNavigate();
  const [roleState, setRoleState] = useState({
    role: initialRole,
    dir: 1,
    hasSwitched: false,
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [sendingRecovery, setSendingRecovery] = useState(false);

  const selectedRole = roleState.role;
  const setCurrentUser = useAuthStore((state) => state.setCurrentUser);
  const roleInfo =
    SIGNUP_ROLES_BY_KEY[selectedRole] ?? SIGNUP_ROLES_BY_KEY.FARMER;

  const handleRoleChange = (nextRole) => {
    if (nextRole === selectedRole) return;
    setRoleState({
      role: nextRole,
      dir: getRoleFlipDirection(selectedRole, nextRole),
      hasSwitched: true,
    });
  };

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

  const mutation = useMutation({
    mutationFn: ({ email: userEmail, password: userPassword }) =>
      signInWithEmailPassword(userEmail, userPassword),
    onSuccess: (user) => {
      setCurrentUser(user);
      const userRole = getUserRole(user);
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
    <AuthSplitLayout
      leftOverlay={
        <RoleExplainerCard
          roleInfo={roleInfo}
          mode="login"
          flipDirection={roleState.dir}
          hasSwitchedRole={roleState.hasSwitched}
        />
      }
      mobileBannerOverlay={
        <RoleExplainerCard
          roleInfo={roleInfo}
          mode="login"
          compact
          flipDirection={roleState.dir}
          hasSwitchedRole={roleState.hasSwitched}
        />
      }
    >
      <Card className="w-full rounded-3xl border border-emerald-200/80 bg-white py-7 shadow-xl shadow-emerald-950/5">
        <CardHeader className="space-y-3 border-b-0 pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-0.5 text-xs font-semibold text-emerald-900">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${roleInfo.dotClass}`}
              />
              {roleInfo.label} Account
            </span>

            <Link
              to="/loginSelection"
              state={{ role: selectedRole }}
              className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Sign Up
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Login account role"
            className="grid grid-cols-3 gap-1 rounded-xl bg-emerald-50/90 border border-emerald-200/80 p-1"
          >
            {SIGNUP_ROLE_LIST.map((role) => {
              const isActive = selectedRole === role.key;
              return (
                <button
                  key={role.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleRoleChange(role.key)}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600",
                    isActive
                      ? "bg-emerald-700 text-white shadow-xs"
                      : "text-emerald-800/85 hover:bg-emerald-100/80 hover:text-emerald-950"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full shrink-0",
                      isActive ? "bg-emerald-300" : role.dotClass
                    )}
                  />
                  <span className="truncate">{role.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-0.5">
            <CardTitle className="text-2xl font-bold tracking-tight text-emerald-900">
              <BlurText
                key={`login-title-${selectedRole}`}
                as="span"
                text={`${roleInfo.label} Login`}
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
              Sign in with your email and password to open your{" "}
              {roleInfo.label.toLowerCase()} account.
            </CardDescription>
          </div>
        </CardHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="grid gap-1.5">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email address
                </Label>

                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10 rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              <div className="grid gap-1.5">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </Label>

                <PasswordInput
                  id="password"
                  autoComplete="current-password"
                  value={password}
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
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
              loadingText="Logging in..."
            >
              Login as {roleInfo.label}
            </CircleButton>

            <p className="text-xs text-gray-500 text-center">
              New here?{" "}
              <Link
                to="/register"
                state={{ role: selectedRole }}
                className="font-semibold text-emerald-700 hover:underline"
              >
                Create {roleInfo.label} account
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </AuthSplitLayout>
  );
}

function LogInPage() {
  const location = useLocation();
  const routeRole = SIGNUP_ROLES_BY_KEY[location.state?.role]
    ? location.state.role
    : null;

  return (
    <LogInForm
      key={routeRole || "default"}
      initialRole={routeRole ?? "FARMER"}
    />
  );
}

export default LogInPage;
