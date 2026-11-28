import { useState } from "react";

import {
  submitApplication
} from "../services/applicationService";

function ApplicationForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    jobTitle: "",
    resume: ""
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // Handle all input changes
  const handleChange = (e) => {

    const {
      name,
      value
    } = e.target;

    setFormData((previousData) => ({
      ...previousData,

      [name]: value
    }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    // Basic validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.jobTitle
    ) {

      setError(
        "Please fill all required fields."
      );

      return;
    }

    try {

      setLoading(true);

      // Send form data to API
      const response =
        await submitApplication(formData);

      console.log(
        "Server response:",
        response
      );

      setSuccess(
        "Application submitted successfully!"
      );

      // Clear form after successful submission
      setFormData({
        name: "",
        email: "",
        jobTitle: "",
        resume: ""
      });

    } catch (error) {

      console.error(error);

      setError(
        "Unable to submit application."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <form
      className="application-form"
      onSubmit={handleSubmit}
    >

      <h2>
        Apply for Job
      </h2>

      <label>
        Full Name
      </label>

      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />

      <label>
        Email
      </label>

      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter your email"
      />

      <label>
        Job Title
      </label>

      <input
        type="text"
        name="jobTitle"
        value={formData.jobTitle}
        onChange={handleChange}
        placeholder="Frontend Developer"
      />

      <label>
        Resume URL
      </label>

      <input
        type="url"
        name="resume"
        value={formData.resume}
        onChange={handleChange}
        placeholder="https://example.com/resume.pdf"
      />

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {success && (
        <p className="success">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Submitting..."
          : "Apply Now"}
      </button>

    </form>
  );
}

export default ApplicationForm;