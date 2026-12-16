
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function UserRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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
      const response = await API.post("/users/register", form);

      localStorage.setItem("userToken", response.data.token);
      localStorage.setItem(
        "userInfo",
        JSON.stringify(response.data.user)
      );
      window.dispatchEvent(new Event("userAuthChanged"));

      setMessage("Registration successful!");

      navigate("/user-login");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-auth-page">
      <form className="user-auth-form" onSubmit={handleSubmit}>
        <h1>Create Account</h1>
        <p>Join JerseyZone and shop your favorite jerseys.</p>

        {message && <p className="auth-message">{message}</p>}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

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
          placeholder="Password (minimum 6 characters)"
          value={form.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating Account..." : "Register"}
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/user-login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default UserRegister;
