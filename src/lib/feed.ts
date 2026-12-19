import { readAdminSession } from "./admin";
import { readAgencySession, readModelProfile } from "./agencyPortal";
import { readEntryGate } from "./entryGate";
import type { AgencyAccount } from "./agencyPortal";
import { hasRecordedPayment, type PurchaseRecord } from "../content/program";

export const FEED_KEY = "mmp.feedPosts.v1";
export const FREE_PROFILE_KEY = "mmp.freeProfile.v1";

const CHANGE_EVENT = "mmp-feed";
const FILE_LIMIT = 900_000;

export type FreeProfile = {
  id: string;
  name: string;
  stageName: string;
  createdAt: string;
  role?: "model" | "agent";
};

export type FeedAuthor = {
  id: string;
  kind: "member" | "agency";
  name: string;
};

export type FeedPost = {
  id: string;
  authorId: string;
  authorKind: "member" | "agency";
  authorName: string;
  text: string;
  image: string;
  createdAt: string;
  encouragements: string[];
  challengeId: string;
};

export type DailyChallenge = {
  id: string;
  title: string;
  prompt: string;
};

const CHALLENGES: DailyChallenge[] = [
  { id: "practice", title: "Practice", prompt: "Share one thing you practiced today." },
  { id: "room", title: "The room", prompt: "Name the room you want to walk into next." },
  { id: "pose", title: "The pose", prompt: "Write the pose you will repeat until it is yours." },
  { id: "list", title: "The list", prompt: "Add one goal you can say out loud." },
  { id: "walk", title: "The walk", prompt: "Describe the walk you are working on." },
  { id: "notice", title: "Notice", prompt: "Name a piece of work you noticed." },
  { id: "light", title: "The light", prompt: "Write where you want the light to hit." },
];

