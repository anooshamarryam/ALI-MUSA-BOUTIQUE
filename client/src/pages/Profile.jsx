import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPasswords, setShowPasswords] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const changingPassword = currentPassword || newPassword || confirmPassword;

    if (changingPassword) {
      if (!currentPassword || !newPassword || !confirmPassword) {
        setError("Please fill all password fields.");
        return;
      }

      if (newPassword.length < 6) {
        setError("New password must be at least 6 characters.");
        return;
      }

      if (newPassword !== confirmPassword) {
        setError("New passwords do not match.");
        return;
      }
    }

    try {
      setSaving(true);

      await updateProfile({ name, email });

      if (changingPassword) {
        await api.put("/users/change-password", {
          currentPassword,
          newPassword,
        });
      }

      setMessage("Profile updated successfully!");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setIsEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || "Profile update failed.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
    setMessage("");
    setShowPasswords(false);
    setIsEditing(false);
  };

  const initials = (user?.name || "AM")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <main className="profile-page">
      <header className="profile-page-header">
        <span className="profile-eyebrow">ALI MUSA BOUTIQUE</span>
        <h1>My Account</h1>
        <p>Manage your personal information and account settings.</p>
      </header>

      {user ? (
        <div className="profile-layout">
          <aside className="profile-sidebar">
            <div className="profile-avatar">{initials}</div>

            <h2>{user.name}</h2>
            <p className="profile-sidebar-email">{user.email}</p>

            <span className="profile-role">
              {user.role === "admin" ? "Administrator" : "Valued Customer"}
            </span>

            <div className="profile-sidebar-divider"></div>

            <p className="profile-sidebar-caption">Your personal account</p>
          </aside>

          <section className="profile-main-card">
            <div className="profile-card-heading">
              <div>
                <span className="profile-eyebrow">ACCOUNT DETAILS</span>
                <h2>
                  {isEditing ? "Edit Your Profile" : "Personal Information"}
                </h2>
              </div>

              {!isEditing && (
                <button
                  type="button"
                  className="profile-edit-button"
                  onClick={() => {
                    setMessage("");
                    setError("");
                    setIsEditing(true);
                  }}
                >
                  Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleUpdate} className="profile-form">
                <div className="profile-form-section">
                  <h3>Personal Details</h3>

                  <div className="profile-form-grid">
                    <div className="profile-field">
                      <label htmlFor="profile-name">Full Name</label>
                      <input
                        id="profile-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="profile-field">
                      <label htmlFor="profile-email">Email Address</label>
                      <input
                        id="profile-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="profile-form-divider"></div>

                <div className="profile-form-section">
                  <span className="profile-eyebrow">OPTIONAL</span>
                  <h3>Change Password</h3>

                  <p className="profile-form-hint">
                    Leave these fields empty if you don't want to change your
                    password.
                  </p>

                  <div className="profile-password-grid">
                    <div className="profile-field">
                      <label htmlFor="current-password">Current Password</label>
                      <input
                        id="current-password"
                        type={showPasswords ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="Enter current password"
                      />
                    </div>

                    <div className="profile-field">
                      <label htmlFor="new-password">New Password</label>
                      <input
                        id="new-password"
                        type={showPasswords ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                      />
                    </div>

                    <div className="profile-field profile-confirm-field">
                      <label htmlFor="confirm-password">
                        Confirm New Password
                      </label>
                      <input
                        id="confirm-password"
                        type={showPasswords ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>

                  <label className="profile-show-password">
                    <input
                      type="checkbox"
                      checked={showPasswords}
                      onChange={(e) => setShowPasswords(e.target.checked)}
                    />
                    Show Passwords
                  </label>
                </div>

                {error && (
                  <p
                    className="profile-feedback profile-feedback-error"
                    role="alert"
                  >
                    {error}
                  </p>
                )}

                {message && (
                  <p
                    className="profile-feedback profile-feedback-success"
                    role="status"
                  >
                    {message}
                  </p>
                )}

                <div className="profile-form-actions">
                  <button
                    type="submit"
                    className="profile-save-button"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    className="profile-cancel-button"
                    onClick={handleCancel}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-information">
                <div className="profile-info-row">
                  <span>Full Name</span>
                  <strong>{user.name || "Not provided"}</strong>
                </div>

                <div className="profile-info-row">
                  <span>Email Address</span>
                  <strong>{user.email || "Not provided"}</strong>
                </div>

                <div className="profile-info-row">
                  <span>Account Type</span>
                  <strong>
                    {user.role === "admin" ? "Administrator" : "Customer"}
                  </strong>
                </div>

                {message && (
                  <p
                    className="profile-feedback profile-feedback-success"
                    role="status"
                  >
                    {message}
                  </p>
                )}

                {error && (
                  <p
                    className="profile-feedback profile-feedback-error"
                    role="alert"
                  >
                    {error}
                  </p>
                )}
              </div>
            )}

            <div className="profile-logout-section">
              <div>
                <h3>Sign Out</h3>
                <p>Sign out securely from your boutique account.</p>
              </div>

              <button
                type="button"
                className="profile-logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </section>
        </div>
      ) : (
        <p className="profile-unavailable">
          User information is not available.
        </p>
      )}
    </main>
  );
}

export default Profile;
