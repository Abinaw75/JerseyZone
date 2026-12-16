
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function UserLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await API.post("/users/login", form);

      const { token, user } = response.data;

      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminInfo");

      localStorage.setItem("userToken", token);
      localStorage.setItem("userInfo", JSON.stringify(user));

      window.dispatchEvent(new Event("userAuthChanged"));

      navigate("/user-account");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-auth-page">
      <form className="user-auth-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>

        <p>Login to your JerseyZone account.</p>

        {message && (
          <p className="auth-message">{message}</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p>
          Don't have an account?{" "}
          <Link to="/user-register">Register</Link>
        </p>
        <p>
          Are you an admin?{" "}
          <Link to="/admin-login">Admin Login</Link>
        </p>
      </form>
    </div>
  );
}

export default UserLogin;
