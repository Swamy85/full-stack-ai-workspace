
import { useState } from "react";

const initialValues = {
  title: "",
  venue: "",
  ticketPrice: "0"
};

function EventForm({ onCreate, submitting }) {
  const [form, setForm] = useState(initialValues);
  const [formError, setFormError] = useState("");

  // Update the corresponding form field.
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  // Validate input and request event creation.
  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const cleanTitle = form.title.trim();
    const cleanVenue = form.venue.trim();
    const price = Number(form.ticketPrice);

    if (cleanTitle.length < 3) {
      setFormError("Enter an event title with at least 3 characters.");
      return;
    }

    if (cleanVenue.length < 2) {
      setFormError("Enter a venue with at least 2 characters.");
      return;
    }

    if (
      form.ticketPrice.trim() === "" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      setFormError("Enter a valid ticket price of zero or more.");
      return;
    }

    try {
      await onCreate({
        title: cleanTitle,
        venue: cleanVenue,
        ticketPrice: price
      });

      // Reset the form only after successful creation.
      setForm(initialValues);
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <label htmlFor="event-title">Event title</label>
      <input
        id="event-title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. Tech Innovation Summit"
        maxLength={100}
        required
      />

      <label htmlFor="event-venue">Venue</label>
      <input
        id="event-venue"
        name="venue"
        value={form.venue}
        onChange={handleChange}
        placeholder="e.g. Hyderabad"
        required
      />

      <label htmlFor="event-price">Ticket price (₹)</label>
      <input
        id="event-price"
        name="ticketPrice"
        type="number"
        min="0"
        step="0.01"
        value={form.ticketPrice}
        onChange={handleChange}
        required
      />

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? "Creating event..." : "Create event"}
      </button>
    </form>
  );
}

export default EventForm;
