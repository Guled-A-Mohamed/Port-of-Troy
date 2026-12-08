import React from "react";
import "./Signup.css";

function Signup({ onOpenLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Registratieformulier verzonden");
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label htmlFor="signup-username">Username:</label>
          <input type="text" id="signup-username" name="username" required />
        </div>

        <div className="form-group">
          <label htmlFor="signup-email">Email:</label>
          <input type="email" id="signup-email" name="email" required />
        </div>

        <div className="form-group">
          <label htmlFor="signup-password">Password:</label>
          <input
            type="password"
            id="signup-password"
            name="password"
            required
          />
        </div>

        <button type="submit" className="submit-button">
          Sign Up
        </button>

        {onOpenLogin && (
          <p className="signup-text">
            Already have an account?{" "}
            <button type="button" onClick={onOpenLogin} className="link-button">
              Login
            </button>
          </p>
        )}
      </form>
    </div>
  );
}

export default Signup;
