import UserProfile from './UserProfile';

/**
 * BEFORE refactor — Sidebar receives the `user` prop only to pass it down.
 * Like Dashboard, Sidebar doesn't actually use the user data either.
 */
export default function Sidebar({ user }) {
  return (
    <aside className="sidebar">
      <div className="layer-tag">📦 Sidebar (intermediate layer — does NOT use user)</div>
      <h3 className="sidebar-title">Sidebar</h3>
      <p className="sidebar-text">
        I also receive the <code>user</code> prop and pass it down. Why am I
        involved in this? I don't even render the user!
      </p>
      {/* Yet another layer where the prop is forwarded */}
      <UserProfile user={user} />
    </aside>
  );
}
