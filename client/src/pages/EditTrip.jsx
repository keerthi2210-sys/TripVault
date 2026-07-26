import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getTripById, updateTrip } from "../services/tripService";
import "./CreateTrip.css";

function EditTrip() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    rating: 5,
  });

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const data = await getTripById(id);

        setTrip({
          title: data.title,
          destination: data.destination,
          startDate: data.startDate.substring(0, 10),
          endDate: data.endDate.substring(0, 10),
          description: data.description,
          rating: data.rating,
        });
      } catch (error) {
        console.log(error);
        toast.error("Failed to Load Trip");
      }
    };

    fetchTrip();
  }, [id]);

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateTrip(id, trip);

      toast.success("Trip Updated Successfully! ✏️");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      console.log(error);
      toast.error("Update Failed");
    }
  };

  return (
    <div className="create-trip-container">
      <h2>Edit Trip ✏️</h2>

      <form className="trip-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={trip.title}
          onChange={handleChange}
          placeholder="Trip Title"
          required
        />

        <input
          type="text"
          name="destination"
          value={trip.destination}
          onChange={handleChange}
          placeholder="Destination"
          required
        />

        <label>Start Date</label>

        <input
          type="date"
          name="startDate"
          value={trip.startDate}
          onChange={handleChange}
          required
        />

        <label>End Date</label>

        <input
          type="date"
          name="endDate"
          value={trip.endDate}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          value={trip.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <label>Rating (1-5)</label>

        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={trip.rating}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Update Trip
        </button>
      </form>
    </div>
  );
}

export default EditTrip;