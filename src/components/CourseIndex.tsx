import { Link } from "react-router-dom";
import { courses } from "../content/courses";
import { orderedCourses } from "../lib/lessonEdits";

export function CourseIndex() {
  return (
    <ol className="course-index">
      {orderedCourses(courses).map((course) => (
        <li key={course.slug}>
          <Link to={`/courses/${course.slug}`}>
            <span className="num">{course.number}</span>
            <span className="titles">
              <span className="kicker">{course.kicker}</span>
              <span className="name">{course.title}</span>
              <span className="summary">{course.summary}</span>
            </span>
            <span className="row-meta">
              <span>
                {course.lessons.length} lesson{course.lessons.length === 1 ? "" : "s"}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
