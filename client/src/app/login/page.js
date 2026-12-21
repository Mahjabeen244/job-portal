"use client";
import { useState } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    apiRequest("/api/auth/login", "POST", { email, password })
      .then((result) => {
        if (result.token) {
          localStorage.setItem("token", result.token);
          localStorage.setItem("user", JSON.stringify(result.data));
          window.location.href = "/";
        } else {
          setError(result.message);
        }
      })
      .catch(() => {
        setError("Cannot connect to the server");
      });
  }

  return (
    <div className="form-box">
      <h2>Login</h2>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn">Login</button>
      </form>

      <p className="link-text">
        New here? <Link href="/register">Create an account</Link>
      </p>
    </div>
  );
}
