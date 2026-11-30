import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import API_URL from "../services/api";

function Logout() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    async function handleLogout() {
        setMessage("");
        try {
            const response = await fetch(`${API_URL}/logout`, { method: "POST", credentials: "include" });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Logout failed");
            setUser(null);
            navigate("/signin");
        } catch (error) {
            setMessage(error.message);
        }
    }

    return <><button type="button" onClick={handleLogout}>Logout</button>{message && <span>{message}</span>}</>;
}

export default Logout;