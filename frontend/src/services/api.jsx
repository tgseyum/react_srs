// const API_URL = "http://localhost:5000/api";
// export default API_URL;
//export const response = await fetch(`${API_URL}/profile`, { credentials: "include" });
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export default API_URL;