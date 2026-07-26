import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";
import { getTrips, deleteTrip } from "../services/tripService";
import "./Dashboard.css";
import LoadingSpinner from "../components/LoadingSpinner";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserAndTrips = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        // Get logged-in user
        const userRes = await API.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("Logged-in User:", userRes.data);
        setUser(userRes.data);

        // Get all trips
        const tripData = await getTrips();

        console.log("Trips from API:", tripData);

        setTrips(Array.isArray(tripData) ? tripData : []);
      } catch (error) {
        console.log(error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        toast.error("Session expired. Please login again.");

        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    };

    fetchUserAndTrips();
  }, [navigate]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // Delete Trip
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTrip(id);

      setTrips(trips.filter((trip) => trip._id !== id));

      toast.success("Trip Deleted Successfully! 🗑️");
    } catch (error) {
      console.log(error);

      toast.error("Failed to Delete Trip");
    }
  };

  if (!user) {
  return <LoadingSpinner />;
}

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <h2>🌍 TripVault</h2>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="profile-card">
          <h1>Welcome 👋</h1>

          <h2>{user.name}</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <hr />

          {/* Trip Header */}
          <div className="trip-header">
            <h2>My Trips</h2>

            <div className="trip-buttons">
              <button
                className="add-trip-btn"
                onClick={() => navigate("/create-trip")}
              >
                + Add Trip
              </button>

              <button
                className="profile-btn"
                onClick={() => navigate(`/profile/${user._id}`)}
              >
                🌐 View Public Profile
              </button>
            </div>
          </div>

          {/* Trip List */}
          {trips.length === 0 ? (
            <p className="no-trips">
              🌍 You haven't added any trips yet. Start your journey by creating your first trip!
            </p>
          ) : (
            <div className="trip-list">
              {trips.map((trip) => (
                <div
                  className="trip-card"
                  key={trip._id}
                >
                  <h3>{trip.title}</h3>

                  {/* Cover Image */}
                  {trip.coverImage && (
                    <img
                      src={trip.coverImage}
                      alt={trip.title}
                      className="trip-image"
                    />
                  )}

                  <p>
                    <strong>📍 Destination:</strong> {trip.destination}
                  </p>

                  <p>
                    <strong>📅 Start:</strong>{" "}
                    {new Date(trip.startDate).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>📅 End:</strong>{" "}
                    {new Date(trip.endDate).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>📝 Description:</strong> {trip.description}
                  </p>

                  <p>
                    <strong>⭐ Rating:</strong> {trip.rating}/5
                  </p>

                  <div className="trip-actions">
                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/edit-trip/${trip._id}`)
                      }
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(trip._id)
                      }
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;