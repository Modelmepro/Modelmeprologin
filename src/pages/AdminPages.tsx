import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import { courses, type LessonBlock } from "../content/courses";
import { readFileAsDataUrl } from "../lib/agencyPortal";
import { EMAIL_CONFIRMATION, pauseAuthAdoption, signInOrRegister, signOutAccount } from "../lib/accountAuth";
import {
  signInFounder,
  signOutAdmin,
  subscribeAdmin,
  useAdminSession,
} from "../lib/admin";
import {
  fetchAdminAgencies,
  fetchAdminModels,
  formatHeight,
  removeAdminAgency,
  updateAdminAgencyStatus,
  type AdminAgency,
  type AdminAgencyStatus,
  type AdminModelProfile,
} from "../lib/adminDirectory";
import { LessonBody } from "../components/LessonBody";
import { PuzzleCaptcha } from "../components/PuzzleCaptcha";
import {
  addCourse,
  applyLessonEdit,
  deleteChapter,
  deleteLesson,
  lessonsForCourse,
  orderedCourses,
  restoreLessonEdit,
  saveCourseTitle,
  saveLessonEdit,
  subscribeLessonEdits,
  syncLessonsFromSupabase,
  type LessonEdit,
} from "../lib/lessonEdits";
import { usePageTitle } from "../lib/usePageTitle";

const FILE_LIMIT = 1_200_000;
const HEIGHT_OPTIONS = Array.from({ length: 14 }, (_, idx) => 64 + idx); // 5'4" to 6'5"

type AdminTab = "lessons" | "models" | "agencies";

function useRevision(): number {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const bump = () => setRevision((value) => value + 1);
    const stopAdmin = subscribeAdmin(bump);
    const stopLessons = subscribeLessonEdits(bump);
    return () => {
      stopAdmin();
      stopLessons();
    };
  }, []);
  return revision;
}

