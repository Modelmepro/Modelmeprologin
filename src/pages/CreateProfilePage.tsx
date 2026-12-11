import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { PageHeader } from "../components/PageHeader";
import { PuzzleCaptcha } from "../components/PuzzleCaptcha";
import { EMAIL_CONFIRMATION, pauseAuthAdoption, signInOrRegister, signOutAccount } from "../lib/accountAuth";
import { readFreeProfile, saveFreeProfile } from "../lib/feed";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

export function CreateProfilePage() {
  usePageTitle("Create profile · Model Me Pro");
  const editor = usePageCopy("mmp.page.createProfile.v1", {
    eyebrow: "Free",
    title: "Create profile",
    lede: "A free profile does not open the feed. Full access still needs the lesson, or a verified agency.",
    nameLabel: "Name",
    stageLabel: "Stage name",
    hint: "Use your name, a stage name, or both. Either one is enough.",
    save: "Save profile",
  });
  const copy = editor.shown;
  const navigate = useNavigate();
  const existing = readFreeProfile();
  const [name, setName] = useState(existing?.name ?? "");
  const [stageName, setStageName] = useState(existing?.stageName ?? "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase());
  const nameReady = name.trim().length >= 2 || stageName.trim().length >= 2;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (!solved) {
      setError("Solve the puzzle before saving.");
      return;
    }
    if (!agreed) {
      setError("Check the box before saving.");
      return;
    }
    if (!nameReady) {
      setError("Enter a name or a stage name.");
      return;
    }
    if (!emailReady) {
      setError("Enter an email.");
      return;
    }
    if (password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }
    const displayName = stageName.trim().length >= 2 ? stageName.trim() : name.trim();
    const release = pauseAuthAdoption();
    setBusy(true);
    try {
      const outcome = await signInOrRegister({
        email,
        password,
        role: "model",
        displayName,
      });
      setPassword("");
      if (outcome.status === "confirm") {
        setError("");
        setNotice(EMAIL_CONFIRMATION);
        return;
      }
      if (outcome.status === "error") {
        setError(outcome.message);
        return;
      }
      if (outcome.role === "admin") {
        await signOutAccount();
        setError("This email is an admin account. Use admin sign in.");
        return;
      }
      if (outcome.role === "agent") {
        await signOutAccount();
        setError("This email is an agent account. Use agency registration.");
        return;
      }
      const saved = saveFreeProfile({ name, stageName });
      if (!saved) {
        setError("Enter a name or a stage name.");
        return;
      }
      navigate("/profile");
    } catch {
      setError("The profile could not be saved.");
    } finally {
      setBusy(false);
      release();
    }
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
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <form className="checkout-form" onSubmit={(event) => void onSubmit(event)}>
        <div className="field">
          <label htmlFor="profile-name">{copy.nameLabel}</label>
          <input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="profile-stage">{copy.stageLabel}</label>
          <input
            id="profile-stage"
            value={stageName}
            onChange={(event) => setStageName(event.target.value)}
          />
        </div>
        <p className="fineprint">{copy.hint}</p>
        <div className="field">
          <label htmlFor="profile-email">Email</label>
          <input
            id="profile-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="profile-password">Password</label>
          <input
            id="profile-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        <label className="check account-terms" htmlFor="account-terms">
          <input
            id="account-terms"
            type="checkbox"
            checked={agreed}
            onChange={(event) => setAgreed(event.target.checked)}
            required
          />
          <span>
            <Link to="/terms">Terms of Service</Link>
            {", "}
            <Link to="/privacy">Privacy</Link>
            {", "}
            <Link to="/terms#property-rights">property rights</Link>
            {", and "}
            <Link to="/terms#refund-policy">refund policy</Link>
          </span>
        </label>
        <PuzzleCaptcha solved={solved} onSolved={setSolved} />
        {notice ? <p role="status">{notice}</p> : null}
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-solid" type="submit" disabled={!agreed || !solved || !emailReady || password.length < 8 || !nameReady || busy}>
          {copy.save}
        </button>
      </form>
    </div>
  );
}
