import { useEffect, useState, type FormEvent } from "react";
import QRCode from "qrcode";
import { Navigate } from "react-router-dom";
import { courses, type LessonBlock } from "../content/courses";
import { readFileAsDataUrl, readAgencies, readMasterCode, readModelDirectory, removeModelProfile, replaceMasterCode, setAgencyStatus, subscribeAgency } from "../lib/agencyPortal";
import { EMAIL_CONFIRMATION, pauseAuthAdoption, signInOrRegister, signOutAccount } from "../lib/accountAuth";
import {
  addAdmin,
  readAddedAdmins,
  removeAddedAdmin,
  signInFounder,
  signOutAdmin,
  subscribeAdmin,
  useAdminSession,
} from "../lib/admin";
import { removeBuyerProfile, readProfiles, subscribeDirectory } from "../lib/demoDirectory";
import { clearFreeProfile, readFreeProfile, subscribeFeed } from "../lib/feed";
import { LessonBody } from "../components/LessonBody";
import { PuzzleCaptcha } from "../components/PuzzleCaptcha";
import { addCourse, applyLessonEdit, lessonsForCourse, orderedCourses, restoreLessonEdit, saveCourseOrder, saveCourseTitle, saveLessonEdit, subscribeLessonEdits, type LessonEdit } from "../lib/lessonEdits";
import { authenticatorMatches, confirmTotp, ensureTotp, formatSecret, otpauthUri, readTotp, type StoredTotp } from "../lib/totp";
import { usePageTitle } from "../lib/usePageTitle";

const FILE_LIMIT = 1_200_000;

function useRevision(): number {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const bump = () => setRevision((value) => value + 1);
    const stopAdmin = subscribeAdmin(bump);
    const stopLessons = subscribeLessonEdits(bump);
    const stopAgency = subscribeAgency(bump);
    const stopDirectory = subscribeDirectory(bump);
    const stopFeed = subscribeFeed(bump);
    return () => {
      stopAdmin();
      stopLessons();
      stopAgency();
      stopDirectory();
      stopFeed();
    };
  }, []);
  return revision;
}

function draftFor(courseSlug: string, lessonSlug: string): LessonEdit | null {
  const course = courses.find((item) => item.slug === courseSlug);
  const lesson = course ? lessonsForCourse(course).find((item) => item.slug === lessonSlug) : undefined;
  if (!course || !lesson) return null;
  const current = applyLessonEdit(course.slug, lesson);
  return {
    courseSlug,
    lessonSlug,
    title: current.title,
    dek: current.dek,
    blocks: current.blocks,
    media: current.media ?? [],
  };
}

function AuthenticatorQr({ value }: { value: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    let alive = true;
    void QRCode.toDataURL(value, {
      margin: 1,
      width: 168,
      errorCorrectionLevel: "M",
      color: { dark: "#140e22", light: "#ffffff" },
    })
      .then((url) => {
        if (alive) setSrc(url);
      })
      .catch(() => {
        if (alive) setSrc("");
      });
    return () => {
      alive = false;
    };
  }, [value]);
  if (!src) return null;
  return (
    <div className="totp-qr">
      <img src={src} alt="Authenticator setup code" />
    </div>
  );
}

function ModelPreview({
  courseSlug,
  lessonSlug,
  draft,
}: {
  courseSlug: string;
  lessonSlug: string;
  draft: LessonEdit | null;
}) {
  const course = courses.find((item) => item.slug === courseSlug);
  const lessons = course ? lessonsForCourse(course) : [];
  const lesson = lessons.find((item) => item.slug === lessonSlug);
  if (!course || !lesson) return null;
  const shown = draft
    ? { ...lesson, title: draft.title, dek: draft.dek, blocks: draft.blocks, media: draft.media }
    : applyLessonEdit(courseSlug, lesson);
  const index = lessons.findIndex((item) => item.slug === lesson.slug);
  return (
    <article className="model-preview" aria-label="What a model sees after purchase">
      <p className="eyebrow">What a model sees after purchase</p>
      <p className="eyebrow">
        {course.title} · Lesson {index + 1} of {lessons.length}
      </p>
      <h1>{shown.title}</h1>
      <p className="lede">{shown.dek}</p>
      <p className="fineprint">{shown.minutes} min read</p>
      <LessonBody blocks={shown.blocks} />
      {shown.media && shown.media.length > 0 ? (
        <div className="lesson-media">
          {shown.media.map((item) =>
            item.kind === "image" ? (
              <img key={item.id} src={item.dataUrl} alt={item.name} />
            ) : (
              <video key={item.id} src={item.dataUrl} controls />
            ),
          )}
        </div>
      ) : null}
    </article>
  );
}

