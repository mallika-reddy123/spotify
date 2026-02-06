import React, { useState } from "react";
import cookie from "js-cookie";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./index.css";

const Login = () => {
  const { login } = React.useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter valid details");
      return;
    }

    const loginApiUrl = "https://apis.ccbp.in/login";
    const userDetails = { username, password };
    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    };

    try {
      const response = await fetch(loginApiUrl, options);
      const data = await response.json();

      if (response.ok && data.jwt_token) {
        cookie.set("jwt_token", data.jwt_token, { expires: 30 });
        login(username);
        navigate("/home");
      } else {
        setError(data.error_msg || "Login failed. Try again.");
      }
    } catch {
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-overlay"></div>
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-circle">
            <img
              src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTqxtmaRjflish9djBX6QSMnKk787vqj7AK25zcWO_3VDhezatS"
              alt=""
            />
          </div>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
            className="login-input"
          />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="login-input"
          />

          <label className="login-checkbox-label">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
              className="login-checkbox"
            />
            <span>Show Password</span>
          </label>

          <button type="submit" className="login-button">
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
