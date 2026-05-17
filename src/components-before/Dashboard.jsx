import Sidebar from './Sidebar';

/**
 * BEFORE refactor — Dashboard receives the `user` prop only to pass it down.
 * Dashboard itself does not use the user data at all.
 * This is the textbook definition of prop drilling.
 */
export default function Dashboard({ user }) {
  return (
    <div className="dashboard">
      <div className="layer-tag">📦 Dashboard (intermediate layer — does NOT use user)</div>
      <h2 className="dashboard-title">Dashboard</h2>
      <p className="dashboard-text">
        Welcome to the application. This component receives a <code>user</code> prop
        but never reads it — it just forwards it to <code>Sidebar</code>.
      </p>
      {/* Prop is forwarded down, even though Dashboard never uses it */}
      <Sidebar user={user} />
    </div>
  );
}
