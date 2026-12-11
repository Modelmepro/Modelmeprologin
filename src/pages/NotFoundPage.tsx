import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

const ORIGINAL = {
  eyebrow: "404",
  title: "This page is not here.",
  lede: "That address does not match a page on this site.",
  home: "Home",
  courses: "Lessons",
};

export function NotFoundPage() {
  usePageTitle("Not found · Model Me Pro");
  const editor = usePageCopy("mmp.page.notFound.v1", ORIGINAL);
  const copy = editor.shown;

  return (
    <div className="wrap not-found">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <p className="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p className="lede">{copy.lede}</p>
      <div className="actions">
        <Link className="btn btn-solid" to="/">
          {copy.home}
        </Link>
        <Link className="btn btn-line" to="/courses">
          {copy.courses}
        </Link>
      </div>
    </div>
  );
}
