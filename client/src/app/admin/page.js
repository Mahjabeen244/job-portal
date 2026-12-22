"use client";
import { useState, useEffect } from "react";
import { apiRequest } from "../../lib/api";

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    apiRequest("/api/admin/stats").then((r) => r.data && setStats(r.data));
    apiRequest("/api/admin/users").then((r) => r.data && setUsers(r.data));
    apiRequest("/api/admin/jobs").then((r) => r.data && setJobs(r.data));
  }, []);

  function deleteUser(id) {
    if (!window.confirm("WARNING: this deletes the user AND all their jobs and applications. This cannot be undone. Continue?")) return;

    apiRequest("/api/admin/users/" + id, "DELETE").then((result) => {
      if (result.message === "User deleted successfully") {
        setUsers(users.filter((u) => u._id !== id));
        setMessage("User deleted");
      } else {
        setMessage(result.message);
      }
    });
  }

  function deleteJob(id) {
    if (!window.confirm("Delete this job?")) return;

    apiRequest("/api/admin/jobs/" + id, "DELETE").then((result) => {
      if (result.message === "Job deleted successfully") {
        setJobs(jobs.filter((j) => j._id !== id));
        setMessage("Job deleted");
      } else {
        setMessage(result.message);
      }
    });
  }

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      {message && <div className="success" style={{ marginTop: "14px" }}>{message}</div>}

      {stats && (
        <div className="job-grid" style={{ margin: "20px 0" }}>
          <div className="job-card"><h3>{stats.candidates}</h3><p>Candidates</p></div>
          <div className="job-card"><h3>{stats.recruiters}</h3><p>Recruiters</p></div>
          <div className="job-card"><h3>{stats.jobs}</h3><p>Jobs</p></div>
          <div className="job-card"><h3>{stats.applications}</h3><p>Applications</p></div>
        </div>
      )}

      <h3 style={{ marginTop: "30px" }}>Users</h3>
      {users.map((u) => (
        <div className="details-box" key={u._id}>
          <strong>{u.name}</strong> · {u.email} · <span className="badge pending">{u.role}</span>
          {u.role !== "admin" && u.email !== "rec@test.com" && (
            <div className="row-actions">
              <button className="btn-small btn-danger" onClick={() => deleteUser(u._id)}>Delete user</button>
            </div>
          )}
        </div>
      ))}

      <h3 style={{ marginTop: "30px" }}>Latest 50 jobs</h3>
      {jobs.map((j) => (
        <div className="details-box" key={j._id}>
          <strong>{j.title}</strong> · {j.company} · {j.location}
          <p style={{ fontSize: "13px", color: "#666" }}>
            Posted by {j.postedBy ? j.postedBy.name : "deleted user"}
          </p>
          <div className="row-actions">
            <button className="btn-small btn-danger" onClick={() => deleteJob(j._id)}>Delete job</button>
          </div>
        </div>
      ))}
    </div>
  );
}
