import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";
import ProtectedRoute from "./auth/ProtectedRoute";
import Logout from "./pages/Logout";
import { useAuth } from "./auth/AuthContext";

function App() {
    // Use the same authentication state for navigation and route protection.
    const { token } = useAuth();
    return <div>
        <h1>Student Registration System</h1>
        <nav>
            <Link to="/">Home</Link> | {token ? <><Link to="/students">Students</Link> | <Link to="/courses">Courses</Link> | <Link to="/enrollments">Enrolments</Link> | <Logout /></> : <><Link to="/signup">Signup</Link> | <Link to="/signin">Signin</Link></>}
        </nav>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={token ? <Navigate to="/students" replace /> : <Signup />} />
            <Route path="/signin" element={token ? <Navigate to="/students" replace /> : <Signin />} />
            <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
            <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
            <Route path="/enrollments" element={<ProtectedRoute><Enrollments /></ProtectedRoute>} />
        </Routes>
    </div>;
}

export default App;