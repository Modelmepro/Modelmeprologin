import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { memberAuthor, readFreeProfile } from "../lib/feed";
import { DirectorySettings, ModelInquiries } from "./AgencyPages";
import { DailyChallenge } from "./FeedPage";
import { CourseIndex } from "../components/CourseIndex";
import { LessonLock } from "../components/LessonLock";
import { PageHeader } from "../components/PageHeader";
import { accountExists } from "../lib/entryGate";
import { formatRecordedAt } from "../content/program";
import { usePurchase } from "../context/PurchaseContext";
import {
  ensureBuyerProfile,
  readMeetings,
  readMessages,
  readProfiles,
  saveLocations,
  MEETING_DAYS,
  MEETING_SLOTS,
  MEETING_TIMES,
  meetingLabel,
  saveMeetingLink,
  sendMessage,
  setMeetingAttendance,
  subscribeDirectory,
  type BuyerProfile,
  type MeetingDay,
  type MeetingSlot,
  type MeetingTime,
} from "../lib/demoDirectory";
import { usePageTitle } from "../lib/usePageTitle";
import { usePageCopy } from "../lib/usePageCopy";
import { travelEvents, type TravelEvent } from "./EventsPage";

function useDirectoryRevision(): number {
  const [revision, setRevision] = useState(0);
  useEffect(() => subscribeDirectory(() => setRevision((value) => value + 1)), []);
  return revision;
}

export function MessageThread({
  buyer,
  from,
}: {
  buyer: BuyerProfile;
  from: "buyer" | "founder";
}) {
  const revision = useDirectoryRevision();
  const [draft, setDraft] = useState("");
  const messages = readMessages(buyer.id);
  void revision;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(buyer.id, from, draft);
    setDraft("");
  }

  return (
    <section className="thread-panel" aria-label={from === "buyer" ? "Messages with the founder" : `Messages with ${buyer.name}`}>
      <h2>{from === "buyer" ? "Message the founder" : `Message ${buyer.name}`}</h2>
      {messages.length === 0 ? (
        <p className="fineprint">No messages yet.</p>
      ) : (
        <ol className="thread">
          {messages.map((message) => (
            <li key={message.id}>
              <p className="who">{message.from === "founder" ? "Founder" : buyer.name}</p>
              <p>{message.text}</p>
              <p className="fineprint">{formatRecordedAt(message.sentAt)}</p>
            </li>
          ))}
        </ol>
      )}
      <form onSubmit={onSubmit}>
        <label className="field">
          <span>{from === "buyer" ? "Your message" : "Message"}</span>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={4}
            required
          />
        </label>
        <button className="btn btn-solid" type="submit">
          Send
        </button>
      </form>
    </section>
  );
}

