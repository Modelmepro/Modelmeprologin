import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { CourseIndex } from "../components/CourseIndex";
import { LessonLock } from "../components/LessonLock";
import { PageHeader } from "../components/PageHeader";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

const ORIGINAL = {
  eyebrow: "Six written lessons",
  openTitle: "Come read them slowly.",
  openLede:
    "Posing, runway, networking, on-camera presence, portfolio prep, and peer support, plus goals, focus, and self work.",
};

export function CoursesPage() {
  usePageTitle("Lessons · Model Me Pro");
  const editor = usePageCopy("mmp.page.courses.v1", ORIGINAL);
  const copy = editor.shown;

  return (
    <div className="wrap page-pad lessons-page">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <PageHeader
        eyebrow={copy.eyebrow}
        title={copy.openTitle}
        lede={copy.openLede}
      />
      <LessonLock>
        <CourseIndex />
      </LessonLock>
    </div>
  );
}
