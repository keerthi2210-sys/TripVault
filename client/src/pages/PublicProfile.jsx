import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./PublicProfile.css";

function PublicProfile() {
  const { userId } = useParams();
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const apiUrl = `${import.meta.env.VITE_API_URL}/api/trips/public/${userId}`;

        console.log("API URL:", apiUrl);

        const res = await axios.get(apiUrl);

        console.log("API Response:", res.data);

        setTrips(res.data);
      } catch (error) {
        console.log("Error fetching public trips:", error);

        if (error.response) {
          console.log("Response Data:", error.response.data);
          console.log("Status Code:", error.response.status);
        }
      }
    };

    fetchTrips();
  }, [userId]);

  return (
    <div className="public-container">
      <div className="public-header">
        <h1>🌍 TripVault Public Profile</h1>
        <p>Explore travel memories shared by this traveler.</p>
      </div>

      {trips.length === 0 ? (
        <div className="empty-profile">
          <h2>No Trips Available</h2>
          <p>This traveler hasn't shared any trips yet.</p>
        </div>
      ) : (
        <div className="public-trip-list">
          {trips.map((trip) => (
            <div className="public-trip-card" key={trip._id}>
              {trip.coverImage && (
                <img
                  src={trip.coverImage}
                  alt={trip.title}
                />
              )}

              <div className="public-content">
                <h2>{trip.title}</h2>

                <p>
                  <strong>📍 Destination:</strong> {trip.destination}
                </p>

                <p>
                  <strong>📅 Start Date:</strong>{" "}
                  {new Date(trip.startDate).toLocaleDateString()}
                </p>

                <p>
                  <strong>📅 End Date:</strong>{" "}
                  {new Date(trip.endDate).toLocaleDateString()}
                </p>

                <p>
                  <strong>📝 Description:</strong> {trip.description}
                </p>

                <p>
                  <strong>⭐ Rating:</strong> {trip.rating}/5
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PublicProfile;