"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "../../../lib/api";
import JobForm from "../../../components/JobForm";

export default function NewJobPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  function handleCreate(data) {
    setError("");
    apiRequest("/api/jobs", "POST", data)
      .then((result) => {
        if (result.data) {
          router.push("/recruiter");
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"));
  }

  return (
    <div className="form-box" style={{ maxWidth: "600px" }}>
      <h2>Post a Job</h2>
      <JobForm initial={{}} onSubmit={handleCreate} buttonText="Post job" error={error} />
    </div>
  );
}
