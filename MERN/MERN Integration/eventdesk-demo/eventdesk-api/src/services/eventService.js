
import Event from "../models/Event.js";

// Custom error for invalid business input.
export class ServiceError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "ServiceError";
    this.statusCode = statusCode;
  }
}

// Return all events, with the most recently created first.
export async function listEvents() {
  return Event.find().sort({ createdAt: -1 });
}

// Apply business rules and persist a new event.
export async function createEvent(eventInput) {
  const { title, venue, ticketPrice } = eventInput;

  // Check that the required text fields are strings.
  if (typeof title !== "string" || typeof venue !== "string") {
    throw new ServiceError("Title and venue must be text.");
  }

  // Trim text before applying business rules.
  const cleanTitle = title.trim();
  const cleanVenue = venue.trim();

  if (cleanTitle.length < 3) {
    throw new ServiceError("Event title must contain at least 3 characters.");
  }

  if (cleanTitle.length > 100) {
    throw new ServiceError("Event title cannot exceed 100 characters.");
  }

  if (cleanVenue.length < 2) {
    throw new ServiceError("Venue must contain at least 2 characters.");
  }

  // Reject blank strings, missing values, and non-numeric prices.
  if (
    ticketPrice === undefined ||
    ticketPrice === null ||
    String(ticketPrice).trim() === "" ||
    !Number.isFinite(Number(ticketPrice))
  ) {
    throw new ServiceError("Ticket price must be a valid number.");
  }

  const price = Number(ticketPrice);

  if (price < 0) {
    throw new ServiceError("Ticket price cannot be negative.");
  }

  // Save a clean record using the Mongoose model.
  return Event.create({
    title: cleanTitle,
    venue: cleanVenue,
    ticketPrice: price
  });
}
