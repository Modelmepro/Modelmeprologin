import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { FASHEEK_NAME, FASHEEK_URL } from "../lib/publicCopy";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

const STORAGE_KEY = "mmp.contributorSubmission.v1";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContributePage() {
  usePageTitle("Contribute · Model Me Pro");
  const editor = usePageCopy("mmp.page.contribute.v1", {
    eyebrow: "Model Me Pro",
    title: "Contributor submission",
    recorded: "Submitted.",
    submit: "Submit",
  });
  const copy = editor.shown;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [kind, setKind] = useState("");
  const [note, setNote] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!agreed) return;
    if (name.trim().length < 2 || !EMAIL_PATTERN.test(email.trim()) || kind.trim().length < 2) {
      setError("Enter your name, email, and what you are submitting.");
      return;
    }
    const record = {
      name: name.trim(),
      email: email.trim(),
      kind: kind.trim(),
      note: note.trim(),
      recordedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      setError("The submission could not be saved.");
      return;
    }
    setError("");
    setRecorded(true);
    setName("");
    setEmail("");
    setKind("");
    setNote("");
    setAgreed(false);
  }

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
      <header className="page-header">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
      </header>
      {recorded ? <p>{copy.recorded}</p> : null}
      <form className="checkout-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="contribute-name">Name</label>
          <input
            id="contribute-name"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            maxLength={80}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="contribute-email">Email</label>
          <input
            id="contribute-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            maxLength={120}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="contribute-kind">What you are submitting</label>
          <input
            id="contribute-kind"
            type="text"
            name="kind"
            value={kind}
            maxLength={160}
            onChange={(event) => setKind(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="contribute-note">File note or text</label>
          <textarea
            id="contribute-note"
            name="note"
            rows={5}
            value={note}
            maxLength={4000}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <label className="check">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
          />
          <span>
            I confirm that I own or have written permission to submit all attached materials, and I
            agree to the <Link to="/terms">Terms of Service</Link> of Model Me Pro LLC, granting
            Model Me Pro LLC the right to publish and promote my submission and likeness in{" "}
            <a href={FASHEEK_URL} target="_blank" rel="noopener noreferrer">
              {FASHEEK_NAME}
            </a>
            .
          </span>
        </label>
        <button className="btn btn-solid" type="submit" disabled={!agreed}>
          {copy.submit}
        </button>
      </form>
    </div>
  );
}
