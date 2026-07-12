import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTrip } from "../services/tripService";
import "./CreateTrip.css";

function CreateTrip() {

  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    rating: 5
  });


  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await createTrip(trip);

      alert("Trip created successfully!");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);
      alert("Failed to create trip");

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


        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={trip.rating}
          onChange={handleChange}
        />


        <button type="submit">
          Create Trip
        </button>


      </form>


    </div>

  );
}


export default CreateTrip;