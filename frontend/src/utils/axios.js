import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // <-- replace with your API root!
  // You can add other options here: timeout, headers, etc.
});

export default api;
