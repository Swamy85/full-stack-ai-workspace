import { useState } from "react";

// Initial values used when the form opens or resets.
const initialForm = {
  fullName: "",
  email: "",
  topic: "",
  rating: "5",
  message: ""
};

function FeedbackForm({ onSubmitFeedback }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  // Update only the field the user changes.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));

    // Remove the old error for this field while the user edits it.
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: ""
    }));
  }

  // Validate the form before making the API request.
  function validateForm() {
    const newErrors = {};
    const trimmedName = form.fullName.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      newErrors.fullName = "Enter at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!["Website", "Course", "Support", "Other"].includes(form.topic)) {
      newErrors.topic = "Select a feedback topic.";
    }

    const ratingNumber = Number(form.rating);

    if (
      !Number.isInteger(ratingNumber) ||
      ratingNumber < 1 ||
      ratingNumber > 5
    ) {
      newErrors.rating = "Choose a rating from 1 to 5.";
    }

    if (trimmedMessage.length < 10) {
      newErrors.message = "Enter at least 10 characters.";
    }

    if (trimmedMessage.length > 1000) {
      newErrors.message = "Keep the message within 1000 characters.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    // Do not send the request when local validation fails.
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Convert rating from its input string to a number.
    const feedback = {
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      rating: Number(form.rating)
    };

    // The parent component handles loading, API errors and success.
    const saved = await onSubmitFeedback(feedback);

    // Clear the form only after a successful database save.
    if (saved) {
      setForm(initialForm);
      setErrors({});
    }
  }

  return (
    <form className="feedback-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <span className="eyebrow">YOUR VOICE MATTERS</span>
        <h2>Share your feedback</h2>
        <p>Tell us what went well and what we can improve.</p>
      </div>

      <div className="field">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Enter your name"
          value={form.fullName}
          onChange={handleChange}
          maxLength={80}
          required
        />
        {errors.fullName && (
          <p className="field-error">{errors.fullName}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          maxLength={254}
          required
        />
        {errors.email && <p className="field-error">{errors.email}</p>}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="topic">Feedback topic</label>
          <select
            id="topic"
            name="topic"
            value={form.topic}
            onChange={handleChange}
            required
          >
            <option value="">Select topic</option>
            <option value="Website">Website</option>
            <option value="Course">Course</option>
            <option value="Support">Support</option>
            <option value="Other">Other</option>
          </select>
          {errors.topic && <p className="field-error">{errors.topic}</p>}
        </div>

        <div className="field">
          <label htmlFor="rating">Rating</label>
          <select
            id="rating"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            required
          >
            <option value="1">1 — Poor</option>
            <option value="2">2 — Fair</option>
            <option value="3">3 — Good</option>
            <option value="4">4 — Very good</option>
            <option value="5">5 — Excellent</option>
          </select>
          {errors.rating && <p className="field-error">{errors.rating}</p>}
        </div>
      </div>

      <div className="field">
        <div className="label-row">
          <label htmlFor="message">Your message</label>
          <span>{form.message.length}/1000</span>
        </div>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Tell us about your experience..."
          value={form.message}
          onChange={handleChange}
          maxLength={1000}
          required
        />
        {errors.message && (
          <p className="field-error">{errors.message}</p>
        )}
      </div>

      <button className="submit-button" type="submit">
        Submit feedback <span aria-hidden="true">→</span>
      </button>

      <p className="privacy-note">
        Please do not include passwords or other sensitive information.
      </p>
    </form>
  );
}

export default FeedbackForm;