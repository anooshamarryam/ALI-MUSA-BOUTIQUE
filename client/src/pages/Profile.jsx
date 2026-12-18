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

    // Password fields are optional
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

      // Update name and email
      await updateProfile({ name, email });

      // Update password only if password fields are filled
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
    setName(user.name || "");
    setEmail(user.email || "");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
    setMessage("");
    setIsEditing(false);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>ALI MUSA BOUTIQUE</h1>
      <h2>My Profile</h2>

      {user ? (
        <div>
          {isEditing ? (
            <form onSubmit={handleUpdate}>
              <h3>Edit Personal Information</h3>

              <label>Name:</label>
              <br />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <br />
              <br />

              <label>Email:</label>
              <br />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <hr />

              <h3>Change Password (Optional)</h3>

              <label>Current Password:</label>
              <br />
              <input
                type={showPasswords ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
              />

              <br />
              <br />

              <label>New Password:</label>
              <br />
              <input
                type={showPasswords ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
              />

              <br />
              <br />

              <label>Confirm New Password:</label>
              <br />
              <input
                type={showPasswords ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />

              <br />
              <br />

              <label>
                <input
                  type="checkbox"
                  checked={showPasswords}
                  onChange={(e) => setShowPasswords(e.target.checked)}
                />
                Show Passwords
              </label>

              <br />
              <br />

              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </form>
          ) : (
            <div>
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Role:</strong> {user.role}
              </p>

              <button
                onClick={() => {
                  setMessage("");
                  setError("");
                  setIsEditing(true);
                }}
              >
                Edit Profile
              </button>
            </div>
          )}

          {message && <p style={{ color: "green" }}>{message}</p>}

          {error && <p style={{ color: "red" }}>{error}</p>}

          <br />

          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <p>User information not available.</p>
      )}
    </div>
  );
}

export default Profile;
