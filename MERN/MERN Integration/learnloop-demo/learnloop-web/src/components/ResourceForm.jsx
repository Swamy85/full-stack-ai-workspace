
import { useState } from "react";

const initialForm = {
  title: "",
  category: "Web Development",
  resourceType: "Course",
  url: ""
};

function ResourceForm({ onCreate, submitting }) {
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState("");

  // Update the field the user has changed.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  }

  // Validate the input and submit it through the parent component.
  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    if (form.title.trim().length < 3) {
      setFormError("Title must contain at least 3 characters.");
      return;
    }

    if (!form.category.trim()) {
      setFormError("Please choose a category.");
      return;
    }

    try {
      const parsedUrl = new URL(form.url.trim());

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setFormError("Use a valid HTTP or HTTPS URL.");
        return;
      }
    } catch {
      setFormError("Enter a valid resource URL.");
      return;
    }

    try {
      await onCreate({
        title: form.title.trim(),
        category: form.category.trim(),
        resourceType: form.resourceType,
        url: form.url.trim()
      });

      // Clear the form only when the request succeeds.
      setForm(initialForm);
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <form className="resource-form" onSubmit={handleSubmit}>
      <label htmlFor="resource-title">Resource title</label>
      <input
        id="resource-title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. JavaScript Fundamentals"
        maxLength={100}
        required
      />

      <label htmlFor="resource-category">Category</label>
      <select
        id="resource-category"
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option>Web Development</option>
        <option>Programming</option>
        <option>Database</option>
        <option>Data Structures</option>
        <option>Cloud Computing</option>
      </select>

      <label htmlFor="resource-type">Resource type</label>
      <select
        id="resource-type"
        name="resourceType"
        value={form.resourceType}
        onChange={handleChange}
      >
        <option>Course</option>
        <option>Article</option>
        <option>Video</option>
        <option>Documentation</option>
      </select>

      <label htmlFor="resource-url">Resource URL</label>
      <input
        id="resource-url"
        name="url"
        type="url"
        value={form.url}
        onChange={handleChange}
        placeholder="https://example.com/learn"
        required
      />

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Add resource"}
      </button>
    </form>
  );
}

export default ResourceForm;
