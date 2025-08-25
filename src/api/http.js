import axios from "axios";


const http = axios.create({
baseURL: "http://localhost:8081/api",
headers: { "Content-Type": "application/json" },
});


// Optional: attach auth token later if you add JWTs
http.interceptors.request.use((config) => {
const token = localStorage.getItem("rx_token");
if (token) config.headers.Authorization = `Bearer ${token}`;
return config;
});


export default http;