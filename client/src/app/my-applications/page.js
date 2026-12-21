"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    apiRequest("/api/my-applications")
      .then((result) => {
        if (result.data) {
          setApplications(result.data);
          setMessage(result.data.length === 0 ? "You have not applied to any job yet." : "");
        } else {
          setMessage(result.message);
        }
      })
      .catch(() => setMessage("Cannot connect to the server"));
  }, []);

  return (
    <div className="container">
      <h2>My Applications</h2>
      {message && <p style={{ margin: "20px 0" }}>{message}</p>}

      {applications.map((app) => (
        <div className="details-box" key={app._id}>
          {app.job ? (
            <>
              <h3>{app.job.title}</h3>
              <p className="company">{app.job.company}</p>
              <p>{app.job.location} · {app.job.type}</p>
              <Link href={"/jobs/" + app.job._id} className="view-link">View job</Link>
            </>
          ) : (
            <p>This job was removed.</p>
          )}
          <p style={{ marginTop: "10px" }}>
            Status: <span className={"badge " + app.status}>{app.status}</span>
          </p>
          <p style={{ fontSize: "13px", color: "#666" }}>
            Applied on {new Date(app.appliedAt).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
}
