// import { Navigate } from "react-router-dom";
// import { useAuth } from "./AuthContext";

// function ProtectedRoute({ children }) {
//     const { user, loading } = useAuth();
//     if (loading) return <p>Checking authentication...</p>;
//     if (!user) return <Navigate to="/signin" replace />;
//     return children;
// }

// export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function ProtectedRoute({ children }) {
    const { token } = useAuth();
    // Redirect unauthenticated users instead of rendering protected content.
    return token ? children : <Navigate to="/signin" replace />;
}

export default ProtectedRoute;