import type { Course, Lesson, LessonBlock } from "../content/courses";
import { supabase } from "./supabaseClient";

export type LessonMedia = {
  id: string;
  name: string;
  kind: "image" | "video";
  dataUrl: string;
};

export type LessonEdit = {
  courseSlug: string;
  lessonSlug: string;
  title: string;
  dek: string;
  blocks: LessonBlock[];
  media: LessonMedia[];
};

type RemoteLessonRow = {
  course_slug: string;
  lesson_slug: string;
  title: string;
  dek: string;
  blocks: unknown;
  media: unknown;
  deleted: boolean;
  position: number;
  updated_at: string;
};

type RemoteChapterRow = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  position: number;
  deleted: boolean;
  updated_at: string;
};

type CachedLesson = LessonEdit & {
  deleted: boolean;
  position: number;
};

type CachedChapter = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  position: number;
  deleted: boolean;
};

const CHANGE_EVENT = "mmp-lessons";

const remoteLessons = new Map<string, CachedLesson>();
const remoteChapters = new Map<string, CachedChapter>();

function isMedia(value: unknown): value is LessonMedia {
  if (!value || typeof value !== "object") return false;
  const media = value as Partial<LessonMedia>;
  return (
    typeof media.id === "string" &&
    typeof media.name === "string" &&
    (media.kind === "image" || media.kind === "video") &&
    typeof media.dataUrl === "string"
  );
}

function isBlock(value: unknown): value is LessonBlock {
  if (!value || typeof value !== "object") return false;
  const block = value as { type?: string; text?: string; title?: string; items?: unknown };
  if (block.type === "p" || block.type === "h" || block.type === "quote") return typeof block.text === "string";
  return (
    block.type === "list" &&
    typeof block.title === "string" &&
    Array.isArray(block.items) &&
    block.items.every((item) => typeof item === "string")
  );
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

function parseRemoteLesson(row: RemoteLessonRow): CachedLesson {
  const blocks = Array.isArray(row.blocks) ? row.blocks.filter(isBlock) : [];
  const media = Array.isArray(row.media) ? row.media.filter(isMedia) : [];
  return {
    courseSlug: row.course_slug,
    lessonSlug: row.lesson_slug,
    title: row.title,
    dek: row.dek ?? "",
    blocks,
    media,
    deleted: Boolean(row.deleted),
    position: typeof row.position === "number" ? row.position : 0,
  };
}

function parseRemoteChapter(row: RemoteChapterRow): CachedChapter {
  return {
    slug: row.slug,
    title: row.title,
    kicker: row.kicker ?? "Lesson",
    summary: row.summary ?? "",
    position: typeof row.position === "number" ? row.position : 0,
    deleted: Boolean(row.deleted),
  };
}

export async function syncLessonsFromSupabase(): Promise<void> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) return;
  const [lessonsRes, chaptersRes] = await Promise.all([
    supabase
      .from("lessons")
      .select("course_slug, lesson_slug, title, dek, blocks, media, deleted, position, updated_at"),
    supabase
      .from("chapters")
      .select("slug, title, kicker, summary, position, deleted, updated_at"),
  ]);

  let changed = false;
  if (!lessonsRes.error && lessonsRes.data) {
    remoteLessons.clear();
    for (const row of lessonsRes.data as RemoteLessonRow[]) {
      const parsed = parseRemoteLesson(row);
      remoteLessons.set(lessonKey(parsed.courseSlug, parsed.lessonSlug), parsed);
    }
    changed = true;
  }
  if (!chaptersRes.error && chaptersRes.data) {
    remoteChapters.clear();
    for (const row of chaptersRes.data as RemoteChapterRow[]) {
      const parsed = parseRemoteChapter(row);
      remoteChapters.set(parsed.slug, parsed);
    }
    changed = true;
  }
  if (changed) notify();
}

export function lessonsForCourse(course: Course): Lesson[] {
  return course.lessons
    .filter((lesson) => !remoteLessons.get(lessonKey(course.slug, lesson.slug))?.deleted)
    .map((lesson) => applyLessonEdit(course.slug, lesson));
}

export async function deleteLesson(
  courseSlug: string,
  lessonSlug: string,
  title = "",
): Promise<{ ok: true } | { ok: false; message: string }> {
  const { error } = await supabase.from("lessons").upsert(
    {
      course_slug: courseSlug,
      lesson_slug: lessonSlug,
      title,
      dek: "",
      blocks: [],
      media: [],
      deleted: true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "course_slug,lesson_slug" },
  );
  if (error) return { ok: false, message: error.message };
  remoteLessons.set(lessonKey(courseSlug, lessonSlug), {
    courseSlug,
    lessonSlug,
    title,
    dek: "",
    blocks: [],
    media: [],
    deleted: true,
    position: 0,
  });
  notify();
  return { ok: true };
}

