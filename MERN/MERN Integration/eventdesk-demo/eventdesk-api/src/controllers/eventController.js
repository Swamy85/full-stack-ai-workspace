
import {
  listEvents,
  createEvent
} from "../services/eventService.js";

// GET /api/events
export async function getEvents(req, res) {
  const events = await listEvents();

  return res.status(200).json({
    success: true,
    count: events.length,
    data: events
  });
}

// POST /api/events
export async function postEvent(req, res) {
  const event = await createEvent(req.body);

  return res.status(201).json({
    success: true,
    message: "Event created successfully.",
    data: event
  });
}
