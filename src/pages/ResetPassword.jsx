import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import AppwriteAccount from "../Appwrite/Account.Services";
import CircleButton from "@/components/ui/circle-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";
import PasswordInput from "../components/auth/PasswordInput";

const appwriteAccount = new AppwriteAccount();

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const userId = searchParams.get("userId");
  const secret = searchParams.get("secret");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e) {
    e.preventDefault();

    if (!userId || !secret) {
      toast.error("Invalid or expired password reset link");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await appwriteAccount.updatePasswordRecovery(userId, secret, password);
      toast.success("Password updated successfully");
      navigate("/login");
    } catch (error) {
      toast.error(error?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  }

  const securityCard = (
    <div className="rounded-3xl bg-emerald-950/95 backdrop-blur-md border border-emerald-800/50 px-6 py-7 text-center text-white shadow-xl shadow-emerald-950/20 font-sans">
      <div className="flex justify-center mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-950">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Account Recovery
        </span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight leading-snug text-white mb-2">
        Secure Your Account
      </h2>
      <p className="text-xs sm:text-sm font-normal text-emerald-50/95 leading-relaxed">
        Choose a strong password of at least 8 characters to safely restore
        access to your Farmer, Customer, or Agri-Expert dashboard.
      </p>
    </div>
  );

  return (
    <AuthSplitLayout leftOverlay={securityCard}>
      <Card className="w-full rounded-3xl border border-emerald-200/80 bg-white py-7 shadow-xl shadow-emerald-950/5">
        <CardHeader className="space-y-1.5 border-b-0 pb-0">
          <CardTitle className="text-2xl font-bold tracking-tight text-emerald-900">
            Reset Your Password
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm font-normal text-gray-500 leading-relaxed">
            Enter a new secure password below
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleReset} className="flex flex-col gap-6">
          <CardContent className="space-y-4">
            {(!userId || !secret) && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800 text-center">
                This recovery link is missing verification parameters.{" "}
                <Link to="/login" className="underline font-semibold">
                  Return to Login
                </Link>
              </div>
            )}

            <div className="grid gap-1.5">
              <Label htmlFor="new-password">New Password</Label>
              <PasswordInput
                id="new-password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                placeholder="Enter new password (min 8 chars)"
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <PasswordInput
                id="confirm-password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirmPassword}
                placeholder="Confirm password"
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-10 rounded-xl border-gray-300 bg-white focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>
          </CardContent>

          <CardFooter className="border-t-0 pt-0">
            <CircleButton
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              disabled={!userId || !secret}
              loading={loading}
              loadingText="Updating..."
            >
              Reset Password
            </CircleButton>
          </CardFooter>
        </form>
      </Card>
    </AuthSplitLayout>
  );
}

export default ResetPassword;
