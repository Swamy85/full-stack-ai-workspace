
import mongoose from "mongoose";

// Define the structure of an event document in MongoDB.
const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required."],
      trim: true,
      minlength: [3, "Event title must contain at least 3 characters."],
      maxlength: [100, "Event title cannot exceed 100 characters."]
    },

    venue: {
      type: String,
      required: [true, "Event venue is required."],
      trim: true,
      minlength: [2, "Venue must contain at least 2 characters."]
    },

    ticketPrice: {
      type: Number,
      required: [true, "Ticket price is required."],
      min: [0, "Ticket price cannot be negative."]
    }
  },
  {
    // Automatically manage createdAt and updatedAt timestamps.
    timestamps: true
  }
);

// Mongoose maps this model to the "events" collection by default.
const Event = mongoose.model("Event", eventSchema);

export default Event;
