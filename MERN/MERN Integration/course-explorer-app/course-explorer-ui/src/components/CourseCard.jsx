
function CourseCard({ course }) {
  // Render the details of one course returned by the API.
  return (
    <article className="course-card">
      <div className="course-card-top">
        <span className="category-tag">{course.category}</span>
        <span className={`level-tag level-${course.level.toLowerCase()}`}>
          {course.level}
        </span>
      </div>

      <h3>{course.title}</h3>

      <p className="instructor">
        Instructor: {course.instructor}
      </p>

      <div className="course-card-footer">
        <span>
          <strong>{course.durationHours}</strong> hours
        </span>

        <span className="course-id" title={course._id}>
          ID: {course._id.slice(-6)}
        </span>
      </div>
    </article>
  );
}

export default CourseCard;
