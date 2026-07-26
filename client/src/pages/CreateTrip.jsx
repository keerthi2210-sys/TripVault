import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createTrip, uploadTripPhoto } from "../services/tripService";
import "./CreateTrip.css";

function CreateTrip() {
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    rating: 5,
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Create Trip
      const newTrip = await createTrip(trip);

      // Upload Cover Image
      if (image) {
        await uploadTripPhoto(newTrip._id, image);
      }

      toast.success("Trip Created Successfully! 🌍");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      console.error(error);
      toast.error("Failed to Create Trip");
    }
  };

  return (
    <div className="create-trip-container">
      <h2>Create New Trip 🌍</h2>

      <form onSubmit={handleSubmit} className="trip-form">

        <input
          type="text"
          name="title"
          placeholder="Trip Title"
          value={trip.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={trip.destination}
          onChange={handleChange}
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
          placeholder="Trip Description"
          value={trip.description}
          onChange={handleChange}
        />

        <label>Rating (1-5)</label>
        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={trip.rating}
          onChange={handleChange}
        />

        <label>Upload Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        <button type="submit">
          Create Trip
        </button>

      </form>
    </div>
  );
}

export default CreateTrip;