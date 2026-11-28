
import { useState } from "react";

const initialForm = {
  title: "",
  instructor: "",
  category: "Web Development",
  durationHours: "6",
  level: "Beginner"
};

function CourseForm({ onCreateCourse, submitting }) {
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState("");

  // Update only the field the user changed.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  // Validate the form before sending it to the backend.
  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (form.title.trim().length < 3) {
      setFormError("Enter a course title with at least 3 characters.");
      return;
    }

    if (form.instructor.trim().length < 2) {
      setFormError("Enter an instructor name with at least 2 characters.");
      return;
    }

    const duration = Number(form.durationHours);

    if (!Number.isFinite(duration) || duration < 1) {
      setFormError("Duration must be at least 1 hour.");
      return;
    }

    try {
      // Pass clean data to the parent component.
      await onCreateCourse({
        title: form.title.trim(),
        instructor: form.instructor.trim(),
        category: form.category,
        durationHours: duration,
        level: form.level
      });

      // Reset the form after a successful save.
      setForm(initialForm);
    } catch (error) {
      // Show the error returned by the parent/API.
      setFormError(error.message);
    }
  }

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Course title</label>
      <input
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. React Fundamentals"
        maxLength={100}
        required
      />

      <label htmlFor="instructor">Instructor name</label>
      <input
        id="instructor"
        name="instructor"
        value={form.instructor}
        onChange={handleChange}
        placeholder="e.g. Ananya Rao"
        required
      />

      <label htmlFor="category">Category</label>
      <select
        id="category"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option>Web Development</option>
        <option>Programming</option>
        <option>Database</option>
        <option>Data Science</option>
        <option>Cloud Computing</option>
      </select>

      <label htmlFor="durationHours">Duration (hours)</label>
      <input
        id="durationHours"
        name="durationHours"
        type="number"
        min="1"
        step="1"
        value={form.durationHours}
        onChange={handleChange}
        required
      />

      <label htmlFor="level">Difficulty level</label>
      <select
        id="level"
        name="level"
        value={form.level}
        onChange={handleChange}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving course..." : "Add course"}
      </button>
    </form>
  );
}

export default CourseForm;
