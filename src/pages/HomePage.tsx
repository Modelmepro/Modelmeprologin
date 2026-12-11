import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { CourseIndex } from "../components/CourseIndex";
import { LessonLock } from "../components/LessonLock";
import { usePurchase } from "../context/PurchaseContext";
import { withFasheek } from "../lib/publicCopy";
import { usePageCopy } from "../lib/usePageCopy";
import { WELCOME } from "../content/welcome";
import { usePageTitle } from "../lib/usePageTitle";

const ORIGINAL = {
  eyebrow: "Model Me Pro LLC · Lesson",
  line1: "Show up for the coaching.",
  line2: "Show up for yourself.",
  line3: "Pursue your future.",
  lede: "We are bigger than a lesson plan, we focus on every day change. We offer the potential exposure, features in Fasheek magazine, and real-world opportunities needed for success.",
  howItWorks: "How it works",
  coverBrand: "Model Me Pro LLC",
  coverVolume: "",
  coverKicker: "Lesson",
  coverTitle: "The",
  coverTitleSpan: "lesson",
  coverDek: "A lesson for exposure, features in Fasheek magazine, a private platform, and real-world opportunities.",
  strip1: "A lesson",
  strip2: "Models are not signed",
  onThisPage: "On this page",
  navCoaching: "The lesson",
  navWork: "The work",
  navCourses: "Lessons",
  coachingEyebrow: "01 — The lesson",
  coachingTitle: "The exposure, Fasheek magazine, and the people you will actually meet.",
  sixTitle: "Six lessons",
  sixBody: "Posing, runway, networking, on-camera presence, portfolio prep, and peer support. Goals, focus, and self work sit with them. Take one, then the next.",
  photoTitle: "The day of the shoot",
  photoBody: "You may be invited to events with first class flights, hotels, and food covered, and the possibility of a feature in Fasheek magazine. Travel is an opportunity, not a promise.",
  roomTitle: "The people in here with you",
  roomBody: "The private platform is where you meet other models and the agencies that reach out. Say hello. You still follow up for yourself.",
  workEyebrow: "02 — The work",
  workTitle: "What the days feel like",
  workTitles: ["Lessons", "Events", "Exposure", "Networking"],
  workBodies: [
    "You practice posing, runway, networking, the camera, the book, and how you talk with people. Goals and focus are part of the same day.",
    "You may be invited to events with first class flights, hotels, and food covered, and the possibility of a feature in Fasheek magazine. Travel is an opportunity, not a promise.",
    "On the private platform you connect with other models and with agencies that reach out. You are in the conversation as yourself. Model Me Pro does not take the meeting for you.",
    "With people you meet in public, you introduce yourself and follow up the next day. The networking lessons cover the platform and those conversations.",
  ],
  coursesEyebrow: "04 — Lessons",
  coursesOpen: "Come sit with the six lessons.",
  coursesBody: "Read them when you have a quiet hour. They are written for the work, not for a test.",
  bandEyebrow: "Model Me Pro LLC",
  bandTitle: "Become a Pro.",
  bandAbout: "About the company",
};

export function HomePage() {
  usePageTitle("Model Me Pro · A lesson");
  const { isOpen, purchase } = usePurchase();
  const editor = usePageCopy("mmp.page.home.v1", ORIGINAL);
  const copy = editor.shown;

  return (
    <div className="home">
      <div className={editor.editing ? "wrap home-editor" : "wrap"}>
        <PageEditBar
          editing={editor.editing}
          error={editor.error}
          onEdit={editor.openEditor}
          onSave={editor.save}
          onRestore={editor.restore}
          onCancel={editor.cancel}
        />
        {editor.editing ? (
          <CopyForm copy={editor.shown} onText={editor.setText} onList={editor.setListItem} />
        ) : null}
      </div>
      <section className="hero">
        <img src="/hero.jpg" alt="" />
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>
            <span>{copy.line1}</span>
            <span>{copy.line2}</span>
            <span>{copy.line3}</span>
          </h1>
          <p className="lede">{withFasheek(copy.lede)}</p>
          <p className="hero-note">{copy.strip2}</p>
          <div className="hero-actions">
            <Link className="btn btn-line" to="/how-it-works">
              {copy.howItWorks}
            </Link>
          </div>
        </div>
      </section>
      {isOpen && purchase ? (
        <section className="welcome-band">
          <div className="wrap">
            <p>{WELCOME}</p>
          </div>
        </section>
      ) : null}
      <div className="wrap">

        <section className="section" id="coaching">
          <div className="section-head">
            <p className="eyebrow">{copy.coachingEyebrow}</p>
            <h2>{withFasheek(copy.coachingTitle)}</h2>
          </div>
          <div className="thirds">
            <article>
              <h3>{copy.sixTitle}</h3>
              <p>{copy.sixBody}</p>
            </article>
            <article>
              <h3>{copy.photoTitle}</h3>
              <p>{withFasheek(copy.photoBody)}</p>
            </article>
            <article>
              <h3>{copy.roomTitle}</h3>
              <p>{copy.roomBody}</p>
            </article>
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-head">
            <p className="eyebrow">{copy.workEyebrow}</p>
            <h2>{copy.workTitle}</h2>
          </div>
          <div className="chapters">
            {copy.workTitles.map((title, index) => (
              <article className="work-item" key={ORIGINAL.workTitles[index]}>
                <p className="work-n">0{index + 1}</p>
                <h3>{title}</h3>
                <p>{withFasheek(copy.workBodies[index])}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="courses">
          <div className="section-head">
            <p className="eyebrow">{copy.coursesEyebrow}</p>
            <h2>{copy.coursesOpen}</h2>
            <p>{copy.coursesBody}</p>
          </div>
          <LessonLock>
            <CourseIndex />
          </LessonLock>
        </section>
      </div>

      <section className="ink-band">
        <div className="wrap ink-band-inner">
          <div>
            <p className="eyebrow">{copy.bandEyebrow}</p>
            <h2>{copy.bandTitle}</h2>
          </div>
          <div className="actions">
            <Link className="btn btn-line" to="/about">
              {copy.bandAbout}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
