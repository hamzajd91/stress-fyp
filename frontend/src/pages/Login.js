import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/login.css";
import Loader from "../reusable components/Loader";

export default function Login() {
  const navigate = useNavigate();

  const API_BASE_URL =
    process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const validate = () => {
    let errors = {};

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      errors.email = "Invalid email format";
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/;
    if (!passwordRegex.test(password)) {
      errors.password =
        "Password must be at least 8 characters long, contain at least one uppercase letter, and one special character";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validate()) return;

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/api/users/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Invalid username or password");
      }

      // save auth (adjust according to your backend response)
      if (data?.token) localStorage.setItem("token", data.token);
      console.log("Storing user data in localStorage:", data);
      localStorage.setItem("user", JSON.stringify(data));

      console.log("Login successful:", data);
      // if backend sends redirect, use it; else dashboard
      navigate(data?.redirect || "/dashboard");
    } catch (err) {
      setError(err?.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
       {loading && <Loader />}
      <div className="login-main">
        <div className="login-card">
          <div className="login-header">
            <div className="app-badge">Realtime Stress and Fatigue Detection</div>
            <h1 className="login-title">Welcome back</h1>
            <p className="login-subtitle">
              Sign in to track your real-time stress, fatigue, and wellness.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {error ? <div className="form-error">{error}</div> : null}

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
              {validationErrors.email ? (
                <p className="field-error">{validationErrors.email}</p>
              ) : null}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
              {validationErrors.password ? (
                <p className="field-error">{validationErrors.password}</p>
              ) : null}
            </div>

            <div className="form-row space-between">
              <label className="checkbox">
                <input type="checkbox" disabled={loading} />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="link-sm">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>

            <p className="login-note">
              By continuing, you agree to allow secure camera access for wellness
              detection. We never store raw video.
            </p>
          </form>

          <div className="login-footer">
            <span>New here?</span>
            <Link to="/signup" className="link-sm">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
