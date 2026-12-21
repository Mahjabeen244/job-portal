"use client";
import { useState } from "react";

// used by both "Post job" and "Edit job"
export default function JobForm({ initial, onSubmit, buttonText, error }) {
  const [title, setTitle] = useState(initial.title || "");
  const [company, setCompany] = useState(initial.company || "");
  const [description, setDescription] = useState(initial.description || "");
  const [location, setLocation] = useState(initial.location || "");
  const [type, setType] = useState(initial.type || "full-time");
  const [salary, setSalary] = useState(initial.salary || "");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      title,
      company,
      description,
      location,
      type,
      salary: Number(salary) || 0,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}

      <input
        type="text"
        placeholder="Job title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Company"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="full-time">Full-time</option>
        <option value="part-time">Part-time</option>
        <option value="internship">Internship</option>
        <option value="remote">Remote</option>
      </select>
      <input
        type="number"
        placeholder="Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />
      <textarea
        rows="6"
        placeholder="Job description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit" className="btn">
        {buttonText}
      </button>
    </form>
  );
}
