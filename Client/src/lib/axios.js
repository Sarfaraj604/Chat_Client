import axios from "axios";
// Use import.meta.env for Vite or REACT_APP_SERVER_API_URL for Create React App
// For Vite:
const Server = import.meta.env.VITE_SERVER_API_URL;

// For Create React App, use:
// const Server = process.env.REACT_APP_SERVER_API_URL;

export const axiosInstance = axios.create({
  baseURL: `${Server}/api`,
  withCredentials: true,
});