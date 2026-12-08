import React from "react";
import "./Login.css";

function Password({ onOpenLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="login-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="reset-email">Email</label>
          <input
            type="email"
            id="reset-email"
            name="email"
            placeholder="Enter your account email"
            required
          />
        </div>

        <button type="submit" className="submit-button">
          Send Reset Link
        </button>

        {onOpenLogin && (
          <p className="signup-text">
            Remembered your password?{" "}
            <button type="button" onClick={onOpenLogin} className="link-button">
              Back to login
            </button>
          </p>
        )}
      </form>
    </div>
  );
}

export default Password;
