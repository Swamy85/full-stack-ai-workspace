
function EventCard({ event }) {
  // Format the ticket price for display.
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(event.ticketPrice);

  // Format the event creation date.
  const createdDate = event.createdAt
    ? new Date(event.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    : "Recently added";

  return (
    <article className="event-card">
      <div className="event-icon" aria-hidden="true">
        <span>✦</span>
      </div>

      <div className="event-card-content">
        <p className="event-label">EVENT</p>
        <h3>{event.title}</h3>

        <p className="event-venue">
          <span aria-hidden="true">⌖</span> {event.venue}
        </p>

        <div className="event-card-footer">
          <strong>{formattedPrice}</strong>
          <span>Added {createdDate}</span>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
