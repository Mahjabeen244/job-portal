"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [user, setUser] = useState(null);

  // read the saved user from the browser once, when the page loads
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(JSON.parse(saved));
    }
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.assign("/login");
  }

  return (
    <div className="navbar">
      <Link href="/" className="logo">
        JobPortal
      </Link>

      <div>
        <Link href="/jobs">Jobs</Link>

        {!user && (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}

        {user && user.role === "candidate" && (
          <Link href="/my-applications">My Applications</Link>
        )}

        {user && user.role === "recruiter" && (
          <Link href="/recruiter">Dashboard</Link>
        )}

        {user && user.role === "admin" && <Link href="/admin">Admin Panel</Link>}

        {user && (
          <>
            <span style={{ marginLeft: "20px" }}>{user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}
