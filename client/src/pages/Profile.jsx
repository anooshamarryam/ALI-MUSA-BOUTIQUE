import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h1>ALI MUSA BOUTIQUE</h1>
      <h2>My Profile</h2>

      {user ? (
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

          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <p>User information not available.</p>
      )}
    </div>
  );
}

export default Profile;
