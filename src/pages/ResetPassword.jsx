import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import AppwriteAccount from "../Appwrite/Account.Services";
import toast from "react-hot-toast";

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

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-green-50 via-white to-emerald-100 px-4">
      <div className="w-full max-w-md mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-emerald-200 p-8">
        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-2">
          Reset Your Password 🔐
        </h2>

        <p className="text-center text-sm text-gray-500 mb-6">
          Enter a new secure password below
        </p>

        {(!userId || !secret) && (
          <div className="mb-4 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800 text-center">
            This recovery link is missing verification parameters.{" "}
            <Link to="/login" className="underline font-semibold">
              Return to Login
            </Link>
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label
              htmlFor="new-password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              New Password
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={8}
              value={password}
              placeholder="Enter new password (min 8 chars)"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 
                         focus:outline-none focus:ring-2 
                         focus:ring-emerald-500 focus:border-emerald-500
                         transition"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirm-password"
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              placeholder="Confirm password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 
                         focus:outline-none focus:ring-2 
                         focus:ring-emerald-500 focus:border-emerald-500
                         transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !userId || !secret}
            className="w-full py-3 rounded-xl 
                       bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50
                       text-white font-semibold 
                       shadow-md transition"
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
