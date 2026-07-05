import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await API.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(res.data);
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Session expired. Please login again.");
        navigate("/login");
      }
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>🌍 TripVault</h2>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="profile-card">
          <h1>Welcome 👋</h1>

          <h2>{user.name}</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <hr />

          <p>
            🎉 You have successfully logged in to <strong>TripVault</strong>.
          </p>

          <p>More travel features will be added in the next phase.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;