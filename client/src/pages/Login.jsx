import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    console.log("LOGIN RESPONSE:", res.data);

    localStorage.setItem("token", res.data.token);

    console.log("TOKEN SAVED:", localStorage.getItem("token"));

    navigate("/dashboard", { replace: true });

  } catch (error) {
    console.log("LOGIN ERROR:", error.response?.data);
    alert("Login failed");
  }
};




  return (
    <div style={{ padding: "50px" }}>
      <h2>Cheminova Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