export function orderedCourses(builtIn: Course[]): Course[] {
  const result: Course[] = [];
  const seen = new Set<string>();

  for (const course of builtIn) {
    seen.add(course.slug);
    const override = remoteChapters.get(course.slug);
    if (override?.deleted) continue;
    result.push(
      override
        ? { ...course, title: override.title || course.title }
        : course,
    );
  }

  for (const chapter of remoteChapters.values()) {
    if (seen.has(chapter.slug) || chapter.deleted) continue;
    result.push({
      slug: chapter.slug,
      number: String(result.length + 1).padStart(2, "0"),
      title: chapter.title,
      kicker: chapter.kicker,
      summary: chapter.summary,
      lessons: [],
    });
  }

  return result;
}

export async function addCourse(
  builtIn: Course[],
): Promise<{ ok: true; slug: string; title: string } | { ok: false; message: string }> {
  const slug = `added-course-${crypto.randomUUID()}`;
  const title = "New chapter";
  const position = orderedCourses(builtIn).length + 1;
  const { error } = await supabase.from("chapters").upsert(
    {
      slug,
      title,
      kicker: "Lesson",
      summary: "",
      position,
      deleted: false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "slug" },
  );
  if (error) return { ok: false, message: error.message };
  remoteChapters.set(slug, {
    slug,
    title,
    kicker: "Lesson",
    summary: "",
    position,
    deleted: false,
  });
  notify();
  return { ok: true, slug, title };
}

export async function saveCourseTitle(
  slug: string,
  title: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const trimmed = title.trim() || "New chapter";
  const existing = remoteChapters.get(slug);
  const { error } = await supabase.from("chapters").upsert(
    {
      slug,
      title: trimmed,
      kicker: existing?.kicker ?? "Lesson",
      summary: existing?.summary ?? "",
      position: existing?.position ?? 0,
      deleted: false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "slug" },
  );
  if (error) return { ok: false, message: error.message };
  remoteChapters.set(slug, {
    slug,
    title: trimmed,
    kicker: existing?.kicker ?? "Lesson",
    summary: existing?.summary ?? "",
    position: existing?.position ?? 0,
    deleted: false,
  });
  notify();
  return { ok: true };
}

export async function deleteChapter(
  slug: string,
  title: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const existing = remoteChapters.get(slug);
  const { error } = await supabase.from("chapters").upsert(
    {
      slug,
      title,
      kicker: existing?.kicker ?? "Lesson",
      summary: existing?.summary ?? "",
      position: existing?.position ?? 0,
      deleted: true,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "slug" },
  );
  if (error) return { ok: false, message: error.message };
  remoteChapters.set(slug, {
    slug,
    title,
    kicker: existing?.kicker ?? "Lesson",
    summary: existing?.summary ?? "",
    position: existing?.position ?? 0,
    deleted: true,
  });
  notify();
  return { ok: true };
}

export function subscribeLessonEdits(onChange: () => void): () => void {
  const bump = () => onChange();
  window.addEventListener(CHANGE_EVENT, bump);
  window.addEventListener("storage", bump);
  return () => {
    window.removeEventListener(CHANGE_EVENT, bump);
    window.removeEventListener("storage", bump);
  };
}

export function readLessonEdit(courseSlug: string, lessonSlug: string): LessonEdit | undefined {
  const cached = remoteLessons.get(lessonKey(courseSlug, lessonSlug));
  if (!cached || cached.deleted) return undefined;
  return cached;
}

export async function saveLessonEdit(edit: LessonEdit): Promise<{ ok: true } | { ok: false; message: string }> {
  const { data: sessionData } = await supabase.auth.getSession();
  if (!sessionData.session) {
    return {
      ok: false,
      message: "Your Supabase admin session is not active. Sign out and sign back in at /admin/login to save changes.",
    };
  }
  const { error } = await supabase.from("lessons").upsert(
    {
      course_slug: edit.courseSlug,
      lesson_slug: edit.lessonSlug,
      title: edit.title,
      dek: edit.dek,
      blocks: edit.blocks,
      media: edit.media,
      deleted: false,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "course_slug,lesson_slug" },
  );
  if (error) return { ok: false, message: error.message };
  remoteLessons.set(lessonKey(edit.courseSlug, edit.lessonSlug), {
    ...edit,
    deleted: false,
    position: 0,
  });
  notify();
  return { ok: true };
}

export async function restoreLessonEdit(
  courseSlug: string,
  lessonSlug: string,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const { error } = await supabase
    .from("lessons")
    .delete()
    .eq("course_slug", courseSlug)
    .eq("lesson_slug", lessonSlug);
  if (error) return { ok: false, message: error.message };
  remoteLessons.delete(lessonKey(courseSlug, lessonSlug));
  notify();
  return { ok: true };
}

export function applyLessonEdit(courseSlug: string, lesson: Lesson): Lesson {
  const edit = readLessonEdit(courseSlug, lesson.slug);
  if (!edit) return lesson;
  return {
    ...lesson,
    title: edit.title,
    dek: edit.dek,
    blocks: edit.blocks,
    media: edit.media,
  };
}
