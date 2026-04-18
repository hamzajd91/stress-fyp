import "../../styles/dashboardProfile.css"

export default function Profile() {
  return (
    <div className="profile-wrap">
      {/* Header */}
      <div className="dash-card profile-header">
        <div>
          <h2 className="dash-h2">My Profile</h2>
          <p className="dash-p">
            Manage your personal information and account preferences.
          </p>
        </div>
      </div>

      <div className="profile-grid">
        {/* Left: Profile card */}
        <div className="dash-card profile-card">
          <div className="profile-avatar">MF</div>

          <h3 className="profile-name">Muqaddas Fatima</h3>
          <p className="profile-role">User</p>

          <div className="profile-meta">
            <div className="meta-row">
              <span className="meta-label">Email</span>
              <span className="meta-value">muqaddas@example.com</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Account Type</span>
              <span className="meta-value">Standard</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Joined</span>
              <span className="meta-value">Nov 2025</span>
            </div>
          </div>

          <button className="btn btn-outline full-btn">
            Change Avatar
          </button>
        </div>

        {/* Right: Editable form */}
        <div className="dash-card profile-form-card">
          <h3 className="dash-h3">Personal Information</h3>

          <form className="profile-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value="Muqaddas Fatima" readOnly />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value="muqaddas@example.com" readOnly />
            </div>

            <div className="form-row">
              <button className="btn fit btn-primary">Save Changes</button>
              <button className="btn btn-soft">Change Password</button>
            </div>
          </form>

          <hr className="profile-divider" />

          <h3 className="dash-h3">Privacy</h3>
          <div className="privacy-block">
            <div className="privacy-item">
              <div>
                <strong>Camera Access</strong>
                <p>Required for real-time wellness detection</p>
              </div>
              <span className="pill pill-success">Enabled</span>
            </div>

            <div className="privacy-item">
              <div>
                <strong>Data Storage</strong>
                <p>Only extracted signals are stored</p>
              </div>
              <span className="pill pill-info">Limited</span>
            </div>
          </div>

          <hr className="profile-divider" />
        </div>
      </div>
    </div>
  );
}
