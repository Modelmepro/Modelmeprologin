import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { Crumbs } from "../components/Crumbs";
import { LessonBody } from "../components/LessonBody";
import { LessonLock } from "../components/LessonLock";
import { getCourse, getLesson, nextCourse } from "../content/courses";
import { usePurchase } from "../context/PurchaseContext";
import { subscribeLessonEdits } from "../lib/lessonEdits";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";
import { NotFoundPage } from "./NotFoundPage";

export function LessonPage() {
  const { courseSlug, lessonSlug } = useParams();
  const [, setRevision] = useState(0);
  useEffect(() => subscribeLessonEdits(() => setRevision((v) => v + 1)), []);
  const course = getCourse(courseSlug);
  const lesson = course ? getLesson(course, lessonSlug) : undefined;
  const { isOpen } = usePurchase();
  const original = {
    title: lesson?.title ?? "",
    dek: lesson?.dek ?? "",
  };
  const editor = usePageCopy(
    course && lesson ? `mmp.page.lesson.${course.slug}.${lesson.slug}.v1` : "mmp.page.lesson.missing.v1",
    original,
  );
  const copy = editor.shown;
  usePageTitle(lesson && course ? `${copy.title} · Model Me Pro` : "Not found · Model Me Pro");

  if (!course || !lesson) return <NotFoundPage />;

  const index = course.lessons.findIndex((item) => item.slug === lesson.slug);
  const previous = index > 0 ? course.lessons[index - 1] : undefined;
  const next = index < course.lessons.length - 1 ? course.lessons[index + 1] : undefined;
  const followingCourse = nextCourse(course.slug);

  return (
    <div className="wrap page-pad lesson-page">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <div className="lesson-layout">
        <article>
          <Crumbs
            items={[
              { to: "/courses", label: "Lessons" },
              { to: `/courses/${course.slug}`, label: course.title },
              { label: copy.title },
            ]}
          />
          <p className="eyebrow">
            {course.title} · Lesson {index + 1} of {course.lessons.length}
          </p>
          <h1>{copy.title}</h1>
          <p className="lede">{copy.dek}</p>
          <p className="fineprint">{lesson.minutes} min read</p>
          <LessonLock>
            <LessonBody blocks={lesson.blocks} />
            {lesson.media && lesson.media.length > 0 ? (
              <div className="lesson-media">
                {lesson.media.map((item) =>
                  item.kind === "image" ? (
                    <img key={item.id} src={item.dataUrl} alt={item.name} />
                  ) : (
                    <video key={item.id} src={item.dataUrl} controls />
                  ),
                )}
              </div>
            ) : null}
          </LessonLock>
          {isOpen ? (
            <nav className="pager" aria-label="Lesson">
              {previous ? (
                <Link to={`/courses/${course.slug}/${previous.slug}`}>
                  <span className="eyebrow">Previous</span>
                  {previous.title}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link to={`/courses/${course.slug}/${next.slug}`}>
                  <span className="eyebrow">Next</span>
                  {next.title}
                </Link>
              ) : followingCourse ? (
                <Link to={`/courses/${followingCourse.slug}`}>
                  <span className="eyebrow">Next lesson</span>
                  {followingCourse.title}
                </Link>
              ) : (
                <Link to="/courses">
                  <span className="eyebrow">Done</span>
                  All lessons
                </Link>
              )}
            </nav>
          ) : null}
        </article>
        <aside className="lesson-rail">
          <p className="eyebrow">In this lesson</p>
          <ol>
            {course.lessons.map((item) => (
              <li key={item.slug}>
                <Link
                  to={`/courses/${course.slug}/${item.slug}`}
                  aria-current={item.slug === lesson.slug ? "page" : undefined}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
          <Link to={`/courses/${course.slug}`}>Lesson overview</Link>
        </aside>
      </div>
    </div>
  );
}
