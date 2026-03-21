import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const endpoint = isSignup ? "/api/register" : "/api/login";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // 1. Save credentials for BOTH modes
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);

        // 2. THE FIX: Force a page refresh to the Home page.
        // This ensures App.jsx restarts and sees the new token in localStorage immediately.
        window.location.href = "/";
      } else {
        // Display backend error messages (401 or 409)
        setError(data.error || "Action failed. Check thy scrolls.");
      }
    } catch (err) {
      setError("Server is offline. Is the backend running?");
    }
  };

  return (
    <div className="login-standalone-page">
      <div className="login-box px-border px-cut">
        <div className="seal">✶</div>

        <h2>{isSignup ? "Create Account" : "System Authentication"}</h2>

        <p className="subtext">
          {isSignup
            ? "Register thy name to join the Cookentory guild."
            : "Enter credentials to unlock the Great Library & Pantry."}
        </p>

        {error && (
          <p
            className={
              error.toLowerCase().includes("success") ||
              error.toLowerCase().includes("created")
                ? "login-success"
                : "login-error"
            }
          >
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="e.g. henrytest"
            />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="login-submit-btn px-cut">
            {isSignup ? "Register Name" : "Initialize Session"}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {isSignup ? "Already have a name?" : "First time at the pantry?"}
            <button
              type="button"
              className="toggle-btn"
              onClick={() => {
                setIsSignup(!isSignup);
                setError("");
              }}
            >
              {isSignup ? "Login here" : "Sign up here"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
