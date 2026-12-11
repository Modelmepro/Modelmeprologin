import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/PageHeader";
import { WELCOME } from "../content/welcome";
import { withFasheek } from "../lib/publicCopy";
import { usePageTitle } from "../lib/usePageTitle";

const STORAGE_KEY = "mmp.howItWorks.v1";

type StepCopy = { title: string; body: string };

type HowCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  steps: StepCopy[];
  bandEyebrow: string;
  bandTitle: string;
  bandLink: string;
};

const STEP_NUMBERS = ["01", "02", "03", "04"];
const PAYMENT_LINE = "When Payment is Complete.";
const PLATFORM_LINE =
  "Our Platform is more than a lesson plan, we offer connection, networking and peer support.";

function keptLine(index: number, body: string): string | null {
  if (index === 1 && !body.includes(PAYMENT_LINE)) return PAYMENT_LINE;
  if (index === 2 && !body.includes(PLATFORM_LINE)) return PLATFORM_LINE;
  return null;
}

const ORIGINAL: HowCopy = {
  eyebrow: "How it works",
  title: "Four steps.",
  lede: "Model Me Pro is much more than just the average modeling lesson plan. You pay for the lesson, do the lesson work, and if you stand out you will be eligible for first class flights, luxury hotels, professional photo shoots, features in Fasheek magazine and all meals covered. Plus you can get the opportunity to attend high end, upscale events you only dreamed of.",
  steps: [
    {
      title: "Create an account",
      body: "Once you create your account you will see the lesson plan.",
    },
    {
      title: "Now you're in",
      body: WELCOME,
    },
    {
      title: "VIP Platform",
      body: "Once you have built and grown your portfolio on our platform there will be agencies that gain access to your profiles to contact you for contracting so stay involved and dedicated to the daily challenges. Treat every connection like a new opportunity for growth.",
    },
    {
      title: "Future you",
      body: "At networking events the people you meet can be your future connection into the industry, make sure to follow up with them for yourself. Model Me Pro coaches you for that exposure. You can achieve income through gaining the right attention. We look forward to placing you in the right place at the right time.",
    },
  ],
  bandEyebrow: "Choose you",
  bandTitle: "Today",
  bandLink: "Your account",
};

function isStep(value: unknown): value is StepCopy {
  if (!value || typeof value !== "object") return false;
  const step = value as Partial<StepCopy>;
  return typeof step.title === "string" && typeof step.body === "string";
}

function isHowCopy(value: unknown): value is HowCopy {
  if (!value || typeof value !== "object") return false;
  const copy = value as Partial<HowCopy>;
  return (
    typeof copy.eyebrow === "string" &&
    typeof copy.title === "string" &&
    typeof copy.lede === "string" &&
    Array.isArray(copy.steps) &&
    copy.steps.length === ORIGINAL.steps.length &&
    copy.steps.every(isStep) &&
    typeof copy.bandEyebrow === "string" &&
    typeof copy.bandTitle === "string" &&
    typeof copy.bandLink === "string"
  );
}

function readCopy(): HowCopy {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ORIGINAL;
    const parsed: unknown = JSON.parse(raw);
    return isHowCopy(parsed) ? parsed : ORIGINAL;
  } catch {
    return ORIGINAL;
  }
}

function writeCopy(copy: HowCopy) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
}

export function HowItWorksPage() {
  usePageTitle("How it works · Model Me Pro");
  const [copy, setCopy] = useState<HowCopy>(() => readCopy());
  const [draft, setDraft] = useState<HowCopy>(copy);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  function openEditor() {
    setDraft(copy);
    setError("");
    setEditing(true);
  }

  function save() {
    try {
      writeCopy(draft);
    } catch {
      setError("The edit could not be saved.");
      return;
    }
    setCopy(draft);
    setEditing(false);
    setError("");
  }

  function restore() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setError("The original copy could not be restored.");
      return;
    }
    setCopy(ORIGINAL);
    setDraft(ORIGINAL);
    setEditing(false);
    setError("");
  }

  function updateStep(index: number, field: keyof StepCopy, value: string) {
    setDraft((current) => ({
      ...current,
      steps: current.steps.map((step, stepIndex) => (stepIndex === index ? { ...step, [field]: value } : step)),
    }));
  }

  const shown = editing ? draft : copy;

  return (
    <>
      <div className="wrap page-pad">
        <div className="page-edit">
          {editing ? (
            <div className="buyer-picks">
              <button type="button" className="btn btn-solid" onClick={save}>
                Save
              </button>
              <button type="button" onClick={restore}>
                Restore original
              </button>
              <button type="button" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="buyer-picks">
              <button type="button" className="btn btn-line" onClick={openEditor}>
                Edit
              </button>
              <button type="button" onClick={restore}>
                Restore original
              </button>
            </div>
          )}
          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}
        </div>
        {editing ? (
          <div className="checkout-form">
            <div className="field">
              <label htmlFor="how-eyebrow">Eyebrow</label>
              <input
                id="how-eyebrow"
                value={draft.eyebrow}
                onChange={(event) => setDraft({ ...draft, eyebrow: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="how-title">Title</label>
              <input
                id="how-title"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="how-lede">Introduction</label>
              <textarea
                id="how-lede"
                rows={3}
                value={draft.lede}
                onChange={(event) => setDraft({ ...draft, lede: event.target.value })}
              />
            </div>
          </div>
        ) : (
          <PageHeader eyebrow={shown.eyebrow} title={shown.title} lede={shown.lede} />
        )}
        <ol className="steps">
          {shown.steps.map((step, index) => (
            <li key={STEP_NUMBERS[index]}>
              <span className="n">{STEP_NUMBERS[index]}</span>
              <div>
                {editing ? (
                  <>
                    <div className="field">
                      <label htmlFor={`how-step-${index}-title`}>Step {STEP_NUMBERS[index]} title</label>
                      <input
                        id={`how-step-${index}-title`}
                        value={step.title}
                        onChange={(event) => updateStep(index, "title", event.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor={`how-step-${index}-body`}>Step {STEP_NUMBERS[index]} text</label>
                      <textarea
                        id={`how-step-${index}-body`}
                        rows={4}
                        value={step.body}
                        onChange={(event) => updateStep(index, "body", event.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <h2>{withFasheek(step.title)}</h2>
                    <p>{withFasheek(step.body)}</p>
                    {keptLine(index, step.body) ? <p>{keptLine(index, step.body)}</p> : null}
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <section className="ink-band">
        <div className="wrap ink-band-inner">
          <div>
            {editing ? (
              <>
                <div className="field">
                  <label htmlFor="how-band-eyebrow">Closing eyebrow</label>
                  <input
                    id="how-band-eyebrow"
                    value={draft.bandEyebrow}
                    onChange={(event) => setDraft({ ...draft, bandEyebrow: event.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="how-band-title">Closing title</label>
                  <input
                    id="how-band-title"
                    value={draft.bandTitle}
                    onChange={(event) => setDraft({ ...draft, bandTitle: event.target.value })}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="eyebrow">{shown.bandEyebrow}</p>
                <h2>{shown.bandTitle}</h2>
              </>
            )}
          </div>
          {editing ? (
            <div className="field">
              <label htmlFor="how-band-link">Link label</label>
              <input
                id="how-band-link"
                value={draft.bandLink}
                onChange={(event) => setDraft({ ...draft, bandLink: event.target.value })}
              />
            </div>
          ) : (
            <Link className="btn btn-light" to="/profile">
              {shown.bandLink}
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
