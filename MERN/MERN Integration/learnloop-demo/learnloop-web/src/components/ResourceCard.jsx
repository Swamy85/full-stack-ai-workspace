
function ResourceCard({ resource }) {
  // Show a readable resource type.
  const resourceType = resource.resourceType;

  return (
    <article className="resource-card">
      <div className="resource-card-heading">
        <span className="resource-type">{resourceType}</span>
        <span className="resource-category">{resource.category}</span>
      </div>

      <h3>{resource.title}</h3>

      <p className="resource-description">
        A learning resource in {resource.category}.
      </p>

      <a
        className="resource-link"
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Open resource <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export default ResourceCard;
