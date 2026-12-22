"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiRequest } from "../../../../lib/api";

export default function ApplicantsPage() {
  const params = useParams();
  const [applicants, setApplicants] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    apiRequest("/api/jobs/" + params.id + "/applicants")
      .then((result) => {
        if (result.data) {
          setApplicants(result.data);
          setMessage(result.data.length === 0 ? "No applicants yet." : "");
        } else {
          setMessage(result.message);
        }
      })
      .catch(() => setMessage("Cannot connect to the server"));
  }, [params.id]);

  function changeStatus(applicationId, newStatus) {
    apiRequest("/api/applications/" + applicationId + "/status", "PUT", {
      status: newStatus,
    }).then((result) => {
      if (result.data) {
        // update only this application in the list
        setApplicants(
          applicants.map((a) =>
            a._id === applicationId ? { ...a, status: newStatus } : a
          )
        );
      } else {
        alert(result.message);
      }
    });
  }

  return (
    <div className="container">
      <Link href="/recruiter">← Back to dashboard</Link>
      <h2 style={{ marginTop: "14px" }}>Applicants</h2>

      {message && <p style={{ margin: "20px 0" }}>{message}</p>}

      {applicants.map((a) => (
        <div className="details-box" key={a._id}>
          <h3>{a.applicant ? a.applicant.name : "Deleted user"}</h3>
          <p>{a.applicant && a.applicant.email}</p>
          <p style={{ margin: "10px 0" }}>
            {a.coverLetter || "No cover letter"}
          </p>

          {/* resume link: opens the saved PDF from the backend */}
          {a.resume ? (
            <p style={{ marginBottom: "10px" }}>
              <a
                href={process.env.NEXT_PUBLIC_API_URL + "/uploads/" + a.resume}
                target="_blank"
                rel="noreferrer"
                className="view-link"
              >
                View resume (PDF)
              </a>
            </p>
          ) : (
            <p style={{ marginBottom: "10px", color: "#666" }}>
              No resume uploaded
            </p>
          )}

          <p>
            Status: <span className={"badge " + a.status}>{a.status}</span>
          </p>

          <div className="row-actions">
            <select
              className="status-select"
              value={a.status}
              onChange={(e) => changeStatus(a._id, e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
