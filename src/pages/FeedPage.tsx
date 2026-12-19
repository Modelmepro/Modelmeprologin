import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { PageHeader } from "../components/PageHeader";
import { formatRecordedAt } from "../content/program";
import { usePurchase } from "../context/PurchaseContext";
import { readAgencySession, subscribeAgency } from "../lib/agencyPortal";
import {
  addPost,
  feedAuthors,
  readFeedImage,
  readFreeProfile,
  readPosts,
  subscribeFeed,
  todayChallenge,
  toggleEncouragement,
  type FeedAuthor,
  type FeedPost,
} from "../lib/feed";
import { usePageTitle } from "../lib/usePageTitle";
import { usePageCopy } from "../lib/usePageCopy";

function useFeedRevision(): number {
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const bump = () => setRevision((value) => value + 1);
    const stopFeed = subscribeFeed(bump);
    const stopAgency = subscribeAgency(bump);
    return () => {
      stopFeed();
      stopAgency();
    };
  }, []);
  return revision;
}

export function DailyChallenge({ author }: { author: FeedAuthor }) {
  const challenge = todayChallenge();
  const [note, setNote] = useState("");
  const [done, setDone] = useState("");

  function share(kind: "complete" | "share") {
    const extra = note.trim();
    const text =
      kind === "complete"
        ? `Completed today’s challenge: ${challenge.prompt}${extra ? `\n\n${extra}` : ""}`
        : `${challenge.prompt}${extra ? `\n\n${extra}` : ""}`;
    const post = addPost({ author, text, challengeId: challenge.id });
    if (post) {
      setDone(kind === "complete" ? "Completed and posted to the feed." : "Shared to the feed.");
      setNote("");
    }
  }

  return (
    <section className="daily-challenge" aria-label="Daily challenge">
      <h2>Daily challenge</h2>
      <p className="eyebrow">{challenge.title}</p>
      <p>{challenge.prompt}</p>
      <label className="field">
        <span>Add a line</span>
        <textarea rows={3} value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
      <div className="buyer-picks">
        <button type="button" onClick={() => share("complete")}>
          Complete
        </button>
        <button type="button" onClick={() => share("share")}>
          Share
        </button>
      </div>
      {done ? <p>{done}</p> : null}
      <p className="fineprint">
        Completing or sharing adds a post others can see. <Link to="/feed">Open the feed</Link>
      </p>
    </section>
  );
}