function MeetingLength({ concerns }: { concerns: string[] }) {
  return (
    <>
      <p>Meetings are Tuesday and Thursday, at 2pm or 9pm Pacific, for 30 minutes to 1 hour based on the concerns in this thread.</p>
      {concerns.length === 0 ? (
        <p className="fineprint">No concerns in the thread yet.</p>
      ) : (
        <ul className="concerns">
          {concerns.map((text, index) => (
            <li key={`${index}-${text}`}>{text}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export function BuyerMeetings({ buyer }: { buyer: BuyerProfile }) {
  const revision = useDirectoryRevision();
  const invites = readMeetings(buyer.id);
  const concerns = readMessages(buyer.id)
    .filter((message) => message.from === "buyer")
    .map((message) => message.text);
  void revision;

  return (
    <section className="meeting-panel" aria-label="Your meetings">
      <h2>Meetings</h2>
      <MeetingLength concerns={concerns} />
      {invites.length === 0 ? (
        <p className="fineprint">No join link yet.</p>
      ) : (
        <ul className="meeting-list">
          {MEETING_SLOTS.map((slot) => {
            const invite = invites.find((item) => item.slot === slot);
            if (!invite) return null;
            const label = meetingLabel(slot);
            return (
              <li key={slot}>
                <p>{label}</p>
                <a href={invite.url} target="_blank" rel="noopener noreferrer">
                  Open {label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function FounderMeetings({ buyer }: { buyer: BuyerProfile }) {
  const revision = useDirectoryRevision();
  const invites = readMeetings(buyer.id);
  const concerns = readMessages(buyer.id)
    .filter((message) => message.from === "buyer")
    .map((message) => message.text);
  const [day, setDay] = useState<MeetingDay>("Tuesday");
  const [time, setTime] = useState<MeetingTime>("2pm");
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  void revision;

  useEffect(() => {
    setDay("Tuesday");
    setTime("2pm");
    setLink("");
    setError("");
  }, [buyer.id]);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const slot: MeetingSlot = `${day}-${time}`;
    const saved = saveMeetingLink(buyer.id, slot, link);
    if (!saved) {
      setError("Paste a Google Workspace join link.");
      return;
    }
    setError("");
    setLink("");
  }

  return (
    <section className="meeting-panel" aria-label={`Meetings for ${buyer.name}`}>
      <h2>Meetings</h2>
      <p className="fineprint">
        Pick Tuesday or Thursday, then 2pm or 9pm Pacific. Paste this buyer’s own Google Workspace
        join link. Nothing here connects to a Google account.
      </p>
      <MeetingLength concerns={concerns} />
      <form className="meeting-slot" onSubmit={save}>
        <div className="field">
          <label htmlFor="meeting-day">Day</label>
          <select id="meeting-day" value={day} onChange={(event) => setDay(event.target.value as MeetingDay)}>
            {MEETING_DAYS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="meeting-time">Time</label>
          <select id="meeting-time" value={time} onChange={(event) => setTime(event.target.value as MeetingTime)}>
            {MEETING_TIMES.map((option) => (
              <option key={option} value={option}>
                {option} Pacific
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="meeting-link">Google Workspace join link</label>
          <input
            id="meeting-link"
            type="text"
            inputMode="url"
            autoComplete="off"
            value={link}
            placeholder="https://"
            onChange={(event) => setLink(event.target.value)}
          />
        </div>
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        <button className="btn btn-line" type="submit">
          Save meeting link
        </button>
      </form>
      <ul className="meeting-list">
        {MEETING_SLOTS.map((slot) => {
          const invite = invites.find((item) => item.slot === slot);
          if (!invite) return null;
          const label = meetingLabel(slot);
          return (
            <li key={slot}>
              <p>{label}</p>
              <div className="buyer-picks" aria-label={`${label} attendance`}>
                <button
                  type="button"
                  aria-pressed={invite.attended === true}
                  onClick={() => setMeetingAttendance(buyer.id, slot, true)}
                >
                  Attended
                </button>
                <button
                  type="button"
                  aria-pressed={invite.attended === false}
                  onClick={() => setMeetingAttendance(buyer.id, slot, false)}
                >
                  Did not attend
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LocationChoices({
  profile,
  events,
}: {
  profile: BuyerProfile;
  events: TravelEvent[];
}) {
  function toggle(title: string) {
    const selected = new Set(profile.locations);
    if (selected.has(title)) selected.delete(title);
    else selected.add(title);
    saveLocations(profile.id, [...selected]);
  }

  return (
    <div className="location-groups">
      {(["Local", "Passport"] as const).map((group) => (
        <section key={group} aria-labelledby={`places-${group}`}>
          <h2 id={`places-${group}`}>{group}</h2>
          <ul className="location-list">
            {events
              .filter((event) => event.group === group)
              .map((event) => (
                <li key={event.title}>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={profile.locations.includes(event.title)}
                      onChange={() => toggle(event.title)}
                    />
                    <span>
                      <strong>{event.title}</strong>
                      <span className="fineprint">
                        {event.place}
                        {" · "}
                        {event.dates}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ProfilePage() {
  usePageTitle("Your profile · Model Me Pro");
  const editor = usePageCopy("mmp.page.profile.v1", {
    beforeEyebrow: "Profile",
    beforeTitle: "Create an account.",
    beforeLede: "",
    openEyebrow: "Your profile",
    savingLede: "Saving this profile.",
    openLede: "Check the events where you want to travel.",
    founderLink: "Founder view",
  });
  const copy = editor.shown;
  const bar = (
    <>
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
    </>
  );
  const { purchase, isOpen } = usePurchase();
  const revision = useDirectoryRevision();
  const events = travelEvents();
  const profile = purchase
    ? readProfiles().find((item) => item.id === (purchase.email.trim().toLowerCase() || "local"))
    : undefined;

  useEffect(() => {
    if (isOpen && purchase && !profile) ensureBuyerProfile(purchase);
  }, [isOpen, profile, purchase]);

  if (!isOpen || !purchase) {
    if (!accountExists()) {
      return (
        <div className="wrap page-pad">
          {bar}
          <PageHeader eyebrow={copy.beforeEyebrow} title={copy.beforeTitle} lede={copy.beforeLede} />
        </div>
      );
    }
    const account = readFreeProfile();
    const accountName = account?.name || account?.stageName || "";
    return (
      <div className="wrap page-pad">
        <h1 className="account-name">{accountName}</h1>
        <LessonLock>
          <CourseIndex />
        </LessonLock>
      </div>
    );
  }

  void revision;

  if (!profile) {
    return (
      <div className="wrap page-pad">
        {bar}
        <PageHeader eyebrow={copy.openEyebrow} title={purchase.name.trim() || "Your profile"} lede={copy.savingLede} />
      </div>
    );
  }

  return (
    <div className="wrap page-pad">
      {bar}
      <PageHeader
        eyebrow={copy.openEyebrow}
        title={profile.name.trim() || "Your profile"}
        lede={copy.openLede}
      />
      <p className="fineprint">
        {profile.email ? (
          <>
            {profile.email}
            {" · "}
          </>
        ) : null}
        <Link to="/founder">{copy.founderLink}</Link>
      </p>
      <DailyChallenge author={memberAuthor(purchase)} />
      <DirectorySettings modelId={profile.id} />
      <ModelInquiries modelId={profile.id} />
      <LocationChoices profile={profile} events={events} />
      <BuyerMeetings buyer={profile} />
      <MessageThread buyer={profile} from="buyer" />
    </div>
  );
}

export function FounderPage() {
  usePageTitle("Founder view · Model Me Pro");
  const editor = usePageCopy("mmp.page.founder.v1", {
    eyebrow: "Founder",
    title: "Preferred locations",
    lede: "Every buyer’s checked events.",
    emptyProfiles: "No buyer profiles yet. A profile is created when someone chooses a plan.",
    emptyLocations: "No locations checked yet.",
    buyers: "Buyers",
  });
  const copy = editor.shown;
  const revision = useDirectoryRevision();
  const profiles = readProfiles();
  const events = travelEvents();
  const [buyerId, setBuyerId] = useState(profiles[0]?.id ?? "");
  void revision;
  const selected = profiles.find((profile) => profile.id === buyerId) ?? profiles[0];
  const chosen = events.filter((event) =>
    profiles.some((profile) => profile.locations.includes(event.title)),
  );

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
      {profiles.length === 0 ? (
        <p>{copy.emptyProfiles}</p>
      ) : (
        <>
          {chosen.length === 0 ? (
            <p>{copy.emptyLocations}</p>
          ) : (
            <ul className="collective">
              {chosen.map((event) => (
                <li key={event.title}>
                  <h2>{event.title}</h2>
                  <p className="fineprint">
                    {event.place}
                    {" · "}
                    {event.group}
                  </p>
                  <p>
                    {profiles
                      .filter((profile) => profile.locations.includes(event.title))
                      .map((profile) => profile.name)
                      .join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <section className="founder-mail" aria-label="Message a buyer">
            <h2>{copy.buyers}</h2>
            <div className="buyer-picks">
              {profiles.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  aria-pressed={selected?.id === profile.id}
                  onClick={() => setBuyerId(profile.id)}
                >
                  {profile.name}
                </button>
              ))}
            </div>
            {selected ? <FounderMeetings buyer={selected} /> : null}
            {selected ? <MessageThread buyer={selected} from="founder" /> : null}
          </section>
        </>
      )}
    </div>
  );
}
