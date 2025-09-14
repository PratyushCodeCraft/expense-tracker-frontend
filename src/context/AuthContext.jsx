import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // User data (like email)
    const [token, setToken] = useState(localStorage.getItem('authToken') || null); // Token from localStorage
    const [loading, setLoading] = useState(true); // To handle initial loading

    // Load user from localStorage token on initial load
    useEffect(() => {
        const fetchUser = async () => {
            if (token) {
                // Agar token hai toh backend se user data verify/fetch karne ki koshish karein
                // Yeh ek protected route bana sakte hain backend mein jise sirf token chahiye
                // Filhaal ke liye, hum maan lete hain ki token valid hai agar woh localStorage mein hai
                // Aage isko aur robust bana sakte hain
                try {
                    // Example: GET /api/auth/me (agar yeh route backend mein banaya ho)
                    // const response = await axios.get('http://localhost:5000/api/auth/me', {
                    //     headers: { Authorization: `Bearer ${token}` }
                    // });
                    // setUser(response.data);

                    // Simple case: Sirf token ko valid maan rahe hain
                    setUser({ email: "User" }); // Placeholder, actual email backend se aayega
                    setLoading(false);
                } catch (error) {
                    console.error("Token validation failed:", error);
                    localStorage.removeItem('authToken'); // Remove invalid token
                    setToken(null);
                    setLoading(false);
                }
            } else {
                setLoading(false); // No token, so not logged in
            }
        };
        fetchUser();
    }, [token]); // Re-run if token changes

    const login = async (email, password) => {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            const { token: receivedToken, _id, email: userEmail } = response.data;
            setToken(receivedToken);
            setUser({ _id, email: userEmail }); // Store user info
            localStorage.setItem('authToken', receivedToken);
            // Set default Axios header for future requests
            axios.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
            return true; // Login successful
        } catch (error) {
            console.error("Login error:", error.response?.data?.message || error.message);
            alert(`Login failed: ${error.response?.data?.message || 'An error occurred'}`);
            return false; // Login failed
        }
    };

    const register = async (email, password) => {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/register', { email, password });
            const { token: receivedToken, _id, email: userEmail } = response.data;
            setToken(receivedToken);
            setUser({ _id, email: userEmail }); // Store user info
            localStorage.setItem('authToken', receivedToken);
            // Set default Axios header for future requests
            axios.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
            return true; // Registration successful
        } catch (error) {
            console.error("Registration error:", error.response?.data?.message || error.message);
            alert(`Registration failed: ${error.response?.data?.message || 'An error occurred'}`);
            return false; // Registration failed
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('authToken');
        delete axios.defaults.headers.common['Authorization']; // Remove default header
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to use the auth context
export const useAuth = () => useContext(AuthContext);