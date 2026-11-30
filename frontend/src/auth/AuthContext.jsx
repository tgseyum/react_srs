import { createContext, useContext, useEffect, useState } from "react";
import API_URL from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkSession() {
            try {
                const response = await fetch(`${API_URL}/profile`, { credentials: "include" });
                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error("Unable to check session:", error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }
        checkSession();
    }, []);

    return <AuthContext.Provider value={{ user, setUser, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    return useContext(AuthContext);
}