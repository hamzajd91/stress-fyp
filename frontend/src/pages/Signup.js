import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/login.css";
import Loader from "../reusable components/Loader";

export default function Signup() {
  const navigate = useNavigate();

  const API_BASE_URL =
    process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

  // field states (like your Next.js file)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [cameraConsent, setCameraConsent] = useState(false);

  // ui states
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

    if (name.trim() === "") {
      errors.name = "Name is required";
    }

    if (confirmPassword.trim() === "") {
      errors.confirmPassword = "Confirm password is required";
    } else if (password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (!cameraConsent) {
      errors.cameraConsent = "Please allow secure camera access to continue.";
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

      const res = await fetch(`${API_BASE_URL}/api/users/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          cookies: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "Signup failed");
      }

      if (data?.token) localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/dashboard");
    } catch (err) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const FieldError = ({ msg }) =>
    msg ? <p className="field-error">{msg}</p> : null;

  return (
    <div className="login-page">
      {loading && <Loader />}
      <div className="login-main">
        <div className="login-card">
          <div className="login-header">
            <div className="app-badge">Realtime Stress and Fatigue Detection</div>
            <h1 className="login-title">Create your account</h1>
            <p className="login-subtitle">
              Set up your profile to start monitoring stress, fatigue, and
              wellness in real time.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            {error ? <div className="form-error">{error}</div> : null}

            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input
                type="text"
                id="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
                required
              />
              <FieldError msg={validationErrors.name} />
            </div>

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
              <FieldError msg={validationErrors.email} />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
              <p className="field-hint">
                Must be 8+ chars, include 1 uppercase and 1 special character.
              </p>
              <FieldError msg={validationErrors.password} />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
                required
              />
              <FieldError msg={validationErrors.confirmPassword} />
            </div>

            <div className="form-row">
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={cameraConsent}
                  onChange={(e) => setCameraConsent(e.target.checked)}
                  disabled={loading}
                />
                <span>
                  I agree to allow secure camera access for real-time stress
                  &amp; fatigue detection.
                </span>
              </label>

              <FieldError msg={validationErrors.cameraConsent} />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </button>

            <p className="login-note">
              We only process facial signals for wellness detection. Raw video
              is not stored.
            </p>
          </form>

          <div className="login-footer">
            <span>Already have an account?</span>
            <Link to="/login" className="link-sm">
              Sign in
            </Link>
          </div>
        </div>

        <div className="login-side">
          <h2>Start your wellness journey</h2>
          <p>
            Create a free account to calibrate your baseline blink rate, track
            stress and fatigue, and receive gentle wellness reminders during
            long work or study sessions.
          </p>
          <ul>
            <li>Personalized baseline calibration</li>
            <li>Real-time detection as you work</li>
            <li>Daily &amp; weekly wellness analytics</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