function Composer({ authors }: { authors: FeedAuthor[] }) {
  const [authorId, setAuthorId] = useState(authors[0]?.id ?? "");
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [fileImage, setFileImage] = useState("");
  const [error, setError] = useState("");
  const author = authors.find((item) => item.id === authorId) ?? authors[0];

  useEffect(() => {
    if (!authors.some((item) => item.id === authorId)) setAuthorId(authors[0]?.id ?? "");
  }, [authors, authorId]);

  async function onFile(file: File | undefined) {
    if (!file) return;
    try {
      setFileImage(await readFeedImage(file));
      setImageUrl("");
      setError("");
    } catch {
      setError("That image is too large.");
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!author) return;
    const image = fileImage || imageUrl.trim();
    const post = addPost({ author, text, image });
    if (!post) {
      setError("Write something to post.");
      return;
    }
    setText("");
    setImageUrl("");
    setFileImage("");
    setError("");
  }

  return (
    <form className="feed-composer" onSubmit={onSubmit}>
      {authors.length > 1 ? (
        <div className="field">
          <label htmlFor="feed-as">Posting as</label>
          <select id="feed-as" value={author?.id ?? ""} onChange={(event) => setAuthorId(event.target.value)}>
            {authors.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <p className="fineprint">Posting as {author?.name}</p>
      )}
      <label className="field">
        <span>Post</span>
        <textarea rows={4} value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <div className="field">
        <label htmlFor="feed-image-url">Image URL</label>
        <input
          id="feed-image-url"
          type="url"
          value={imageUrl}
          onChange={(event) => {
            setImageUrl(event.target.value);
            setFileImage("");
          }}
        />
      </div>
      <div className="field">
        <label htmlFor="feed-image-file">Image file</label>
        <input
          id="feed-image-file"
          type="file"
          accept="image/*"
          onChange={(event) => {
            void onFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
      </div>
      {fileImage || imageUrl.trim() ? (
        <img className="feed-preview" src={fileImage || imageUrl.trim()} alt="" />
      ) : null}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-solid" type="submit">
        Post
      </button>
    </form>
  );
}

function FeedCard({ post, actorId }: { post: FeedPost; actorId: string }) {
  const encouraged = actorId ? post.encouragements.includes(actorId) : false;
  return (
    <article className="feed-card">
      {post.image ? <img className="feed-photo" src={post.image} alt="" /> : null}
      <div className="feed-body">
        <p className="who">{post.authorKind === "agency" ? "Agency" : "Member"}</p>
        <h2>{post.authorName}</h2>
        <p className="feed-text">{post.text}</p>
        <p className="fineprint">{formatRecordedAt(post.createdAt)}</p>
        <div className="feed-reactions">
          {actorId ? (
            <button
              type="button"
              className="btn btn-line"
              aria-pressed={encouraged}
              onClick={() => toggleEncouragement(post.id, actorId)}
            >
              {encouraged ? "Encouraged" : "Encourage"} · {post.encouragements.length}
            </button>
          ) : (
            <p className="fineprint">Encourage · {post.encouragements.length}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function FeedPage() {
  usePageTitle("Feed · Model Me Pro");
  const editor = usePageCopy("mmp.page.feed.v1", {
    eyebrow: "The inside feed",
    title: "Feed",
    lede: "This is where members and verified agencies write to each other. Say hello when you see someone you like.",
    lockTitle: "The feed is for people in the lesson.",
    lockBody:
      "Buy the lesson ($1,200 one-time payment) or come in as a verified agency. A free profile lets you look. Posting starts with the lesson.",
    checkout: "Checkout",
    agencyRegister: "Agency registration",
    pending: "Verification in Progress. Feed access stays closed.",
    rejected: "This agency was not verified. Feed access stays closed.",
    buyNow: "Buy now",
    hidden: "More posts stay hidden until the package or agency verification opens the feed.",
    agencyAccess: "Verified agency profile. Feed access is open. There is no booking fee.",
  });
  const copy = editor.shown;
  const { purchase, hasAccess, authUser } = usePurchase();
  const revision = useFeedRevision();
  const posts = readPosts();
  const authors = feedAuthors(purchase, hasAccess, authUser);
  const free = readFreeProfile();
  const agency = readAgencySession();
  void revision;
  const open = authors.length > 0;
  const visible = open ? posts : posts.slice(0, 1);
  const actorId = authors[0]?.id ?? "";

  return (
    <div className="wrap page-pad feed-page feed-column">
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
      {!open ? (
        <section className="feed-lock" aria-label="Feed access">
          <h2>{copy.lockTitle}</h2>
          <p>{copy.lockBody}</p>
          <p>
            <Link to="/agencies/register">{copy.agencyRegister}</Link>
          </p>
          {agency?.status === "PENDING" ? <p>{copy.pending}</p> : null}
          {agency?.status === "REJECTED" ? <p>{copy.rejected}</p> : null}
          {free ? (
            <>
              <p>
                Free profile: {free.stageName}
                {free.name !== free.stageName ? ` · ${free.name}` : ""}
              </p>
              <p>
                <Link className="btn btn-solid" to="/checkout">
                  {copy.buyNow}
                </Link>
              </p>
            </>
          ) : null}
        </section>
      ) : (
        <>
          {authors.some((author) => author.kind === "agency") ? (
            <section className="agency-feed-profile" aria-label="Agency profile">
              <h2>{authors.find((author) => author.kind === "agency")?.name}</h2>
              <p>{copy.agencyAccess}</p>
            </section>
          ) : null}
          <Composer authors={authors} />
        </>
      )}
      {open ? (
        <ol className="feed-list">
          {visible.map((post) => (
            <li key={post.id}>
              <FeedCard post={post} actorId={actorId} />
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
