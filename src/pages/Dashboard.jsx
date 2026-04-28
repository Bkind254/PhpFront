// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dash-root">
      <header className="dash-header">
        <div className="brand-small">
          <span className="brand-mark-sm">⬡</span>
          <span>Nexus</span>
        </div>
        <button className="btn-logout" onClick={logout}>
          Sign Out
        </button>
      </header>

      <main className="dash-main">
        <div className="welcome-card">
          <span className="welcome-index">00</span>
          <h1>
            Hello,<br />
            <em>{user.username}</em>
          </h1>
          <p className="welcome-sub">You are authenticated and ready.</p>
          <div className="status-pill">
            <span className="status-dot" />
            Session active
          </div>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <span className="info-label">User ID</span>
            <span className="info-value">#{user.id}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Username</span>
            <span className="info-value">{user.username}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Auth Method</span>
            <span className="info-value">PHP Session</span>
          </div>
        </div>
      </main>
    </div>
  );
}