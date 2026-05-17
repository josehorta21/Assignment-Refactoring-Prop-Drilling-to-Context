/**
 * BEFORE refactor — UserProfile is finally the component that USES the data.
 * But it had to come through Dashboard and Sidebar to get here — that's the pain.
 */
export default function UserProfile({ user }) {
  return (
    <div className="user-profile user-profile--before">
      <div className="layer-tag layer-tag--uses">✅ UserProfile (FINALLY uses the user data)</div>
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
      </div>
    </div>
  );
}
