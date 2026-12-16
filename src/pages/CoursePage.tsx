import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { LessonLock } from "../components/LessonLock";
import { Crumbs } from "../components/Crumbs";
import { getCourse } from "../content/courses";
import { subscribeLessonEdits } from "../lib/lessonEdits";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function CoursePage() {
  const { courseSlug } = useParams();
  const [, setRevision] = useState(0);
  useEffect(() => subscribeLessonEdits(() => setRevision((v) => v + 1)), []);
  const course = getCourse(courseSlug);
  const original = {
    eyebrow: course ? `Lesson ${course.number} · ${course.kicker}` : "",
    title: course?.title ?? "",
    summary: course?.summary ?? "",
  };
  const editor = usePageCopy(course ? `mmp.page.course.${course.slug}.v1` : "mmp.page.course.missing.v1", original);
  const copy = editor.shown;
  usePageTitle(course ? `${copy.title} · Model Me Pro` : "Not found · Model Me Pro");

  if (!course) return <NotFoundPage />;

  const minutes = course.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);

  return (
    <div className="wrap page-pad course-page">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <Crumbs
        items={[
          { to: "/courses", label: "Lessons" },
          { label: copy.title },
        ]}
      />
      <p className="eyebrow">{copy.eyebrow}</p>
      <header className="page-header tight">
        <h1>{copy.title}</h1>
        <p className="lede">{copy.summary}</p>
        <p className="fineprint">
          {course.lessons.length} lessons · about {minutes} minutes
        </p>
      </header>
      <LessonLock>
        <ol className="lesson-list">
          {course.lessons.map((lesson, index) => (
            <li key={lesson.slug}>
              <Link to={`/courses/${course.slug}/${lesson.slug}`}>
                <span className="num">0{index + 1}</span>
                <span>
                  <span className="name">{lesson.title}</span>
                  <span className="summary">{lesson.dek}</span>
                </span>
                <span className="row-meta">{lesson.minutes} min</span>
              </Link>
            </li>
          ))}
        </ol>
      </LessonLock>
    </div>
  );
}
