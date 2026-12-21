"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    apiRequest("/api/my-jobs")
      .then((result) => {
        if (result.data) {
          setJobs(result.data);
          setMessage(
            result.data.length === 0 ? "You have not posted any job yet." : ""
          );
        } else {
          setMessage(result.message);
        }
      })
      .catch(() => setMessage("Cannot connect to the server"));
  }, []);

  function handleDelete(id) {
    if (!window.confirm("Delete this job?")) return;

    apiRequest("/api/jobs/" + id, "DELETE").then((result) => {
      if (result.message === "Job deleted successfully") {
        setJobs(jobs.filter((job) => job._id !== id));
      } else {
        alert(result.message);
      }
    });
  }

  return (
    <div className="container">
      <div className="top-bar">
        <h2>My Posted Jobs</h2>
        <Link href="/recruiter/new" className="btn-small">
          + Post a job
        </Link>
      </div>

      {message && <p style={{ margin: "20px 0" }}>{message}</p>}

      {jobs.map((job) => (
        <div className="details-box" key={job._id}>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
          <p>
            {job.location} · {job.type} · Salary: {job.salary}
          </p>

          <div className="row-actions">
            <Link
              href={"/recruiter/applicants/" + job._id}
              className="btn-small"
            >
              Applicants
            </Link>
            <Link href={"/recruiter/edit/" + job._id} className="btn-small">
              Edit
            </Link>
            <button
              className="btn-small btn-danger"
              onClick={() => handleDelete(job._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