function draftFor(courseSlug: string, lessonSlug: string): LessonEdit | null {
  const course = orderedCourses(courses).find((item) => item.slug === courseSlug);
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

function ModelPreview({
  courseSlug,
  lessonSlug,
  draft,
  onClose,
}: {
  courseSlug: string;
  lessonSlug: string;
  draft: LessonEdit | null;
  onClose: () => void;
}) {
  const course = orderedCourses(courses).find((item) => item.slug === courseSlug);
  const lessons = course ? lessonsForCourse(course) : [];
  const lesson = lessons.find((item) => item.slug === lessonSlug);
  if (!course || !lesson) return null;
  const shown = draft
    ? { ...lesson, title: draft.title, dek: draft.dek, blocks: draft.blocks, media: draft.media }
    : applyLessonEdit(courseSlug, lesson);
  const index = lessons.findIndex((item) => item.slug === lesson.slug);
  return (
    <article className="model-preview" aria-label="Lesson preview">
      <div className="admin-panel-bar">
        <p className="eyebrow">
          Lesson preview · {course.title} · Lesson {index + 1} of {lessons.length}
        </p>
        <button type="button" className="btn btn-line" onClick={onClose}>
          Close preview
        </button>
      </div>
      <h3>{shown.title}</h3>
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
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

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
    password.length >= 8;

  return (
    <div className="wrap page-pad admin-login">
      <header className="page-header">
        <p className="eyebrow">Admin</p>
        <h1>Admin sign in</h1>
        <p className="lede">This is not a model account and not an agent account.</p>
        <p>Enter the email and password. The first admin account is created here.</p>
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
  const [activeTab, setActiveTab] = useState<AdminTab>("lessons");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  // Lessons tab state
  const [planSlug, setPlanSlug] = useState(() => orderedCourses(courses)[0]?.slug ?? "");
  const [courseTitle, setCourseTitle] = useState<{ slug: string; title: string } | null>(null);
  const [lessonActions, setLessonActions] = useState<Record<string, "view" | "edit" | "delete">>({});
  const [preview, setPreview] = useState<{ courseSlug: string; lessonSlug: string } | null>(null);
  const [draft, setDraft] = useState<LessonEdit | null>(null);
  const [savingLesson, setSavingLesson] = useState(false);
  const [editorError, setEditorError] = useState("");
  const previewRef = useRef<HTMLDivElement | null>(null);
  const editorRef = useRef<HTMLDivElement | null>(null);

  // Models tab state
  const [models, setModels] = useState<AdminModelProfile[]>([]);
  const [modelsLoading, setModelsLoading] = useState(true);
  const [filterLocation, setFilterLocation] = useState("");
  const [filterMinAge, setFilterMinAge] = useState("");
  const [filterMaxAge, setFilterMaxAge] = useState("");
  const [filterMinHeight, setFilterMinHeight] = useState("");
  const [filterMaxHeight, setFilterMaxHeight] = useState("");
  const [filterMinWeight, setFilterMinWeight] = useState("");
  const [filterMaxWeight, setFilterMaxWeight] = useState("");

  // Agencies tab state
  const [agencies, setAgencies] = useState<AdminAgency[]>([]);
  const [agenciesFromSupabase, setAgenciesFromSupabase] = useState(false);
  const [agenciesLoading, setAgenciesLoading] = useState(true);
  const [agencyFilter, setAgencyFilter] = useState<"ALL" | AdminAgencyStatus>("ALL");

  void revision;

  useEffect(() => {
    void syncLessonsFromSupabase();
    let alive = true;
    void fetchAdminModels().then((res) => {
      if (!alive) return;
      setModels(res.rows);
      setModelsLoading(false);
    });
    void fetchAdminAgencies().then((res) => {
      if (!alive) return;
      setAgencies(res.rows);
      setAgenciesFromSupabase(res.fromSupabase);
      setAgenciesLoading(false);
    });
    return () => {
      alive = false;
    };
  }, []);

  const locations = useMemo(() => {
    const unique = Array.from(new Set(models.map((item) => item.location)));
    unique.sort((a, b) => a.localeCompare(b));
    return unique;
  }, [models]);

  const filteredModels = useMemo(() => {
    const minAge = filterMinAge.trim() ? Number(filterMinAge) : null;
    const maxAge = filterMaxAge.trim() ? Number(filterMaxAge) : null;
    const minHeight = filterMinHeight ? Number(filterMinHeight) : null;
    const maxHeight = filterMaxHeight ? Number(filterMaxHeight) : null;
    const minWeight = filterMinWeight.trim() ? Number(filterMinWeight) : null;
    const maxWeight = filterMaxWeight.trim() ? Number(filterMaxWeight) : null;

    return models.filter((model) => {
      if (filterLocation && model.location !== filterLocation) return false;
      if (minAge !== null && Number.isFinite(minAge) && model.age < minAge) return false;
      if (maxAge !== null && Number.isFinite(maxAge) && model.age > maxAge) return false;
      if (minHeight !== null && Number.isFinite(minHeight) && model.heightInches < minHeight) return false;
      if (maxHeight !== null && Number.isFinite(maxHeight) && model.heightInches > maxHeight) return false;
      if (minWeight !== null && Number.isFinite(minWeight) && model.weightLbs < minWeight) return false;
      if (maxWeight !== null && Number.isFinite(maxWeight) && model.weightLbs > maxWeight) return false;
      return true;
    });
  }, [models, filterLocation, filterMinAge, filterMaxAge, filterMinHeight, filterMaxHeight, filterMinWeight, filterMaxWeight]);

  const filteredAgencies = useMemo(() => {
    if (agencyFilter === "ALL") return agencies;
    return agencies.filter((agency) => agency.status === agencyFilter);
  }, [agencies, agencyFilter]);

  const agencyCounts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let declined = 0;
    for (const agency of agencies) {
      if (agency.status === "PENDING") pending += 1;
      else if (agency.status === "APPROVED") approved += 1;
      else declined += 1;
    }
    return { pending, approved, declined };
  }, [agencies]);

  if (!session) return <Navigate to="/admin/login" replace />;

  const groups = orderedCourses(courses);
  const plan = groups.find((group) => group.slug === planSlug) ?? groups[0];
  const visibleLessons = plan ? lessonsForCourse(plan) : [];

  function switchTab(next: AdminTab) {
    setActiveTab(next);
    setNote("");
    setError("");
  }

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

  async function runLessonAction(courseSlug: string, lessonSlug: string, title: string) {
    const key = `${courseSlug}/${lessonSlug}`;
    const action = lessonActions[key] ?? "view";
    if (action === "view") {
      setDraft(null);
      setPreview({ courseSlug, lessonSlug });
      setError("");
      setNote("");
      window.setTimeout(() => {
        previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
      return;
    }
    if (action === "edit") {
      setPreview(null);
      setDraft(draftFor(courseSlug, lessonSlug));
      setEditorError("");
      setError("");
      setNote("");
      window.setTimeout(() => {
        editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
      return;
    }
    if (!window.confirm(`Delete "${title}"? This removes the lesson from the chapter.`)) {
      return;
    }
    const result = await deleteLesson(courseSlug, lessonSlug, title);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setDraft((current) =>
      current && current.courseSlug === courseSlug && current.lessonSlug === lessonSlug ? null : current,
    );
    setPreview((current) =>
      current && current.courseSlug === courseSlug && current.lessonSlug === lessonSlug ? null : current,
    );
    setError("");
    setNote(`Deleted "${title}".`);
  }

  async function saveLesson() {
    if (!draft || savingLesson) return;
    const savedCourseSlug = draft.courseSlug;
    const savedLessonSlug = draft.lessonSlug;
    const savedTitle = draft.title;
    setSavingLesson(true);
    setEditorError("");
    setError("");
    try {
      const result = await saveLessonEdit(draft);
      if (!result.ok) {
        setEditorError(result.message);
        setError(result.message);
        return;
      }
      setDraft(null);
      setPreview({ courseSlug: savedCourseSlug, lessonSlug: savedLessonSlug });
      setEditorError("");
      setError("");
      setNote(`Saved "${savedTitle}".`);
      window.setTimeout(() => {
        previewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    } finally {
      setSavingLesson(false);
    }
  }

  async function restoreLesson() {
    if (!draft || savingLesson) return;
    setSavingLesson(true);
    setEditorError("");
    try {
      const result = await restoreLessonEdit(draft.courseSlug, draft.lessonSlug);
      if (!result.ok) {
        setEditorError(result.message);
        setError(result.message);
        return;
      }
      setDraft(draftFor(draft.courseSlug, draft.lessonSlug));
      setError("");
      setNote("Lesson restored.");
    } finally {
      setSavingLesson(false);
    }
  }

  async function onDeleteActiveChapter() {
    if (!plan) return;
    if (!window.confirm(`Delete chapter "${plan.title}"? This removes the chapter from the curriculum.`)) {
      return;
    }
    const result = await deleteChapter(plan.slug, plan.title);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    const remaining = orderedCourses(courses).filter((group) => group.slug !== plan.slug);
    setPlanSlug(remaining[0]?.slug ?? "");
    setCourseTitle(null);
    setDraft(null);
    setPreview(null);
    setError("");
    setNote(`Deleted chapter "${plan.title}".`);
  }

  function clearModelFilters() {
    setFilterLocation("");
    setFilterMinAge("");
    setFilterMaxAge("");
    setFilterMinHeight("");
    setFilterMaxHeight("");
    setFilterMinWeight("");
    setFilterMaxWeight("");
  }

  async function onSetAgencyStatus(agency: AdminAgency, status: AdminAgencyStatus) {
    const result = await updateAdminAgencyStatus(agency.id, status, agenciesFromSupabase);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setAgencies((current) =>
      current.map((item) => (item.id === agency.id ? { ...item, status } : item)),
    );
    setError("");
    setNote(`${agency.companyName} marked ${status.toLowerCase()}.`);
  }

  async function onRemoveAgency(agency: AdminAgency) {
    if (!window.confirm(`Remove "${agency.companyName}" from agencies?`)) {
      return;
    }
    const result = await removeAdminAgency(agency.id, agenciesFromSupabase);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setAgencies((current) => current.filter((item) => item.id !== agency.id));
    setError("");
    setNote(`Removed ${agency.companyName}.`);
  }

  const hasModelFilters = Boolean(
    filterLocation ||
      filterMinAge ||
      filterMaxAge ||
      filterMinHeight ||
      filterMaxHeight ||
      filterMinWeight ||
      filterMaxWeight,
  );

  return (
    <div className="wrap page-pad admin-home">
      <header className="page-header tight">
        <p className="eyebrow">Admin</p>
        <h1>{session.name}</h1>
        <p className="lede">Manage lessons, filter model accounts, and review agency applications.</p>
      </header>

      <div className="admin-top-bar">
        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            id="tab-lessons"
            aria-selected={activeTab === "lessons"}
            className={activeTab === "lessons" ? "admin-tab is-active" : "admin-tab"}
            onClick={() => switchTab("lessons")}
          >
            Lessons
          </button>
          <button
            type="button"
            role="tab"
            id="tab-models"
            aria-selected={activeTab === "models"}
            className={activeTab === "models" ? "admin-tab is-active" : "admin-tab"}
            onClick={() => switchTab("models")}
          >
            Models ({models.length})
          </button>
          <button
            type="button"
            role="tab"
            id="tab-agencies"
            aria-selected={activeTab === "agencies"}
            className={activeTab === "agencies" ? "admin-tab is-active" : "admin-tab"}
            onClick={() => switchTab("agencies")}
          >
            Agencies ({agencyCounts.pending} pending)
          </button>
        </div>
        <button type="button" className="btn btn-line" onClick={signOutAdmin}>
          Sign out
        </button>
      </div>

      {note ? (
        <p className="admin-note" role="status">
          {note}
        </p>
      ) : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}

      {activeTab === "lessons" ? (
        <section className="section admin-panel" role="tabpanel" aria-labelledby="tab-lessons">
          <h2>Lessons</h2>
          <div className="field">
            <label htmlFor="admin-plan">Chapter</label>
            <select
              id="admin-plan"
              value={plan?.slug ?? ""}
              onChange={(event) => {
                const slug = event.target.value;
                setPlanSlug(slug);
                setDraft(null);
                setPreview(null);
                setCourseTitle(null);
                setNote("");
                setError("");
              }}
            >
              {groups.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-actions-row">
            <button
              type="button"
              className="btn btn-line"
              onClick={async () => {
                const created = await addCourse(courses);
                if (!created.ok) {
                  setError(created.message);
                  return;
                }
                setPlanSlug(created.slug);
                setCourseTitle({ slug: created.slug, title: created.title });
                setDraft(null);
                setPreview(null);
                setError("");
                setNote("Chapter added.");
              }}
            >
              Add chapter
            </button>
            {plan ? (
              <>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => setCourseTitle({ slug: plan.slug, title: plan.title })}
                >
                  Rename chapter
                </button>
                <button type="button" className="btn btn-line" onClick={() => void onDeleteActiveChapter()}>
                  Delete chapter
                </button>
              </>
            ) : null}
          </div>

          {plan && courseTitle?.slug === plan.slug ? (
            <div className="admin-inline-edit">
              <div className="field">
                <label htmlFor="admin-course-title">Chapter title</label>
                <input
                  id="admin-course-title"
                  value={courseTitle.title}
                  onChange={(event) => setCourseTitle({ slug: plan.slug, title: event.target.value })}
                />
              </div>
              <div className="admin-actions-row">
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={async () => {
                    const result = await saveCourseTitle(plan.slug, courseTitle.title);
                    if (!result.ok) {
                      setError(result.message);
                      return;
                    }
                    setCourseTitle(null);
                    setNote("Chapter title saved.");
                    setError("");
                  }}
                >
                  Save title
                </button>
                <button type="button" className="btn btn-line" onClick={() => setCourseTitle(null)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : null}

          {plan ? (
            <div className="admin-chapter-block">
              <div className="admin-course-row">
                <h3>{plan.title}</h3>
                <span className="fineprint">
                  {visibleLessons.length} {visibleLessons.length === 1 ? "lesson" : "lessons"}
                </span>
              </div>

              {visibleLessons.length === 0 ? (
                <p className="fineprint">No lessons in this chapter yet.</p>
              ) : (
                <ol className="admin-lesson-list">
                  {visibleLessons.map((lesson, idx) => {
                    const shown = applyLessonEdit(plan.slug, lesson);
                    const key = `${plan.slug}/${lesson.slug}`;
                    const action = lessonActions[key] ?? "view";
                    return (
                      <li key={lesson.slug}>
                        <span className="lesson-name">
                          <span className="lesson-index">{String(idx + 1).padStart(2, "0")}</span> {shown.title}
                        </span>
                        <select
                          aria-label={`Action for ${shown.title}`}
                          value={action}
                          onChange={(event) => {
                            const next = event.target.value as "view" | "edit" | "delete";
                            setLessonActions((current) => ({ ...current, [key]: next }));
                          }}
                        >
                          <option value="view">View</option>
                          <option value="edit">Edit</option>
                          <option value="delete">Delete</option>
                        </select>
                        <button
                          type="button"
                          className="btn btn-solid"
                          onClick={() => void runLessonAction(plan.slug, lesson.slug, shown.title)}
                        >
                          Submit
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          ) : null}

          {preview ? (
            <div ref={previewRef}>
              <ModelPreview
                courseSlug={preview.courseSlug}
                lessonSlug={preview.lessonSlug}
                draft={
                  draft && draft.courseSlug === preview.courseSlug && draft.lessonSlug === preview.lessonSlug
                    ? draft
                    : null
                }
                onClose={() => setPreview(null)}
              />
            </div>
          ) : null}

          {draft ? (
            <div ref={editorRef} className="checkout-form admin-lesson-editor" aria-label="Lesson editor">
              <div className="admin-panel-bar">
                <p className="eyebrow">Editing lesson</p>
                <button
                  type="button"
                  className="btn btn-line"
                  onClick={() => {
                    setDraft(null);
                    setEditorError("");
                  }}
                >
                  Cancel / Back
                </button>
              </div>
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
                      {item.kind === "image" ? (
                        <img src={item.dataUrl} alt={item.name} />
                      ) : (
                        <video src={item.dataUrl} controls />
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, media: draft.media.filter((media) => media.id !== item.id) })
                        }
                      >
                        Remove {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
              {editorError ? (
                <p className="field-error" role="alert">
                  {editorError}
                </p>
              ) : null}
              <div className="admin-actions-row">
                <button
                  type="button"
                  className="btn btn-solid"
                  disabled={savingLesson}
                  onClick={() => void saveLesson()}
                >
                  {savingLesson ? "Saving…" : "Save lesson"}
                </button>
                <button
                  type="button"
                  className="btn btn-line"
                  disabled={savingLesson}
                  onClick={() => {
                    setDraft(null);
                    setEditorError("");
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-line"
                  disabled={savingLesson}
                  onClick={() => void restoreLesson()}
                >
                  Restore original
                </button>
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {activeTab === "models" ? (
        <section className="section admin-panel" role="tabpanel" aria-labelledby="tab-models">
          <h2>Models</h2>
          <p className="fineprint">Filter model accounts by age, location, height, and weight.</p>

          <div className="admin-filters" aria-label="Model filters">
            <div className="admin-filter-field">
              <label htmlFor="filter-location">Location</label>
              <select
                id="filter-location"
                value={filterLocation}
                onChange={(event) => setFilterLocation(event.target.value)}
              >
                <option value="">All locations</option>
                {locations.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-filter-pair">
              <div className="admin-filter-field">
                <label htmlFor="filter-min-age">Min age</label>
                <input
                  id="filter-min-age"
                  type="number"
                  min={16}
                  max={99}
                  placeholder="18"
                  value={filterMinAge}
                  onChange={(event) => setFilterMinAge(event.target.value)}
                />
              </div>
              <div className="admin-filter-field">
                <label htmlFor="filter-max-age">Max age</label>
                <input
                  id="filter-max-age"
                  type="number"
                  min={16}
                  max={99}
                  placeholder="35"
                  value={filterMaxAge}
                  onChange={(event) => setFilterMaxAge(event.target.value)}
                />
              </div>
            </div>

            <div className="admin-filter-pair">
              <div className="admin-filter-field">
                <label htmlFor="filter-min-height">Min height</label>
                <select
                  id="filter-min-height"
                  value={filterMinHeight}
                  onChange={(event) => setFilterMinHeight(event.target.value)}
                >
                  <option value="">Any</option>
                  {HEIGHT_OPTIONS.map((inches) => (
                    <option key={inches} value={String(inches)}>
                      {formatHeight(inches)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="admin-filter-field">
                <label htmlFor="filter-max-height">Max height</label>
                <select
                  id="filter-max-height"
                  value={filterMaxHeight}
                  onChange={(event) => setFilterMaxHeight(event.target.value)}
                >
                  <option value="">Any</option>
                  {HEIGHT_OPTIONS.map((inches) => (
                    <option key={inches} value={String(inches)}>
                      {formatHeight(inches)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="admin-filter-pair">
              <div className="admin-filter-field">
                <label htmlFor="filter-min-weight">Min weight (lbs)</label>
                <input
                  id="filter-min-weight"
                  type="number"
                  min={70}
                  max={350}
                  placeholder="100"
                  value={filterMinWeight}
                  onChange={(event) => setFilterMinWeight(event.target.value)}
                />
              </div>
              <div className="admin-filter-field">
                <label htmlFor="filter-max-weight">Max weight (lbs)</label>
                <input
                  id="filter-max-weight"
                  type="number"
                  min={70}
                  max={350}
                  placeholder="190"
                  value={filterMaxWeight}
                  onChange={(event) => setFilterMaxWeight(event.target.value)}
                />
              </div>
            </div>

            <div className="admin-filter-bar">
              <p className="fineprint" role="status">
                {modelsLoading
                  ? "Loading models…"
                  : `Showing ${filteredModels.length} of ${models.length} models`}
              </p>
              {hasModelFilters ? (
                <button type="button" className="btn btn-line" onClick={clearModelFilters}>
                  Clear filters
                </button>
              ) : null}
            </div>
          </div>

          {!modelsLoading && filteredModels.length === 0 ? (
            <p className="fineprint">No models match those filters.</p>
          ) : (
            <ul className="admin-card-list">
              {filteredModels.map((model) => (
                <li key={model.id} className="admin-card">
                  <div className="admin-card-head">
                    <strong>{model.name}</strong>
                    <span className="admin-pill">{model.category}</span>
                  </div>
                  <p className="admin-card-meta">
                    Age {model.age} · {model.location} · {formatHeight(model.heightInches)} · {model.weightLbs} lbs
                  </p>
                  <p className="fineprint">
                    {model.plan} · {model.email}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      {activeTab === "agencies" ? (
        <section className="section admin-panel" role="tabpanel" aria-labelledby="tab-agencies">
          <h2>Agencies</h2>
          <p className="fineprint">
            {agencyCounts.pending} pending · {agencyCounts.approved} approved · {agencyCounts.declined} declined
          </p>

          <div className="admin-actions-row" role="group" aria-label="Filter agencies by status">
            {(["ALL", "PENDING", "APPROVED", "DECLINED"] as const).map((status) => (
              <button
                key={status}
                type="button"
                className={agencyFilter === status ? "btn btn-solid" : "btn btn-line"}
                onClick={() => setAgencyFilter(status)}
              >
                {status === "ALL"
                  ? "All"
                  : status === "PENDING"
                    ? "Pending"
                    : status === "APPROVED"
                      ? "Approved"
                      : "Declined"}
              </button>
            ))}
          </div>

          {agenciesLoading ? (
            <p className="fineprint">Loading agencies…</p>
          ) : filteredAgencies.length === 0 ? (
            <p className="fineprint">No agencies in this view.</p>
          ) : (
            <ul className="admin-card-list">
              {filteredAgencies.map((agency) => (
                <li key={agency.id} className="admin-card">
                  <div className="admin-card-head">
                    <strong>{agency.companyName}</strong>
                    <span className={`status-badge status-${agency.status.toLowerCase()}`}>
                      {agency.status === "PENDING"
                        ? "Pending"
                        : agency.status === "APPROVED"
                          ? "Approved"
                          : "Declined"}
                    </span>
                  </div>
                  <p className="admin-card-meta">
                    {agency.city}
                    {agency.contactName ? ` · ${agency.contactName}` : ""} · {agency.officialEmail}
                  </p>
                  <div className="admin-actions-row">
                    {agency.status !== "APPROVED" ? (
                      <button
                        type="button"
                        className="btn btn-solid"
                        onClick={() => void onSetAgencyStatus(agency, "APPROVED")}
                      >
                        Approve
                      </button>
                    ) : null}
                    {agency.status === "PENDING" ? (
                      <button
                        type="button"
                        className="btn btn-line"
                        onClick={() => void onSetAgencyStatus(agency, "DECLINED")}
                      >
                        Decline
                      </button>
                    ) : null}
                    {agency.status !== "PENDING" ? (
                      <button
                        type="button"
                        className="btn btn-line"
                        onClick={() => void onRemoveAgency(agency)}
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </div>
  );
}
