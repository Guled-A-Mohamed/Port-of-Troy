import React, { useEffect, useState } from "react";
import "./Login.css";

function Login({ onOpenSignup, onOpenForgotPassword, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function checkLogin() {
      try {
        const res = await fetch("/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        // backend niet bereikbaar: gewoon het formulier tonen
      }
    }
    checkLogin();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setMessage("");
        if (onLogin) onLogin(data.user);
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage("Kan de server niet bereiken");
    }
  };

  const handleLogout = async () => {
    await fetch("/auth/logout", { method: "POST" });
    setUser(null);
    setEmail("");
    setPassword("");
  };

  if (user) {
    return (
      <div className="login-container">
        <h2>Welkom, {user.voornaam}</h2>
        <button type="button" onClick={handleLogout} className="submit-button">
          Uitloggen
        </button>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        {message && <p className="error-message">{message}</p>}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="forgot-password-row">
          <button
            type="button"
            onClick={onOpenForgotPassword}
            className="link-button small-link"
          >
            Forgot password?
          </button>
        </div>

        <button type="submit" className="submit-button">
          Login
        </button>

        <p className="signup-text">
          Don't have an account?{" "}
          <button type="button" onClick={onOpenSignup} className="link-button">
            Sign up
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;