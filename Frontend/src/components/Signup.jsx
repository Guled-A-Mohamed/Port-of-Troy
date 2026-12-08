import React, { useState } from "react";
import "./Signup.css";

const legeForm = {
  voornaam: "",
  achternaam: "",
  straat: "",
  huisnummer: "",
  stad: "",
  telefoonnummer: "",
  email: "",
  password: "",
  passwordConfirm: "",
};

const velden = [
  { name: "voornaam", label: "Voornaam", type: "text" },
  { name: "achternaam", label: "Achternaam", type: "text" },
  { name: "straat", label: "Straat", type: "text" },
  { name: "huisnummer", label: "Huisnummer", type: "text" },
  { name: "stad", label: "Stad", type: "text" },
  { name: "telefoonnummer", label: "Telefoonnummer", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Wachtwoord", type: "password" },
  { name: "passwordConfirm", label: "Wachtwoord bevestigen", type: "password" },
];

function Signup({ onOpenLogin }) {
  const [form, setForm] = useState(legeForm);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message);
      setSuccess(res.ok);
      if (res.ok) {
        setForm(legeForm);
      }
    } catch (err) {
      setMessage("Kan de server niet bereiken");
      setSuccess(false);
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="signup-form">
        {message && (
          <p className={success ? "success-message" : "error-message"}>
            {message}
          </p>
        )}

        {velden.map((veld) => (
          <div className="form-group" key={veld.name}>
            <label htmlFor={`signup-${veld.name}`}>{veld.label}:</label>
            <input
              type={veld.type}
              id={`signup-${veld.name}`}
              name={veld.name}
              value={form[veld.name]}
              onChange={handleChange}
              required
            />
          </div>
        ))}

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