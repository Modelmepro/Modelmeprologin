import { useState } from "react";
import { Link } from "react-router-dom";
import { AccountNeeded } from "../components/AccountNeeded";
import { CourseIndex } from "../components/CourseIndex";
import { LessonLock } from "../components/LessonLock";
import { ScheduleTable } from "../components/ScheduleTable";
import { INCLUDED, PLANS } from "../content/program";
import { usePurchase } from "../context/PurchaseContext";
import { readAdminSession } from "../lib/admin";
import { accountExists } from "../lib/entryGate";
import { withFasheek } from "../lib/publicCopy";
import { usePageTitle } from "../lib/usePageTitle";

const STORAGE_KEY = "mmp.programPage.v1";

type ProgramCopy = {
  eyebrow: string;
  title: string;
  lede: string;
  motto: string;
  upfrontName: string;
  upfrontPrice: string;
  upfrontSummary: string;
  upfrontPoints: string[];
  upfrontButton: string;
  installName: string;
  installPrice: string;
  installSummary: string;
  installButton: string;
  includedTitle: string;
  included: string[];
};

const ORIGINAL: ProgramCopy = {
  eyebrow: "Model Me Pro LLC · Lesson",
  title: "The lesson is $1,200.",
  lede: "One lesson. Two ways to pay the same total. Pay $1,200 upfront, or pay over time on the four-payment plan. The schedule is the plan, not a hidden fee.",
  motto: "You work with Model Me Pro not for Model Me Pro.",
  upfrontName: PLANS.upfront.name,
  upfrontPrice: PLANS.upfront.amountLabel,
  upfrontSummary: PLANS.upfront.summary,
  upfrontPoints: [
    "Due at enrollment.",
    "Same lessons as the four-payment plan.",
    "Lessons open when this plan is chosen.",
  ],
  upfrontButton: "Choose pay in full",
  installName: PLANS.installments.name,
  installPrice: PLANS.installments.amountLabel,
  installSummary: PLANS.installments.summary,
  installButton: "Choose the four-payment plan",
  includedTitle: "Included",
  included: [...INCLUDED],
};

function stringsOf(value: unknown, length: number): string[] | null {
  if (!Array.isArray(value) || value.length !== length || !value.every((item) => typeof item === "string")) {
    return null;
  }
  return value;
}

function isProgramCopy(value: unknown): value is ProgramCopy {
  if (!value || typeof value !== "object") return false;
  const copy = value as Partial<ProgramCopy>;
  const points = stringsOf(copy.upfrontPoints, ORIGINAL.upfrontPoints.length);
  const included = stringsOf(copy.included, ORIGINAL.included.length);
  return (
    typeof copy.eyebrow === "string" &&
    typeof copy.title === "string" &&
    typeof copy.lede === "string" &&
    typeof copy.motto === "string" &&
    typeof copy.upfrontName === "string" &&
    typeof copy.upfrontPrice === "string" &&
    typeof copy.upfrontSummary === "string" &&
    points !== null &&
    typeof copy.upfrontButton === "string" &&
    typeof copy.installName === "string" &&
    typeof copy.installPrice === "string" &&
    typeof copy.installSummary === "string" &&
    typeof copy.installButton === "string" &&
    typeof copy.includedTitle === "string" &&
    included !== null
  );
}

function readCopy(): ProgramCopy {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ORIGINAL;
    const parsed: unknown = JSON.parse(raw);
    return isProgramCopy(parsed) ? parsed : ORIGINAL;
  } catch {
    return ORIGINAL;
  }
}

