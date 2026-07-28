import axios from "axios";

// Backend URL
const API_URL = `${
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : "http://localhost:5000/api"
}/trips`;

// Get JWT token
const getToken = () => {
  return localStorage.getItem("token");
};

// Axios config
const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

// Create Trip
export const createTrip = async (tripData) => {
  const response = await axios.post(API_URL, tripData, config());
  return response.data;
};

// Get Trips
export const getTrips = async () => {
  const response = await axios.get(API_URL, config());
  return response.data;
};

// Get Trip by ID
export const getTripById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`, config());
  return response.data;
};

// Update Trip
export const updateTrip = async (id, tripData) => {
  const response = await axios.put(`${API_URL}/${id}`, tripData, config());
  return response.data;
};

// Delete Trip
export const deleteTrip = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, config());
  return response.data;
};

// Upload Trip Photo
export const uploadTripPhoto = async (id, imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const response = await axios.post(
    `${API_URL}/${id}/upload`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};