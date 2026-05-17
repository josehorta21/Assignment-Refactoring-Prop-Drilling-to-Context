import { useContext } from 'react';
import { UserContext } from '../UserContext';

/**
 * AFTER refactor — UserProfile accesses the user data directly from Context.
 * No props needed. No prop drilling. Just useContext + destructuring.
 */
export default function UserProfile() {
  // Access the user data directly from Context
  const { user, toggleTheme } = useContext(UserContext);

  return (
    <div className="user-profile user-profile--after">
      <div className="layer-tag layer-tag--uses">⭐ UserProfile (uses useContext directly!)</div>
      <h4 className="profile-title">User Profile</h4>
      <div className="profile-fields">
        <div className="field">
          <span className="field-label">Name</span>
          <span className="field-value">{user.name}</span>
        </div>
        <div className="field">
          <span className="field-label">Email</span>
          <span className="field-value">{user.email}</span>
        </div>
        <div className="field">
          <span className="field-label">Role</span>
          <span className="field-value">{user.role}</span>
        </div>
        <div className="field">
          <span className="field-label">Theme Preference</span>
          <span className="field-value field-value--theme">
            {user.themePreference === 'dark' ? '🌙' : '☀️'} {user.themePreference}
          </span>
        </div>
      </div>

      <button className="toggle-theme-btn" onClick={toggleTheme}>
        Toggle Theme Preference
      </button>
    </div>
  );
}