export function AdminLoginPage() {
  usePageTitle("Admin · Model Me Pro");
  const session = useAdminSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authCode, setAuthCode] = useState("");
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const needsCode = readTotp()?.confirmed === true;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (!solved) {
      setError("Solve the puzzle before signing in.");
      return;
    }
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      setError("Enter an email.");
      return;
    }
    if (password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }
    if (needsCode && !/^\d{6}$/.test(authCode.trim())) {
      setError("Enter the 6-digit authenticator code.");
      return;
    }
    const release = pauseAuthAdoption();
    setBusy(true);
    try {
      const outcome = await signInOrRegister({
        email: normalized,
        password,
        role: "admin",
        displayName: "Founder",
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
      if (outcome.role !== "admin") {
        await signOutAccount();
        setError("That account is not an admin.");
        return;
      }
      if (needsCode && !(await authenticatorMatches(authCode))) {
        await signOutAccount();
        setError("That authenticator code does not match.");
        return;
      }
      setError("");
      signInFounder();
    } finally {
      setBusy(false);
      release();
    }
  }

  if (session) return <Navigate to="/admin" replace />;

  const ready =
    !busy &&
    solved &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim().toLowerCase()) &&
    password.length >= 8 &&
    (!needsCode || /^\d{6}$/.test(authCode.trim()));

  return (
    <div className="wrap page-pad">
      <header className="page-header">
        <p className="eyebrow">Admin</p>
        <h1>Admin sign in</h1>
        <p className="lede">This is not a model account and not an agent account.</p>
        <p>
          {needsCode
            ? "Enter the email, password, and the current authenticator code."
            : "Enter the email and password. The first admin account is created here."}
        </p>
      </header>
      <form className="checkout-form" onSubmit={(event) => void onSubmit(event)}>
        <div className="field">
          <label htmlFor="admin-email">Email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {needsCode ? (
          <div className="field">
            <label htmlFor="admin-auth-code">Authenticator code</label>
            <input
              id="admin-auth-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              spellCheck={false}
              value={authCode}
              onChange={(event) => setAuthCode(event.target.value)}
            />
          </div>
        ) : null}
        <PuzzleCaptcha solved={solved} onSolved={setSolved} />
        {notice ? <p role="status">{notice}</p> : null}
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-solid" type="submit" disabled={!ready}>
          Sign in
        </button>
      </form>
    </div>
  );
}

