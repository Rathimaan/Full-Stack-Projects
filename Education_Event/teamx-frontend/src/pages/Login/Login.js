import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import httpService from "../../services/httpService"; // ✅ make sure path is correct

const Login = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [touched, setTouched] = useState({ username: false, password: false });
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const isInvalid = (field) => !formData[field] && touched[field];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleBlur = (e) => {
    setTouched({ ...touched, [e.target.id]: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setTouched({ username: true, password: true });
      return;
    }

    const credentials = {
      username: formData.username,
      password: formData.password,
    };

    try {
      const response = await httpService.post("/api/user/authenticate", credentials);

      const data = response.data;
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("username", data.username);

      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
      setErrorMessage("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <h2>EDUCATIONAL EVENT MANAGEMENT</h2>
      <p id="mess">Please enter your user and password!</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="name@example.com"
            autoComplete="username"
          />
          {isInvalid("username") && (
            <div className="error-message">Username is required</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="*******"
            autoComplete="current-password"
          />
          {isInvalid("password") && (
            <div className="error-message">Password is required</div>
          )}
        </div>

        {errorMessage && <div className="error-message">{errorMessage}</div>}

        <button type="submit">Login</button>
      </form>

      <p>
        Don't have an account?{" "}
        <a href="/register" className="register-link">
          Register here...
        </a>
      </p>
    </div>
  );
};

export default Login;
