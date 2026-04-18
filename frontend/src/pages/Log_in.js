import { Link } from "react-router-dom";
import "../styles/login.css"; 

export default function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="login-page">
      <div className="login-main">
        <div className="login-card">
          <div className="login-header">
            <div className="app-badge">Wellness Monitor</div>
            <h1 className="login-title">Welcome back</h1>
            <p className="login-subtitle">
              Sign in to track your real-time stress, fatigue, and wellness.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="form-row space-between">
              <label className="checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <Link to="/forgot-password" className="link-sm">
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="btn btn-primary">
              Sign in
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

        <div className="login-side">
          <h2>Real-Time AI Stress &amp; Fatigue Detection</h2>
          <p>
            A calm, gentle companion that monitors your blink rate, yawns, and
            facial tension to keep you balanced during long study or work
            sessions.
          </p>
          <ul>
            <li>Non-intrusive webcam monitoring</li>
            <li>Instant wellness alerts &amp; tips</li>
            <li>Daily &amp; weekly wellness analytics</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