export function AdminHomePage() {
  usePageTitle("Admin · Model Me Pro");
  const session = useAdminSession();
  const revision = useRevision();
  const [draft, setDraft] = useState<LessonEdit | null>(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [adminName, setAdminName] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [nextMaster, setNextMaster] = useState("");
  const [authCode, setAuthCode] = useState("");
  const [totp, setTotp] = useState<StoredTotp>(() => ensureTotp());
  const [showSetupSecret, setShowSetupSecret] = useState(false);
  const [preview, setPreview] = useState<{ courseSlug: string; lessonSlug: string } | null>(null);
  const [courseTitle, setCourseTitle] = useState<{ slug: string; title: string } | null>(null);
  const [planSlug, setPlanSlug] = useState(() => orderedCourses(courses)[0]?.slug ?? "");
  const [orderNumbers, setOrderNumbers] = useState<Record<string, string>>({});
  void revision;

  if (!session) return <Navigate to="/admin/login" replace />;

  const free = readFreeProfile();
  const buyers = readProfiles();
  const directory = readModelDirectory();
  const agencies = readAgencies();
  const admins = readAddedAdmins();

  function updateBlock(index: number, text: string) {
    setDraft((current) => {
      if (!current) return current;
      const blocks = current.blocks.map((block, blockIndex) => {
        if (blockIndex !== index) return block;
        if (block.type === "list") return block;
        return { ...block, text };
      });
      return { ...current, blocks };
    });
  }

  function addParagraph() {
    setDraft((current) => {
      if (!current) return current;
      const block: LessonBlock = { type: "p", text: "" };
      return { ...current, blocks: [...current.blocks, block] };
    });
  }

  async function onFile(file: File | undefined) {
    if (!file || !draft) return;
    const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : "";
    if (!kind) {
      setError("Upload a picture or a video.");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file, FILE_LIMIT);
      setDraft({
        ...draft,
        media: [...draft.media, { id: crypto.randomUUID(), name: file.name, kind, dataUrl }],
      });
      setError("");
    } catch {
      setError("That file is too large.");
    }
  }

  function editLesson(nextCourse: string, nextLesson: string) {
    setDraft(draftFor(nextCourse, nextLesson));
    setPreview({ courseSlug: nextCourse, lessonSlug: nextLesson });
  }

  function submitListed(nextCourse: string, nextLesson: string) {
    const edit =
      draft && draft.courseSlug === nextCourse && draft.lessonSlug === nextLesson
        ? draft
        : draftFor(nextCourse, nextLesson);
    if (!edit) return;
    try {
      saveLessonEdit(edit);
    } catch {
      setError("The lesson could not be saved.");
      return;
    }
    setPreview({ courseSlug: nextCourse, lessonSlug: nextLesson });
    setError("");
    setNote("Lesson saved.");
  }

  function saveLesson() {
    if (!draft) return;
    try {
      saveLessonEdit(draft);
    } catch {
      setError("The lesson could not be saved.");
      return;
    }
    setError("");
    setNote("Lesson saved.");
  }

  function restoreLesson() {
    if (!draft) return;
    restoreLessonEdit(draft.courseSlug, draft.lessonSlug);
    setDraft(draftFor(draft.courseSlug, draft.lessonSlug));
    setNote("Lesson restored.");
  }

  async function onConfirmTotp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(authCode.trim())) {
      setError("Enter the 6-digit authenticator code.");
      return;
    }
    const matches = await authenticatorMatches(authCode);
    if (!matches) {
      setError("That authenticator code does not match.");
      return;
    }
    const saved = confirmTotp();
    if (!saved) {
      setError("The authenticator is not set up on this browser.");
      return;
    }
    setTotp(saved);
    setShowSetupSecret(false);
    setAuthCode("");
    setError("");
    setNote("Authenticator is ready. The master code is unchanged.");
  }

  async function onChangeMaster(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = nextMaster.trim();
    if (!trimmed) {
      setError("Enter the new code.");
      return;
    }
    if (!/^\d{6}$/.test(authCode.trim())) {
      setError("Enter the 6-digit authenticator code.");
      return;
    }
    const current = readMasterCode();
    if (current && trimmed === current) {
      setError("That is already the master code.");
      return;
    }
    if (readAddedAdmins().some((admin) => admin.code === trimmed)) {
      setError("That code is already an admin.");
      return;
    }
    const matches = await authenticatorMatches(authCode);
    if (!matches) {
      setError("That authenticator code does not match.");
      return;
    }
    replaceMasterCode(trimmed);
    setNextMaster("");
    setAuthCode("");
    setError("");
    setNote("Master code saved. The previous code no longer signs in.");
  }

  function onAddAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = addAdmin(adminName, adminCode);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setAdminName("");
    setAdminCode("");
    setError("");
    setNote("Admin added. There is still no public signup.");
  }

  const groups = orderedCourses(courses);
  const plan = groups.find((group) => group.slug === planSlug) ?? groups[0];

  function saveOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ranked = groups.map((group, index) => {
      const raw = orderNumbers[group.slug];
      const value = raw === undefined || raw.trim() === "" ? index + 1 : Number(raw);
      return { slug: group.slug, index, place: Number.isFinite(value) ? value : index + 1 };
    });
    ranked.sort((a, b) => a.place - b.place || a.index - b.index);
    saveCourseOrder(courses, ranked.map((item) => item.slug));
    setOrderNumbers({});
    setNote("Lesson order saved.");
    setError("");
  }

  return (
    <div className="wrap page-pad admin-home">
      <header className="page-header">
        <p className="eyebrow">Admin</p>
        <h1>{session.name}</h1>
        <p className="lede">Signed in as admin. This is not a model account and not an agent account.</p>
      </header>
      <button type="button" className="btn btn-line" onClick={signOutAdmin}>
        Sign out
      </button>
      <section className="section" aria-label="Master code">
        <h2>Master code</h2>
        {totp.confirmed ? (
          <>
            <p>Enter a new code and the current authenticator code. The current master code keeps working until this is saved.</p>
            <form className="checkout-form" onSubmit={(event) => void onChangeMaster(event)}>
              <div className="field">
                <label htmlFor="next-master-code">New code</label>
                <input
                  id="next-master-code"
                  value={nextMaster}
                  autoComplete="off"
                  onChange={(event) => setNextMaster(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="master-auth-code">Authenticator code</label>
                <input
                  id="master-auth-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  spellCheck={false}
                  value={authCode}
                  onChange={(event) => setAuthCode(event.target.value)}
                />
              </div>
              <button className="btn btn-solid" type="submit" disabled={!nextMaster.trim() || !/^\d{6}$/.test(authCode.trim())}>
                Save master code
              </button>
            </form>
          </>
        ) : (
          <>
            <p>Add Model Me Pro in an authenticator app. Scan this code to pair it. It stays on this page until the first code matches.</p>
            <AuthenticatorQr value={otpauthUri(totp.secret)} />
            <p>
              <button
                type="button"
                className="btn btn-line"
                aria-expanded={showSetupSecret}
                onClick={() => setShowSetupSecret((current) => !current)}
              >
                {showSetupSecret ? "Hide setup secret" : "Show setup secret"}
              </button>
            </p>
            {showSetupSecret ? (
              <p>
                Setup secret
                <code className="totp-secret">{formatSecret(totp.secret)}</code>
              </p>
            ) : null}
            <form className="checkout-form" onSubmit={(event) => void onConfirmTotp(event)}>
              <div className="field">
                <label htmlFor="setup-auth-code">Authenticator code</label>
                <input
                  id="setup-auth-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  spellCheck={false}
                  value={authCode}
                  onChange={(event) => setAuthCode(event.target.value)}
                />
              </div>
              <button className="btn btn-solid" type="submit" disabled={!/^\d{6}$/.test(authCode.trim())}>
                Confirm authenticator
              </button>
            </form>
          </>
        )}
      </section>
      {note ? <p>{note}</p> : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}

      <section className="section" aria-label="Lesson plans">
        <h2>Lesson plans</h2>
        <div className="field">
          <label htmlFor="admin-plan">Lesson plan</label>
          <select
            id="admin-plan"
            value={plan?.slug ?? ""}
            onChange={(event) => {
              const slug = event.target.value;
              setPlanSlug(slug);
              setDraft((current) => (current?.courseSlug === slug ? current : null));
              setPreview((current) => (current?.courseSlug === slug ? current : null));
              setCourseTitle((current) => (current?.slug === slug ? current : null));
            }}
          >
            {groups.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          className="btn btn-solid"
          onClick={() => {
            const created = addCourse(courses);
            setPlanSlug(created.slug);
            setCourseTitle({ slug: created.slug, title: created.title });
            setDraft(null);
            setPreview(null);
          }}
        >
          Add lesson
        </button>
        <form className="plan-order-form" aria-label="Lesson plan order" onSubmit={saveOrder}>
          <ol className="plan-order">
            {groups.map((group, index) => (
              <li key={group.slug}>
                <label htmlFor={`plan-order-${group.slug}`}>{group.title}</label>
                <input
                  id={`plan-order-${group.slug}`}
                  type="number"
                  min={1}
                  inputMode="numeric"
                  aria-label={`${group.title} order`}
                  value={orderNumbers[group.slug] ?? String(index + 1)}
                  onChange={(event) => setOrderNumbers((current) => ({ ...current, [group.slug]: event.target.value }))}
                />
              </li>
            ))}
          </ol>
          <button type="submit" className="btn btn-solid">
            Save order
          </button>
        </form>
        {plan ? (
            <div>
              <div className="admin-course-row">
                <h3>{plan.title}</h3>
                <button type="button" className="btn btn-line" onClick={() => setCourseTitle({ slug: plan.slug, title: plan.title })}>
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => {
                    saveCourseTitle(plan.slug, courseTitle?.slug === plan.slug ? courseTitle.title : plan.title);
                    setNote("Lesson saved.");
                    setError("");
                  }}
                >
                  Submit
                </button>
              </div>
              {courseTitle?.slug === plan.slug ? (
                <div className="field">
                  <label htmlFor="admin-course-title">Title</label>
                  <input
                    id="admin-course-title"
                    value={courseTitle.title}
                    onChange={(event) => setCourseTitle({ slug: plan.slug, title: event.target.value })}
                  />
                </div>
              ) : null}
              <ol className="admin-lesson-list">
                {plan.lessons.map((lesson) => {
                  const shown = applyLessonEdit(plan.slug, lesson);
                  return (
                    <li key={lesson.slug}>
                      <span className="lesson-name">{shown.title}</span>
                      <button type="button" className="btn btn-line" onClick={() => editLesson(plan.slug, lesson.slug)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-line"
                        onClick={() => setPreview({ courseSlug: plan.slug, lessonSlug: lesson.slug })}
                      >
                        View
                      </button>
                      <button type="button" className="btn btn-solid" onClick={() => submitListed(plan.slug, lesson.slug)}>
                        Submit
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
        ) : null}
        {preview ? (
          <ModelPreview
            courseSlug={preview.courseSlug}
            lessonSlug={preview.lessonSlug}
            draft={draft && draft.courseSlug === preview.courseSlug && draft.lessonSlug === preview.lessonSlug ? draft : null}
          />
        ) : null}
        {draft ? (
          <div className="checkout-form" aria-label="Lesson editor">
            <div className="field">
              <label htmlFor="admin-lesson-title">Title</label>
              <input
                id="admin-lesson-title"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="admin-lesson-dek">Introduction</label>
              <textarea
                id="admin-lesson-dek"
                rows={3}
                value={draft.dek}
                onChange={(event) => setDraft({ ...draft, dek: event.target.value })}
              />
            </div>
            {draft.blocks.map((block, index) =>
              block.type === "list" ? (
                <div className="field" key={`list-${index}`}>
                  <label htmlFor={`admin-list-title-${index}`}>List title</label>
                  <input
                    id={`admin-list-title-${index}`}
                    value={block.title}
                    onChange={(event) => {
                      const title = event.target.value;
                      setDraft({
                        ...draft,
                        blocks: draft.blocks.map((item, itemIndex) =>
                          itemIndex === index && item.type === "list" ? { ...item, title } : item,
                        ),
                      });
                    }}
                  />
                  <label htmlFor={`admin-block-${index}`}>Written list</label>
                  <textarea
                    id={`admin-block-${index}`}
                    rows={4}
                    value={block.items.join("\n")}
                    onChange={(event) => {
                      const items = event.target.value.split("\n");
                      setDraft({
                        ...draft,
                        blocks: draft.blocks.map((item, itemIndex) =>
                          itemIndex === index && item.type === "list" ? { ...item, items } : item,
                        ),
                      });
                    }}
                  />
                </div>
              ) : (
                <div className="field" key={`${block.type}-${index}`}>
                  <label htmlFor={`admin-block-${index}`}>
                    {block.type === "h" ? "Heading" : block.type === "quote" ? "Quote" : "Written lesson"}
                  </label>
                  <textarea
                    id={`admin-block-${index}`}
                    rows={block.type === "h" ? 2 : 4}
                    value={block.text}
                    onChange={(event) => updateBlock(index, event.target.value)}
                  />
                </div>
              ),
            )}
            <button type="button" className="btn btn-line" onClick={addParagraph}>
              Add a paragraph
            </button>
            <div className="field">
              <label htmlFor="admin-media">Picture or video</label>
              <input
                id="admin-media"
                type="file"
                accept="image/*,video/*"
                onChange={(event) => {
                  void onFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </div>
            {draft.media.length > 0 ? (
              <ul className="lesson-media">
                {draft.media.map((item) => (
                  <li key={item.id}>
                    {item.kind === "image" ? <img src={item.dataUrl} alt={item.name} /> : <video src={item.dataUrl} controls />}
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, media: draft.media.filter((media) => media.id !== item.id) })}
                    >
                      Remove {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="buyer-picks">
              <button type="button" className="btn btn-solid" onClick={saveLesson}>
                Save lesson
              </button>
              <button type="button" className="btn btn-line" onClick={restoreLesson}>
                Restore this lesson
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="section" aria-label="Model accounts">
        <h2>Model accounts</h2>
        {free ? (
          <p>
            {free.name}
            {free.stageName && free.stageName !== free.name ? ` · ${free.stageName}` : ""}
            <button type="button" onClick={() => clearFreeProfile()}>
              Remove free profile
            </button>
          </p>
        ) : (
          <p>No free profile on this browser.</p>
        )}
        {buyers.length === 0 ? <p>No paid model profiles.</p> : null}
        <ul>
          {buyers.map((profile) => (
            <li key={profile.id}>
              {profile.name} · {profile.email} · {profile.plan}
              <button type="button" onClick={() => removeBuyerProfile(profile.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        {directory.length === 0 ? <p>No directory models.</p> : null}
        <ul>
          {directory.map((model) => (
            <li key={model.modelId}>
              {model.stageName} · {model.city}
              <button type="button" onClick={() => removeModelProfile(model.modelId)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-label="Agent accounts">
        <h2>Agent accounts</h2>
        {agencies.length === 0 ? <p>No agency accounts.</p> : null}
        <ul>
          {agencies.map((agency) => (
            <li key={agency.id}>
              {agency.companyName} · {agency.officialEmail} · {agency.status}
              <button type="button" onClick={() => setAgencyStatus(agency.id, "APPROVED")}>
                Approve
              </button>
              <button type="button" onClick={() => setAgencyStatus(agency.id, "REJECTED")}>
                Reject
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-label="Other admins">
        <h2>Other admins</h2>
        <p>There is no public admin signup.</p>
        <ul>
          {admins.map((admin) => (
            <li key={admin.id}>
              {admin.name}
              <button type="button" onClick={() => removeAddedAdmin(admin.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <form className="checkout-form" onSubmit={onAddAdmin}>
          <div className="field">
            <label htmlFor="new-admin-name">Name</label>
            <input id="new-admin-name" value={adminName} onChange={(event) => setAdminName(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="new-admin-code">Code</label>
            <input
              id="new-admin-code"
              value={adminCode}
              autoComplete="off"
              onChange={(event) => setAdminCode(event.target.value)}
            />
          </div>
          <button className="btn btn-solid" type="submit">
            Add admin
          </button>
        </form>
      </section>
    </div>
  );
}
