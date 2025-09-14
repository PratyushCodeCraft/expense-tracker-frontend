import { useState } from "react";
import axios from "axios";

const Auth = ({ setIsAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";
      const res = await axios.post(url, { email, password });
      
      localStorage.setItem("token", res.data.token);
      setIsAuthenticated(true);
      setMessage("");
    } catch (error) {
      setMessage(error.response.data.message || "Something went wrong.");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isLogin ? "Login" : "Register"}</button>
      </form>
      {message && <p style={{ color: "red", marginTop: "10px" }}>{message}</p>}
      <button onClick={() => setIsLogin(!isLogin)} style={{ marginTop: "10px", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>
        {isLogin ? "Need to register?" : "Already have an account?"}
      </button>
    </div>
  );
};

export default Auth;