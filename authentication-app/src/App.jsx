
import { useState } from "react";
import "./App.css";
import React from "react";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (isLogin) {
      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {
        localStorage.setItem("loggedIn", "true");
        setLoggedIn(true);
      } else {
        setMessage("Invalid email or password. Please register first.");
      }
    } else {
      if (!name.trim()) {
        setMessage("Please enter your name.");
        return;
      }

      if (savedUser && savedUser.email === email) {
        setMessage("This email is already registered.");
        return;
      }

      localStorage.setItem(
        "user",
        JSON.stringify({ name, email, password })
      );

      setMessage("Registration successful! Please login.");
      setIsLogin(true);
      setPassword("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setMessage("");
  };

  if (loggedIn) {
    const user = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    return (
      <div className="auth-container">
        <div className="auth-card welcome-card">
          <h1>Welcome!</h1>
          <p>You have successfully logged in.</p>
          <h2>{user?.name || "User"}</h2>
          <p>{user?.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>{isLogin ? "Welcome Back" : "Create Account"}</h1>

        <p className="subtitle">
          {isLogin
            ? "Login to access your account"
            : "Register to get started"}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {message && <p className="message">{message}</p>}

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin
            ? "Don't have an account?"
            : "Already registered?"}

          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
