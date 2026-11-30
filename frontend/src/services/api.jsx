const API_URL = "http://localhost:5000/api";
export const response = await fetch(`${API_URL}/profile`, { credentials: "include" });
export default API_URL;