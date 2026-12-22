"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
const [resume, setResume] = useState(null);

export default function JobDetailsPage() {
  const params = useParams();
  const [job, setJob] = useState(null);
  const [user, setUser] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));

    apiRequest("/api/jobs/" + params.id)
      .then((result) => {
        if (result.data) {
          setJob(result.data);
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"));
  }, [params.id]);

  function handleApply(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    apiRequest("/api/jobs/" + params.id + "/apply", "POST", { coverLetter })
      .then((result) => {
        if (result.data) {
          setSuccess("Applied successfully! Track it in My Applications.");
          setCoverLetter("");
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"));
  }

  if (!job) {
    return (
      <div className="container">
        {error ? <div className="error">{error}</div> : <p>Loading...</p>}
      </div>
    );
  }

  return (
    <div className="container">
      <Link href="/jobs">← Back to jobs</Link>

      <div className="details-box">
        <h2>{job.title}</h2>
        <p className="company">{job.company}</p>
        <p>
          {job.location} · {job.type} · Salary: {job.salary}
        </p>
        {job.postedBy && <p>Posted by: {job.postedBy.name}</p>}

        <h3 style={{ marginTop: "20px" }}>Description</h3>
        <p>{job.description}</p>
      </div>

      <div className="details-box">
        {!user && (
          <p>
            Please <Link href="/login">login</Link> as a candidate to apply.
          </p>
        )}

        {user && user.role !== "candidate" && (
          <p>Only candidates can apply for jobs.</p>
        )}

        {user && user.role === "candidate" && (
          <form onSubmit={handleApply}>
            <h3>Apply for this job</h3>
            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}
            <textarea
              placeholder="Write a short cover letter"
              rows="5"
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
            />
            <button type="submit" className="btn">
              Apply now
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
