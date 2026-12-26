import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

export default function DeliveryResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Invalid or missing reset link.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/delivery/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to reset password.");
      }

      setSuccess(true);
      setMessage("Password reset successfully. Redirecting to login...");

      setTimeout(() => navigate("/delivery/login", { replace: true }), 2000);
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      icon={ShieldCheck}
      title="Reset password"
      subtitle="Delivery staff: enter your new password below."
    >
      {!token ? (
        <p className="error-message" role="alert">
          Invalid or missing reset link.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor="password">New password</label>

          <div className="customer-input">
            <Lock size={18} />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              autoComplete="new-password"
              required
              minLength={8}
            />
          </div>

          <label htmlFor="confirmPassword">Confirm password</label>

          <div className="customer-input">
            <Lock size={18} />
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              autoComplete="new-password"
              required
              minLength={8}
            />
          </div>

          <button
            type="submit"
            className="customer-primary-btn"
            disabled={loading || success}
          >
            {loading ? "Updating..." : "Reset Password"}
          </button>
        </form>
      )}

      {message && (
        <p
          className={success ? "success-message" : "error-message"}
          role={success ? "status" : "alert"}
        >
          {message}
        </p>
      )}

      <p className="customer-auth-footer">
        <Link to="/delivery/login">Back to Login</Link>
      </p>
    </AuthLayout>
  );
}