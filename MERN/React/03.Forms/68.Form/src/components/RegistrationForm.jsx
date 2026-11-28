import { useState } from "react";
import { validateForm } from "../utils/validation";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    experience: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Update input state
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear field-specific error as user types
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Perform validation check
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    // Stop submission if errors exist
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    console.log("Valid form data:", formData);
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      experience: ""
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="form-container">
      <h1>Job Registration</h1>
      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter 10-digit phone"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        {/* Job Role */}
        <div className="form-group">
          <label>Job Role</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="">Select Role</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="MERN Developer">MERN Developer</option>
          </select>
          {errors.role && <p className="error">{errors.role}</p>}
        </div>

        {/* Experience */}
        <div className="form-group">
          <label>Experience</label>
          <input
            type="text"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="e.g. Fresher / 2 Years"
          />
          {errors.experience && <p className="error">{errors.experience}</p>}
        </div>

        <div className="buttons">
          <button type="submit" className="submit-btn">Submit</button>
          <button type="button" className="reset-btn" onClick={handleReset}>Reset</button>
        </div>
      </form>

      {/* Success Output Card */}
      {submitted && (
        <div className="success">
          <h2>Registration Successful!</h2>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
          <p><strong>Role:</strong> {formData.role}</p>
          <p><strong>Experience:</strong> {formData.experience}</p>
        </div>
      )}
    </div>
  );
}

export default RegistrationForm;