export function subscribeFeed(onChange: () => void): () => void {
  function onStorage(event: StorageEvent) {
    if (event.key === FEED_KEY || event.key === FREE_PROFILE_KEY) onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function todayChallenge(now = new Date()): DailyChallenge {
  const start = Date.UTC(now.getFullYear(), 0, 0);
  const day = Math.floor((now.getTime() - start) / 86400000);
  return CHALLENGES[((day % CHALLENGES.length) + CHALLENGES.length) % CHALLENGES.length];
}

function isPost(value: unknown): value is FeedPost {
  if (!value || typeof value !== "object") return false;
  const post = value as Partial<FeedPost>;
  return (
    typeof post.id === "string" &&
    typeof post.authorId === "string" &&
    (post.authorKind === "member" || post.authorKind === "agency") &&
    typeof post.authorName === "string" &&
    typeof post.text === "string" &&
    typeof post.image === "string" &&
    typeof post.createdAt === "string" &&
    Array.isArray(post.encouragements) &&
    post.encouragements.every((item) => typeof item === "string") &&
    typeof post.challengeId === "string"
  );
}

const STARTER_POSTS: FeedPost[] = [
  {
    id: "starter-mira",
    authorId: "member:mira",
    authorKind: "member",
    authorName: "Mira",
    text: "Window light this morning. I stood there until the shoulder dropped.",
    image: "/hero.jpg",
    createdAt: "2026-12-07T18:05:00.000Z",
    encouragements: ["member:local"],
    challengeId: "",
  },
  {
    id: "starter-june",
    authorId: "member:june",
    authorKind: "member",
    authorName: "June",
    text: "Practiced the walk in the hallway. Five steps, then I stopped. It felt honest.",
    image: "",
    createdAt: "2026-12-07T16:40:00.000Z",
    encouragements: [],
    challengeId: "walk",
  },
  {
    id: "starter-ade",
    authorId: "member:ade",
    authorKind: "member",
    authorName: "Ade",
    text: "Wrote one goal I can say out loud. The book, in eight frames, nothing extra.",
    image: "",
    createdAt: "2026-12-07T15:10:00.000Z",
    encouragements: ["member:mira"],
    challengeId: "list",
  },
  {
    id: "starter-lena",
    authorId: "member:lena",
    authorKind: "member",
    authorName: "Lena",
    text: "Someone on here wrote back about the note the next day. I sent mine.",
    image: "",
    createdAt: "2026-12-06T22:15:00.000Z",
    encouragements: [],
    challengeId: "",
  },
  {
    id: "starter-noor",
    authorId: "member:noor",
    authorKind: "member",
    authorName: "Noor",
    text: "The pose I will repeat: weight on the back leg, hands quiet, eyes in the lens.",
    image: "",
    createdAt: "2026-12-06T19:30:00.000Z",
    encouragements: [],
    challengeId: "pose",
  },
  {
    id: "starter-sasha",
    authorId: "member:sasha",
    authorKind: "member",
    authorName: "Sasha",
    text: "If you are in the city this week, say hello. I would like to know how you are practicing.",
    image: "",
    createdAt: "2026-12-06T14:05:00.000Z",
    encouragements: ["member:june"],
    challengeId: "",
  },
  {
    id: "starter-elio",
    authorId: "member:elio",
    authorKind: "member",
    authorName: "Elio",
    text: "Noticed a frame where the chin stayed where the work left it. Keeping that one.",
    image: "",
    createdAt: "2026-12-05T21:20:00.000Z",
    encouragements: [],
    challengeId: "notice",
  },
  {
    id: "starter-hana",
    authorId: "member:hana",
    authorKind: "member",
    authorName: "Hana",
    text: "Light on the left side of the face. I turned toward it before I built the pose.",
    image: "",
    createdAt: "2026-12-05T17:45:00.000Z",
    encouragements: [],
    challengeId: "light",
  },
];

export function readPosts(): FeedPost[] {
  const parsed = readJson<unknown>(FEED_KEY, null);
  const stored = Array.isArray(parsed) ? parsed.filter(isPost) : [];
  const posts = stored.length > 0 ? stored : STARTER_POSTS;
  return posts.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function readFreeProfile(): FreeProfile | null {
  const parsed = readJson<unknown>(FREE_PROFILE_KEY, null);
  if (!parsed || typeof parsed !== "object") return null;
  const profile = parsed as Partial<FreeProfile>;
  const stageName = typeof profile.stageName === "string" ? profile.stageName.trim() : "";
  const name = typeof profile.name === "string" ? profile.name.trim() : "";
  if (typeof profile.id !== "string" || typeof profile.createdAt !== "string" || (!stageName && !name)) {
    return null;
  }
  const role = profile.role === "model" || profile.role === "agent" ? profile.role : undefined;
  return {
    id: profile.id,
    name: name || stageName,
    stageName: stageName || name,
    createdAt: profile.createdAt,
    ...(role ? { role } : {}),
  };
}

export function saveFreeProfile(input: { name: string; stageName: string }): FreeProfile | null {
  const name = input.name.trim();
  const stageName = input.stageName.trim();
  if (name.length < 2 && stageName.length < 2) return null;
  const existing = readFreeProfile();
  const gateRole = readEntryGate().role;
  const role = gateRole === "model" || gateRole === "agent" ? gateRole : existing?.role;
  const profile: FreeProfile = {
    id: existing?.id ?? crypto.randomUUID(),
    name: name || stageName,
    stageName: stageName || name,
    createdAt: existing?.createdAt ?? new Date().toISOString(),
    ...(role ? { role } : {}),
  };
  localStorage.setItem(FREE_PROFILE_KEY, JSON.stringify(profile));
  notify();
  return profile;
}

export function clearFreeProfile() {
  localStorage.removeItem(FREE_PROFILE_KEY);
  notify();
}

export function memberAuthor(purchase: PurchaseRecord): FeedAuthor {
  const stage = readModelProfile(purchase.email.trim().toLowerCase())?.stageName.trim();
  const free = readFreeProfile();
  const freeName = free?.stageName.trim() || free?.name.trim();
  return {
    id: `member:${purchase.email.trim().toLowerCase() || "local"}`,
    kind: "member",
    name: stage || freeName || purchase.name.trim() || "Member",
  };
}

export function agencyAuthor(agency: AgencyAccount): FeedAuthor | null {
  if (agency.status !== "APPROVED") return null;
  return { id: `agency:${agency.id}`, kind: "agency", name: agency.companyName };
}

export function feedAuthors(
  purchase: PurchaseRecord | null,
  hasAccess = false,
  authUser: { id: string; displayName: string } | null = null,
): FeedAuthor[] {
  const authors: FeedAuthor[] = [];
  const admin = readAdminSession();
  if (admin) authors.push({ id: `admin:${admin.id}`, kind: "member", name: admin.name });
  if (hasAccess && authUser) {
    const free = readFreeProfile();
    authors.push({
      id: `member:${authUser.id}`,
      kind: "member",
      name: free?.stageName || free?.name || authUser.displayName || "Member",
    });
  } else if (purchase && hasRecordedPayment(purchase) && hasAccess) {
    authors.push(memberAuthor(purchase));
  }
  const agency = readAgencySession();
  if (agency) {
    const author = agencyAuthor(agency);
    if (author) authors.push(author);
  }
  return authors;
}

export function addPost(input: {
  author: FeedAuthor;
  text: string;
  image?: string;
  challengeId?: string;
}): FeedPost | null {
  const text = input.text.trim();
  if (!text) return null;
  const post: FeedPost = {
    id: crypto.randomUUID(),
    authorId: input.author.id,
    authorKind: input.author.kind,
    authorName: input.author.name,
    text,
    image: input.image?.trim() ?? "",
    createdAt: new Date().toISOString(),
    encouragements: [],
    challengeId: input.challengeId ?? "",
  };
  localStorage.setItem(FEED_KEY, JSON.stringify([post, ...readPosts()]));
  notify();
  return post;
}

export function toggleEncouragement(postId: string, actorId: string) {
  const posts = readPosts().map((post) => {
    if (post.id !== postId) return post;
    const has = post.encouragements.includes(actorId);
    return {
      ...post,
      encouragements: has
        ? post.encouragements.filter((id) => id !== actorId)
        : [...post.encouragements, actorId],
    };
  });
  localStorage.setItem(FEED_KEY, JSON.stringify(posts));
  notify();
}

export function readFeedImage(file: File): Promise<string> {
  if (file.size > FILE_LIMIT) return Promise.reject(new Error("too-large"));
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read"));
    reader.readAsDataURL(file);
  });
}
