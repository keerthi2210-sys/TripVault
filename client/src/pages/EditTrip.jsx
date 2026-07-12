import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
    rating: 5
  });



  useEffect(() => {

    const fetchTrip = async () => {

      try {

        const data = await getTripById(id);

        setTrip({
          title: data.title,
          destination: data.destination,
          startDate: data.startDate.substring(0,10),
          endDate: data.endDate.substring(0,10),
          description: data.description,
          rating: data.rating
        });


      } catch (error) {

        console.log(error);

      }

    };


    fetchTrip();

  }, [id]);





  const handleChange = (e) => {

    setTrip({
      ...trip,
      [e.target.name]: e.target.value
    });

  };





  const handleSubmit = async (e) => {

    e.preventDefault();


    try {

      await updateTrip(id, trip);


      alert("Trip updated successfully");


      navigate("/dashboard");


    } catch(error) {

      console.log(error);

      alert("Update failed");

    }

  };




  return (

    <div className="create-trip-container">


      <h2>Edit Trip ✏️</h2>


      <form 
        className="trip-form"
        onSubmit={handleSubmit}
      >


        <input
          type="text"
          name="title"
          value={trip.title}
          onChange={handleChange}
          placeholder="Trip Title"
        />



        <input
          type="text"
          name="destination"
          value={trip.destination}
          onChange={handleChange}
          placeholder="Destination"
        />



        <label>Start Date</label>

        <input
          type="date"
          name="startDate"
          value={trip.startDate}
          onChange={handleChange}
        />



        <label>End Date</label>

        <input
          type="date"
          name="endDate"
          value={trip.endDate}
          onChange={handleChange}
        />



        <textarea
          name="description"
          value={trip.description}
          onChange={handleChange}
          placeholder="Description"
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
          Update Trip
        </button>


      </form>


    </div>

  );

}


export default EditTrip;