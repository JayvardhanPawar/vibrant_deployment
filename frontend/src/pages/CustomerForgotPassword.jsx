import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, KeyRound } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

export default function CustomerForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    setLoading(true);

    try {
      const response = await fetch("/api/customer/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to process request.");
      }

      setMessage(
        data.message ||
        "If an active account exists, a reset link has been sent."
      );
    } catch (error) {
      setIsError(true);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      icon={KeyRound}
      title="Forgot password?"
      subtitle="Enter your registered email to receive a password reset link."
      showNavbar
    >
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>

        <div className="customer-input">
          <Mail size={18} />
          <input
            id="email"
            type="email"
            placeholder="Registered email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </div>

        <button type="submit" className="customer-primary-btn" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      {message && (
        <p
          className={isError ? "error-message" : "success-message"}
          role={isError ? "alert" : "status"}
        >
          {message}
        </p>
      )}

      <p className="customer-auth-footer">
        <Link to="/login">Back to Customer Login</Link>
      </p>
    </AuthLayout>
  );
}
