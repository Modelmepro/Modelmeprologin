import type { Course, Lesson, LessonBlock } from "../content/courses";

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

const LESSON_EDITS_KEY = "mmp.lessonEdits.v1";
const LESSON_PLAN_KEY = "mmp.lessonPlan.v1";
const CHANGE_EVENT = "mmp-lessons";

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
  deletedLessons: string[];
};

function readEdits(): LessonEdit[] {
  try {
    const raw = localStorage.getItem(LESSON_EDITS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isLessonEdit);
  } catch {
    return [];
  }
}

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

function isLessonEdit(value: unknown): value is LessonEdit {
  if (!value || typeof value !== "object") return false;
  const edit = value as Partial<LessonEdit>;
  return (
    typeof edit.courseSlug === "string" &&
    typeof edit.lessonSlug === "string" &&
    typeof edit.title === "string" &&
    typeof edit.dek === "string" &&
    Array.isArray(edit.blocks) &&
    edit.blocks.every(isBlock) &&
    Array.isArray(edit.media) &&
    edit.media.every(isMedia)
  );
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function writeEdits(edits: LessonEdit[]) {
  localStorage.setItem(LESSON_EDITS_KEY, JSON.stringify(edits));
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
    if (!raw) return { courseOrder: [], addedCourses: [], titles: {}, deletedLessons: [] };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { courseOrder: [], addedCourses: [], titles: {}, deletedLessons: [] };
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
      deletedLessons:
        Array.isArray(plan.deletedLessons) && plan.deletedLessons.every((key) => typeof key === "string")
          ? plan.deletedLessons
          : [],
    };
  } catch {
    return { courseOrder: [], addedCourses: [], titles: {}, deletedLessons: [] };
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

function lessonKey(courseSlug: string, lessonSlug: string): string {
  return `${courseSlug}/${lessonSlug}`;
}

export function lessonsForCourse(course: Course): Lesson[] {
  const deleted = new Set(readPlan().deletedLessons);
  return course.lessons
    .filter((lesson) => !deleted.has(lessonKey(course.slug, lesson.slug)))
    .map((lesson) => applyLessonEdit(course.slug, lesson));
}

export function deleteLesson(courseSlug: string, lessonSlug: string) {
  const key = lessonKey(courseSlug, lessonSlug);
  const plan = readPlan();
  if (!plan.deletedLessons.includes(key)) {
    writePlan({ ...plan, deletedLessons: [...plan.deletedLessons, key] });
  }
  restoreLessonEdit(courseSlug, lessonSlug);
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
  return readEdits().find((edit) => edit.courseSlug === courseSlug && edit.lessonSlug === lessonSlug);
}

export function saveLessonEdit(edit: LessonEdit) {
  const rest = readEdits().filter((item) => item.courseSlug !== edit.courseSlug || item.lessonSlug !== edit.lessonSlug);
  writeEdits([...rest, edit]);
  localStorage.setItem(
    `mmp.page.lesson.${edit.courseSlug}.${edit.lessonSlug}.v1`,
    JSON.stringify({ title: edit.title, dek: edit.dek }),
  );
}

export function restoreLessonEdit(courseSlug: string, lessonSlug: string) {
  writeEdits(readEdits().filter((item) => item.courseSlug !== courseSlug || item.lessonSlug !== lessonSlug));
  localStorage.removeItem(`mmp.page.lesson.${courseSlug}.${lessonSlug}.v1`);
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
