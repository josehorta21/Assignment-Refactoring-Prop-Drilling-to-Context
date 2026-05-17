import UserProfile from './UserProfile';

/**
 * AFTER refactor — Sidebar is now a pure layout component.
 * No props are passed, no prop drilling.
 */
export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="layer-tag layer-tag--clean">✨ Sidebar (no user prop — clean!)</div>
      <h3 className="sidebar-title">Sidebar</h3>
      <p className="sidebar-text">
        I'm completely decoupled from the user data. My only job is layout.
      </p>
      <UserProfile />
    </aside>
  );
}
