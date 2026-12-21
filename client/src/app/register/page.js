"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    apiRequest("/api/auth/register", "POST", { name, email, password, role })
      .then((result) => {
        if (result.data) {
          router.push("/login");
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
      <h2>Create Account</h2>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="candidate">I am looking for a job</option>
          <option value="recruiter">I want to hire (recruiter)</option>
        </select>

        <button type="submit" className="btn">Register</button>
      </form>

      <p className="link-text">
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </div>
  );
}
