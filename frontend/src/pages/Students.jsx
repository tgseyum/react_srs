
import { useEffect, useState } from "react";
import API_URL from "../services/api";

function Students() {
    const [students, setStudents] = useState([]);
    const [userId, setUserId] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [message, setMessage] = useState("");

    // ========== FETCH STUDENTS ==========
    async function fetchStudents() {
        // Read the saved JWT and send it with the protected API request.
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/students`, { headers: { Authorization: `Bearer ${token}` } });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Unable to load students");
        setStudents(data);
    }

    useEffect(() => {
        fetchStudents();
    }, []);

    // ========== ADD STUDENT ==========
    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/students`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user_id: userId, first_name: firstName, last_name: lastName, phone, address })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.message || "Unable to create student");

            setMessage(data.message || "Student created successfully");
            setUserId("");
            setFirstName("");
            setLastName("");
            setPhone("");
            setAddress("");

            await fetchStudents();
        } catch (error) {
            setMessage(error.message);
        }
    }

    // ========== COMPONENT UI ==========
    return (
        <div>
            <h2>Students</h2>

            <form onSubmit={handleSubmit}>
                <label>User ID:</label>
                <input type="number" value={userId} onChange={(e) => setUserId(e.target.value)} required />

                <label>First Name:</label>
                <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />

                <label>Last Name:</label>
                <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />

                <label>Phone:</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />

                <label>Address:</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />

                <button type="submit">Add Student</button>
            </form>

            {message && <p>{message}</p>}

            <h3>Student List</h3>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.user_id}</td>
                            <td>{student.first_name}</td>
                            <td>{student.last_name}</td>
                            <td>{student.phone}</td>
                            <td>{student.address}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Students;
