import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { PageHeader } from "../components/PageHeader";
import { PLAIN_LIMITS } from "../content/program";
import { withFasheek } from "../lib/publicCopy";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

const REMOVED_FACT_KEYS = [
  "companyLabel",
  "companyValue",
  "whatLabel",
  "whatValue",
  "notLabel",
  "notValue",
  "eventsLabel",
  "eventsValue",
  "magazineLabel",
  "magazineValue",
];

function stripRemovedAboutFacts() {
  try {
    const raw = localStorage.getItem("mmp.page.about.v1");
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return;
    const record = parsed as Record<string, unknown>;
    let changed = false;
    for (const key of REMOVED_FACT_KEYS) {
      if (key in record) {
        delete record[key];
        changed = true;
      }
    }
    if (changed) localStorage.setItem("mmp.page.about.v1", JSON.stringify(record));
  } catch {
    return;
  }
}

const ORIGINAL = {
  eyebrow: "About the company",
  title: "About the lesson.",
  lede: "Model Me Pro LLC offers a lesson for exposure, features in Fasheek magazine, and real opportunities. It is not an agency.",
  p1: "You learn how to pose, how to walk, how to handle a camera, how to edit a portfolio, and how to talk with other models, with agencies that reach out, and with people you meet. Goals and focus are part of the work.",
  p2: "You may be invited to events with first class flights, hotels, and food covered, and the possibility of a feature in Fasheek magazine. Professional photo shoots can be part of that invitation. Travel is an opportunity, not a promise.",
  p3: "The lesson is how you do this work.",
  limitsEyebrow: "The company",
  limitsTitle: "Not an agency.",
  limits: [...PLAIN_LIMITS],
};

export function AboutPage() {
  usePageTitle("About · Model Me Pro");
  stripRemovedAboutFacts();
  const editor = usePageCopy("mmp.page.about.v1", ORIGINAL);
  const copy = editor.shown;

  return (
    <div className="wrap page-pad">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <div className="prose">
        <p>{withFasheek(copy.p1)}</p>
        <p>{withFasheek(copy.p2)}</p>
        <p>{withFasheek(copy.p3)}</p>
      </div>
      <section className="section">
        <div className="section-head">
          <p className="eyebrow">{copy.limitsEyebrow}</p>
          <h2>{copy.limitsTitle}</h2>
        </div>
        <ul className="limits">
          {copy.limits.map((item, index) => (
            <li key={ORIGINAL.limits[index]}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
