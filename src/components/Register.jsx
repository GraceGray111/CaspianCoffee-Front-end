import { useState } from "react";

function Register({ onRegister, onShowLogin, onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");

  const isFormValid =
    fullName.trim() !== "" &&
    email.trim() !== "" &&
    password.length >= 8 &&
    password === confirmPassword &&
    acceptedTerms;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms.");
      return;
    }

    setError("");

    onRegister({
      fullName,
      email,
      password
    });
  };

  return (
    <div className="auth-overlay">
      <div className="auth-form">
        <button className="auth-close" onClick={onClose}>
          ×
        </button>

        <h2>Create Account</h2>
        <p>Register to continue with Caspian Coffee.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password (minimum 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <label className="terms">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
            />
            I accept the terms
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button
            className="auth-submit"
            type="submit"
            disabled={!isFormValid}
          >
            Register
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button onClick={onShowLogin}>Login</button>
        </p>
      </div>
    </div>
  );
}

export default Register;