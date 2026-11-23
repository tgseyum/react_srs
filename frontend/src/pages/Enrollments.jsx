
import { useEffect, useState } from "react";
import API_URL from "../services/api";

function Enrollments() {
    const [enrollments, setEnrollments] = useState([]);
    const [courses, setCourses] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [courseId, setCourseId] = useState("");
    const [message, setMessage] = useState("");

    // ========== FETCH COURSES ==========
    async function fetchCourses() {
        try {
            const response = await fetch(`${API_URL}/courses`);
            if (!response.ok) throw new Error("Unable to retrieve courses");

            const data = await response.json();
            setCourses(data);
        } catch (error) {
            setMessage(error.message);
        }
    }

    // ========== FETCH ENROLLMENTS ==========
    async function fetchEnrollments() {
        try {
            const response = await fetch(`${API_URL}/enrollments`);
            if (!response.ok) throw new Error("Unable to retrieve enrollments");

            const data = await response.json();
            setEnrollments(data);
        } catch (error) {
            setMessage(error.message);
        }
    }

    useEffect(() => {
        fetchCourses();
        fetchEnrollments();
    }, []);

    // ========== ENROLL STUDENT ==========
    async function handleEnroll(e) {
        e.preventDefault();

        try {
            const enrollmentDate = new Date().toLocaleDateString("en-CA");

            const response = await fetch(`${API_URL}/enrollments`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ student_id: Number(studentId), course_id: Number(courseId), enrollment_date: enrollmentDate })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Enrollment failed");

            setMessage(data.message || "Student enrolled successfully");
            setCourseId("");
            await fetchEnrollments();
        } catch (error) {
            setMessage(error.message);
        }
    }

    // ========== COMPONENT UI ==========
    return (
        <div>
            <h2>Course Enrollment</h2>

            <form onSubmit={handleEnroll}>
                <label>Student ID:</label>
                <input type="number" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />

                <label>Select Course:</label>
                <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required>
                    <option value="">-- Select Course --</option>

                    {courses.map((course) => (
                        <option key={course.course_id} value={course.course_id}>
                            {course.course_name}
                        </option>
                    ))}
                </select>

                <button type="submit">Enroll</button>
            </form>

            {message && <p>{message}</p>}

            <h3>Enrollment List</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>Enrollment ID</th>
                        <th>Student ID</th>
                        <th>Course ID</th>
                        <th>Enrollment Date</th>
                    </tr>
                </thead>

                <tbody>
                    {enrollments.map((item) => (
                        <tr key={item.enrollment_id}>
                            <td>{item.enrollment_id}</td>
                            <td>{item.student_id}</td>
                            <td>{item.course_id}</td>
                            <td>{item.enrollment_date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Enrollments;
