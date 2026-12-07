import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Logout() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/signin", { replace: true });
    }

    return <button type="button" onClick={handleLogout}>Logout</button>;
}

export default Logout;