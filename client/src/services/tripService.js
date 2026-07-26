import axios from "axios";

// Backend URL (Local for development, Render for production)
const API_URL = `${
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
}/trips`;

// Get JWT token from localStorage
const getToken = () => {
  return localStorage.getItem("token");
};

// Axios config with Authorization header
const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

// Create a trip
export const createTrip = async (tripData) => {
  const response = await axios.post(API_URL, tripData, config());
  return response.data;
};

// Get all trips
export const getTrips = async () => {
  const response = await axios.get(API_URL, config());
  return response.data;
};

// Get single trip
export const getTripById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`, config());
  return response.data;
};

// Update trip
export const updateTrip = async (id, tripData) => {
  const response = await axios.put(`${API_URL}/${id}`, tripData, config());
  return response.data;
};

// Delete trip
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