export function ProgramPage() {
  usePageTitle("The lesson · Model Me Pro");
  const { purchase } = usePurchase();
  const [copy, setCopy] = useState<ProgramCopy>(() => readCopy());
  const [draft, setDraft] = useState<ProgramCopy>(copy);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const shown = editing ? draft : copy;
  const signedIn = accountExists() || purchase !== null || Boolean(readAdminSession());

  function openEditor() {
    setDraft(copy);
    setError("");
    setEditing(true);
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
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

  function setList(field: "upfrontPoints" | "included", index: number, value: string) {
    setDraft((current) => ({
      ...current,
      [field]: current[field].map((item, itemIndex) => (itemIndex === index ? value : item)),
    }));
  }

  if (!signedIn) return <AccountNeeded />;

  return (
    <div className="wrap page-pad program-page">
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
            <label htmlFor="program-eyebrow">Eyebrow</label>
            <input
              id="program-eyebrow"
              value={draft.eyebrow}
              onChange={(event) => setDraft({ ...draft, eyebrow: event.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="program-title">Title</label>
            <input
              id="program-title"
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="program-lede">Introduction</label>
            <textarea
              id="program-lede"
              rows={4}
              value={draft.lede}
              onChange={(event) => setDraft({ ...draft, lede: event.target.value })}
            />
          </div>
          <div className="field">
            <label htmlFor="program-motto">Line</label>
            <input
              id="program-motto"
              value={draft.motto}
              onChange={(event) => setDraft({ ...draft, motto: event.target.value })}
            />
          </div>
        </div>
      ) : (
        <>
          <p className="motto">{shown.motto}</p>
          <LessonLock>
            <CourseIndex />
          </LessonLock>
        </>
      )}

      {editing ? (
      <div className="plan-grid">
        <article className="plan-card">
          {editing ? (
            <>
              <div className="field">
                <label htmlFor="program-upfront-name">Pay in full name</label>
                <input
                  id="program-upfront-name"
                  value={draft.upfrontName}
                  onChange={(event) => setDraft({ ...draft, upfrontName: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="program-upfront-price">Pay in full price</label>
                <input
                  id="program-upfront-price"
                  value={draft.upfrontPrice}
                  onChange={(event) => setDraft({ ...draft, upfrontPrice: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="program-upfront-summary">Pay in full summary</label>
                <textarea
                  id="program-upfront-summary"
                  rows={3}
                  value={draft.upfrontSummary}
                  onChange={(event) => setDraft({ ...draft, upfrontSummary: event.target.value })}
                />
              </div>
              {draft.upfrontPoints.map((point, index) => (
                <div className="field" key={index}>
                  <label htmlFor={`program-upfront-point-${index}`}>Pay in full point {index + 1}</label>
                  <input
                    id={`program-upfront-point-${index}`}
                    value={point}
                    onChange={(event) => setList("upfrontPoints", index, event.target.value)}
                  />
                </div>
              ))}
              <div className="field">
                <label htmlFor="program-upfront-button">Pay in full button</label>
                <input
                  id="program-upfront-button"
                  value={draft.upfrontButton}
                  onChange={(event) => setDraft({ ...draft, upfrontButton: event.target.value })}
                />
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow">{shown.upfrontName}</p>
              <p className="price">{shown.upfrontPrice}</p>
              <p>{shown.upfrontSummary}</p>
              <ul className="plain-list">
                {shown.upfrontPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link className="btn btn-solid" to="/checkout?plan=upfront">
                {shown.upfrontButton}
              </Link>
            </>
          )}
        </article>
        <article className="plan-card" id="four-payment-plan">
          {editing ? (
            <>
              <div className="field">
                <label htmlFor="program-install-name">Four-payment name</label>
                <input
                  id="program-install-name"
                  value={draft.installName}
                  onChange={(event) => setDraft({ ...draft, installName: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="program-install-price">Four-payment price</label>
                <input
                  id="program-install-price"
                  value={draft.installPrice}
                  onChange={(event) => setDraft({ ...draft, installPrice: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="program-install-summary">Four-payment summary</label>
                <textarea
                  id="program-install-summary"
                  rows={3}
                  value={draft.installSummary}
                  onChange={(event) => setDraft({ ...draft, installSummary: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="program-install-button">Four-payment button</label>
                <input
                  id="program-install-button"
                  value={draft.installButton}
                  onChange={(event) => setDraft({ ...draft, installButton: event.target.value })}
                />
              </div>
            </>
          ) : (
            <>
              <p className="eyebrow">{shown.installName}</p>
              <p className="price">{shown.installPrice}</p>
              <p>{shown.installSummary}</p>
              <ScheduleTable />
              <Link className="btn btn-line" to="/checkout?plan=installments">
                {shown.installButton}
              </Link>
            </>
          )}
        </article>
      </div>
      ) : null}

      <div className="included">
        <div>
          {editing ? (
            <>
              <div className="field">
                <label htmlFor="program-included-title">Included heading</label>
                <input
                  id="program-included-title"
                  value={draft.includedTitle}
                  onChange={(event) => setDraft({ ...draft, includedTitle: event.target.value })}
                />
              </div>
              {draft.included.map((item, index) => (
                <div className="field" key={index}>
                  <label htmlFor={`program-included-${index}`}>Included {index + 1}</label>
                  <textarea
                    id={`program-included-${index}`}
                    rows={2}
                    value={item}
                    onChange={(event) => setList("included", index, event.target.value)}
                  />
                </div>
              ))}
            </>
          ) : (
            <>
              <h2>{shown.includedTitle}</h2>
              <ul className="stack">
                {shown.included.map((item) => (
                  <li key={item}>{withFasheek(item)}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
