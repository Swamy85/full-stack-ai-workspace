import { useState } from 'react';

function JobApplication() {
  // 1. Separate state for live form input vs. saved submitted data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skills: '',
    experience: ''
  });

  // Stores the frozen snapshot upon submission
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ✅ Spread operator creates a fresh copy so future form changes won't affect it
    setSubmittedData({ ...formData });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>Job Application Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Full Name"
        />
        <br /><br />
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <br /><br />
        <input
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="Skills"
        />
        <br /><br />
        <input
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          placeholder="Experience"
        />
        <br /><br />
        <button type="submit">Submit Application</button>
      </form>

      {/* Render the saved snapshot, NOT the live formData state */}
      {submittedData && (
        <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc' }}>
          <h3>Application Submitted Snapshot!</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Skills:</strong> {submittedData.skills}</p>
          <p><strong>Experience:</strong> {submittedData.experience}</p>
        </div>
      )}
    </div>
  );
}

export default JobApplication;