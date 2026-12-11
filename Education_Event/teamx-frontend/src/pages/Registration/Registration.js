import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Registration.css"; // Move your CSS to this file

const Registration = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [touched, setTouched] = useState({});
  const [responseMessage, setResponseMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const navigate = useNavigate();

  const isValid = () => {
    return (
      form.username.trim() &&
      form.email.trim().match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/) &&
      form.password.trim() &&
      form.role
    );
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid()) {
      setTouched({ username: true, email: true, password: true, role: true });
      return;
    }

    try {
     const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:5000";
     const res = await fetch(`${apiUrl}/api/user/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Registration failed");

      setResponseMessage("Registration successful!");
      setShowMessage(true);
      navigate("/");
    } catch (err) {
      setResponseMessage("Registration failed. Please try again.");
      setShowMessage(true);
    }
  };

  return (
    <div className="registration-container">
      <h2>Register</h2>
      <p id="mess">Please enter your details here</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            name="username"
            id="username"
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            onBlur={() => handleBlur("username")}
          />
          {touched.username && !form.username && (
            <div className="error-message">Username is required.</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            name="email"
            id="email"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
          />
          {touched.email &&
            (!form.email ? (
              <div className="error-message">Email is required.</div>
            ) : !form.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/) && (
              <div className="error-message">Valid email is required.</div>
            ))}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            name="password"
            id="password"
            type="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
            onBlur={() => handleBlur("password")}
          />
          {touched.password && !form.password && (
            <div className="error-message">Password is required.</div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="role">Role:</label>
          <select
            name="role"
            id="role"
            value={form.role}
            onChange={handleChange}
            onBlur={() => handleBlur("role")}
          >
            <option value="">-- Select Role --</option>
            <option value="institution">Institution</option>
            <option value="educator">Educator</option>
            <option value="student">Student</option>
          </select>
          {touched.role && !form.role && (
            <div className="error-message">Role is required.</div>
          )}
        </div>

        <button type="submit" disabled={!isValid()}>
          Submit
        </button>
      </form>

      <p>
        <a href="/" className="login-link">
          Login Instead?
        </a>
      </p>

      {showMessage && <div className="response-message">{responseMessage}</div>}
    </div>
  );
};

export default Registration;
