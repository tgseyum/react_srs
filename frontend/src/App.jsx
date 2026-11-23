import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>Student Registration System</h1>

                {/* ========== NAVIGATION ========== */}
                <nav>
                    <NavLink to="/">Home</NavLink> |{" "}
                    <NavLink to="/signup">Signup</NavLink> |{" "}
                    <NavLink to="/signin">Signin</NavLink> |{" "}
                    <NavLink to="/students">Students</NavLink> |{" "}
                    <NavLink to="/courses">Courses</NavLink> |{" "}
                    <NavLink to="/enrollments">Enrollments</NavLink>
                </nav>

                <hr />

                {/* ========== ROUTES ========== */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/enrollments" element={<Enrollments />} />
                    <Route path="*" element={<h2>Page Not Found</h2>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
