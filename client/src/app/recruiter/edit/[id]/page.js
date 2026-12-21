"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { apiRequest } from "../../../../lib/api";
import JobForm from "../../../../components/JobForm";

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/api/jobs/" + params.id)
      .then((result) => {
        if (result.data) setJob(result.data);
        else setError(result.message);
      })
      .catch(() => setError("Cannot connect to the server"));
  }, [params.id]);

  function handleUpdate(data) {
    setError("");
    apiRequest("/api/jobs/" + params.id, "PUT", data)
      .then((result) => {
        if (result.data) {
          router.push("/recruiter");
        } else {
          setError(result.message);
        }
      })
      .catch(() => setError("Cannot connect to the server"));
  }

  // wait until the job is loaded, so the form starts with the old values
  if (!job) {
    return (
      <div className="container">
        {error ? <div className="error">{error}</div> : <p>Loading...</p>}
      </div>
    );
  }

  return (
    <div className="form-box" style={{ maxWidth: "600px" }}>
      <h2>Edit Job</h2>
      <JobForm
        initial={job}
        onSubmit={handleUpdate}
        buttonText="Save changes"
        error={error}
      />
    </div>
  );
}
