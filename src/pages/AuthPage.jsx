// src/pages/AuthPage.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/auth.css";

function LoginForm({ onSwitch }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", pwd: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handle = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const res = await login(form.username, form.pwd);
    setLoading(false);

    if (res.ok) {
      setSuccess(true);
    } else {
      setErrors(res.errors || { general: res.message });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <span className="form-label">01</span>
        <h2>Welcome back</h2>
        <p>Sign in to continue</p>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="login-username">Username</label>
          <input
            id="login-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="your_username"
            value={form.username}
            onChange={handle}
          />
        </div>

        <div className="field">
          <label htmlFor="login-pwd">Password</label>
          <input
            id="login-pwd"
            name="pwd"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={form.pwd}
            onChange={handle}
          />
        </div>

        {Object.values(errors).map((err, i) => (
          <p key={i} className="error-msg">{err}</p>
        ))}
        {success && <p className="success-msg">Logging you in…</p>}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? <span className="btn-spinner" /> : "Sign In →"}
        </button>
      </form>

      <p className="switch-text">
        No account?{" "}
        <button className="link-btn" onClick={onSwitch}>
          Create one
        </button>
      </p>
    </div>
  );
}

function SignupForm({ onSwitch }) {
  const { signup } = useAuth();
  const [form, setForm] = useState({ username: "", pwd: "", email: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handle = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const res = await signup(form.username, form.pwd, form.email);
    setLoading(false);

    if (res.ok) {
      setSuccess(true);
      setTimeout(() => onSwitch(), 1500);
    } else {
      setErrors(res.errors || { general: res.message });
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <span className="form-label">02</span>
        <h2>Create account</h2>
        <p>Join us today</p>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="signup-username">Username</label>
          <input
            id="signup-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="choose_a_username"
            value={form.username}
            onChange={handle}
          />
        </div>

        <div className="field">
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handle}
          />
        </div>

        <div className="field">
          <label htmlFor="signup-pwd">Password</label>
          <input
            id="signup-pwd"
            name="pwd"
            type="password"
            autoComplete="new-password"
            placeholder="min. 6 characters"
            value={form.pwd}
            onChange={handle}
          />
        </div>

        {Object.values(errors).map((err, i) => (
          <p key={i} className="error-msg">{err}</p>
        ))}
        {success && (
          <p className="success-msg">Account created! Redirecting to login…</p>
        )}

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? <span className="btn-spinner" /> : "Create Account →"}
        </button>
      </form>

      <p className="switch-text">
        Already have an account?{" "}
        <button className="link-btn" onClick={onSwitch}>
          Sign in
        </button>
      </p>
    </div>
  );
}

export default function AuthPage() {
  const [view, setView] = useState("login"); // "login" | "signup"

  return (
    <div className="auth-root">
      {/* Left panel - branding */}
      <div className="auth-left">
        <div className="brand">
          <div className="brand-mark">⬡</div>
          <span className="brand-name">Nexus</span>
        </div>
        <div className="tagline">
          <h1>The platform<br />built for you.</h1>
          <p>Fast. Secure. Yours.</p>
        </div>
        <div className="decorative-grid" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="grid-dot" style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>
      </div>

      {/* Right panel - forms */}
      <div className="auth-right">
        <div className="tab-bar">
          <button
            className={`tab ${view === "login" ? "active" : ""}`}
            onClick={() => setView("login")}
          >
            Sign In
          </button>
          <button
            className={`tab ${view === "signup" ? "active" : ""}`}
            onClick={() => setView("signup")}
          >
            Sign Up
          </button>
        </div>

        <div className="form-wrapper">
          {view === "login" ? (
            <LoginForm onSwitch={() => setView("signup")} />
          ) : (
            <SignupForm onSwitch={() => setView("login")} />
          )}
        </div>
      </div>
    </div>
  );
}