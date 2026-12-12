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

type CachedLesson = LessonEdit & {
  deleted: boolean;
  position: number;
};

const LESSON_PLAN_KEY = "mmp.lessonPlan.v1";
const CHANGE_EVENT = "mmp-lessons";

const remoteLessons = new Map<string, CachedLesson>();

type StoredCourse = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
};

type LessonPlan = {
  courseOrder: string[];
  addedCourses: StoredCourse[];
  titles: Record<string, string>;
};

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

function parseRemoteRow(row: RemoteLessonRow): CachedLesson {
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

export async function syncLessonsFromSupabase(): Promise<void> {
  const { data, error } = await supabase
    .from("lessons")
    .select("course_slug, lesson_slug, title, dek, blocks, media, deleted, position, updated_at");
  if (error || !data) return;
  remoteLessons.clear();
  for (const row of data as RemoteLessonRow[]) {
    const parsed = parseRemoteRow(row);
    remoteLessons.set(lessonKey(parsed.courseSlug, parsed.lessonSlug), parsed);
  }
  notify();
}

function isStoredCourse(value: unknown): value is StoredCourse {
  if (!value || typeof value !== "object") return false;
  const course = value as Partial<StoredCourse>;
  return (
    typeof course.slug === "string" &&
    typeof course.number === "string" &&
    typeof course.title === "string" &&
    typeof course.kicker === "string" &&
    typeof course.summary === "string"
  );
}

function readPlan(): LessonPlan {
  try {
    const raw = localStorage.getItem(LESSON_PLAN_KEY);
    if (!raw) return { courseOrder: [], addedCourses: [], titles: {} };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { courseOrder: [], addedCourses: [], titles: {} };
    const plan = parsed as Partial<LessonPlan>;
    const titles: Record<string, string> = {};
    if (plan.titles && typeof plan.titles === "object") {
      for (const [slug, title] of Object.entries(plan.titles)) {
        if (typeof title === "string") titles[slug] = title;
      }
    }
    return {
      courseOrder: Array.isArray(plan.courseOrder) && plan.courseOrder.every((slug) => typeof slug === "string") ? plan.courseOrder : [],
      addedCourses: Array.isArray(plan.addedCourses) ? plan.addedCourses.filter(isStoredCourse) : [],
      titles,
    };
  } catch {
    return { courseOrder: [], addedCourses: [], titles: {} };
  }
}

function writePlan(plan: LessonPlan) {
  localStorage.setItem(LESSON_PLAN_KEY, JSON.stringify(plan));
  notify();
}

function withTitle(course: Course, titles: Record<string, string>): Course {
  const title = titles[course.slug];
  return title ? { ...course, title } : course;
}

export function lessonsForCourse(course: Course): Lesson[] {
  return course.lessons
    .filter((lesson) => !remoteLessons.get(lessonKey(course.slug, lesson.slug))?.deleted)
    .map((lesson) => applyLessonEdit(course.slug, lesson));
}

export async function deleteLesson(courseSlug: string, lessonSlug: string, title = ""): Promise<{ ok: true } | { ok: false; message: string }> {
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
  const plan = readPlan();
  const bySlug = new Map<string, Course>();
  for (const course of builtIn) bySlug.set(course.slug, withTitle(course, plan.titles));
  for (const added of plan.addedCourses) {
    if (bySlug.has(added.slug)) continue;
    bySlug.set(added.slug, withTitle({ ...added, lessons: [] }, plan.titles));
  }
  const base = [...builtIn.map((course) => course.slug), ...plan.addedCourses.map((course) => course.slug)];
  const known = new Set(base);
  const kept = plan.courseOrder.filter((slug) => known.has(slug));
  const rest = base.filter((slug) => !kept.includes(slug));
  return [...kept, ...rest]
    .map((slug) => bySlug.get(slug))
    .filter((course): course is Course => Boolean(course));
}

export function saveCourseOrder(builtIn: Course[], slugs: string[]) {
  const plan = readPlan();
  const current = orderedCourses(builtIn).map((course) => course.slug);
  const known = new Set(current);
  const next = slugs.filter((slug) => known.has(slug));
  const rest = current.filter((slug) => !next.includes(slug));
  writePlan({ ...plan, courseOrder: [...next, ...rest] });
}

export function addCourse(builtIn: Course[]): StoredCourse {
  const plan = readPlan();
  const course: StoredCourse = {
    slug: `added-course-${crypto.randomUUID()}`,
    number: String(builtIn.length + plan.addedCourses.length + 1).padStart(2, "0"),
    title: "New lesson",
    kicker: "Lesson",
    summary: "",
  };
  writePlan({
    ...plan,
    addedCourses: [...plan.addedCourses, course],
    courseOrder: [...orderedCourses(builtIn).map((item) => item.slug), course.slug],
    titles: { ...plan.titles, [course.slug]: course.title },
  });
  return course;
}

export function saveCourseTitle(slug: string, title: string) {
  const trimmed = title.trim() || "New lesson";
  const plan = readPlan();
  writePlan({
    ...plan,
    addedCourses: plan.addedCourses.map((course) => (course.slug === slug ? { ...course, title: trimmed } : course)),
    titles: { ...plan.titles, [slug]: trimmed },
  });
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

export async function restoreLessonEdit(courseSlug: string, lessonSlug: string): Promise<{ ok: true } | { ok: false; message: string }> {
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
