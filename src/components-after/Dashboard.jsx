import Sidebar from './Sidebar';

/**
 * AFTER refactor — Dashboard no longer receives or forwards the user prop.
 * It's now a pure intermediate component focused on layout only.
 */
export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="layer-tag layer-tag--clean">✨ Dashboard (no user prop — clean!)</div>
      <h2 className="dashboard-title">Dashboard</h2>
      <p className="dashboard-text">
        I no longer need to know about the user — I just render my children.
      </p>
      {/* No props passed — children access user via Context directly */}
      <Sidebar />
    </div>
  );
}
