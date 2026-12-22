"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [message, setMessage] = useState("");

  // asks the backend for jobs of one page, using the filters
  function loadJobs(pageNumber) {
    const query =
      "?search=" +
      encodeURIComponent(search) +
      "&location=" +
      encodeURIComponent(location) +
      "&type=" +
      type +
      "&page=" +
      pageNumber +
      "&limit=6";

    apiRequest("/api/jobs" + query)
      .then((result) => {
        if (result.data) {
          setJobs(result.data);
          setTotalPages(result.totalPages);
          setMessage(result.data.length === 0 ? "No jobs found" : "");
        } else {
          setMessage(result.message);
        }
      })
      .catch(() => {
        setMessage("Cannot connect to the server");
      });
  }

  // runs when the page opens and every time the page number changes
  useEffect(() => {
    loadJobs(page);
  }, [page]);

  function handleSearch(e) {
    e.preventDefault();
    if (page === 1) {
      loadJobs(1);
    } else {
      setPage(1); // this triggers useEffect, which loads page 1
    }
  }

  return (
    <div className="container">
      <h2>Find Jobs</h2>

      <form className="filter-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Job title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">All types</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="internship">Internship</option>
          <option value="remote">Remote</option>
        </select>
        <button type="submit">Search</button>
      </form>

      {message && <p style={{ margin: "20px 0" }}>{message}</p>}

      <div className="job-grid">
        {jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <h3>{job.title}</h3>
            <p className="company">{job.company}</p>
            <p>
              {job.location} · {job.type}
            </p>
            <p>Salary: {job.salary > 0 ? job.salary : "Not disclosed"}</p>
            <Link href={"/jobs/" + job._id} className="view-link">
              View details
            </Link>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}
