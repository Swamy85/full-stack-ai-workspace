import { useState } from "react";

function RegistrationForm() {
  // Store all form fields in one object
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    experience: ""
  });

  // Track whether the form was submitted
  const [submitted, setSubmitted] = useState(false);

  // Handle all input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Hide success message if user edits the form again
    setSubmitted(false);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // For now, just show the submitted data
    console.log("Form Data:", formData);

    setSubmitted(true);
  };

  // Reset the form
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      experience: ""
    });

    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <h1>Job Registration</h1>

      <form onSubmit={handleSubmit}>

        {/* Full Name */}
        <label>Full Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        {/* Email */}
        <label>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />

        {/* Phone */}
        <label>Phone</label>

        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
        />

        {/* Job Role */}
        <label>Job Role</label>

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="Frontend Developer">
            Frontend Developer
          </option>
          <option value="Backend Developer">
            Backend Developer
          </option>
          <option value="MERN Developer">
            MERN Developer
          </option>
        </select>

        {/* Experience */}
        <label>Experience</label>

        <input
          type="text"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          placeholder="e.g. Fresher"
        />

        <div className="buttons">

          <button type="submit">
            Submit
          </button>

          <button
            type="button"
            onClick={handleReset}
          >
            Reset
          </button>

        </div>
      </form>

      {/* Display submitted data */}
      {submitted && (
        <div className="success">

          <h2>Registration Successful</h2>

          <p>
            <strong>Name:</strong> {formData.name}
          </p>

          <p>
            <strong>Email:</strong> {formData.email}
          </p>

          <p>
            <strong>Phone:</strong> {formData.phone}
          </p>

          <p>
            <strong>Role:</strong> {formData.role}
          </p>

          <p>
            <strong>Experience:</strong>{" "}
            {formData.experience}
          </p>

        </div>
      )}
    </div>
  );
}

export default RegistrationForm;