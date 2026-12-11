import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { PageHeader } from "../components/PageHeader";
import { PuzzleCaptcha } from "../components/PuzzleCaptcha";
import { formatRecordedAt } from "../content/program";
import {
  AGENCY_LEGAL,
  AGENCY_STATUSES,
  AGE_MAX,
  AGE_MIN,
  CODE_OF_CONDUCT,
  EYE_COLORS,
  HAIR_COLORS,
  HEIGHT_MAX,
  HEIGHT_MIN,
  ageFromDateOfBirth,
  formatHeight,
  heightOptions,
  isConsumerEmail,
  isEyeColor,
  isHairColor,
  readAgencySession,
  readAgencies,
  readFileAsDataUrl,
  readInquiries,
  readModelProfile,
  registerAgency,
  saveInquiry,
  saveModelProfile,
  setAgencyStatus,
  subscribeAgency,
  visibleDirectoryModels,
  type AgencyAccount,
  type EyeColor,
  type HairColor,
  type ModelDirectoryProfile,
} from "../lib/agencyPortal";
import { EMAIL_CONFIRMATION, pauseAuthAdoption, signInOrRegister, signOutAccount } from "../lib/accountAuth";
import { usePageTitle } from "../lib/usePageTitle";
import { usePageCopy } from "../lib/usePageCopy";

const FILE_LIMIT = 900_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useAgencyRevision(): number {
  const [revision, setRevision] = useState(0);
  useEffect(() => subscribeAgency(() => setRevision((value) => value + 1)), []);
  return revision;
}

function LegalLine() {
  return <p className="agency-legal">{AGENCY_LEGAL}</p>;
}

function InAppMail({ agency }: { agency: AgencyAccount }) {
  if (agency.notices.length === 0) return null;
  return (
    <section className="in-app-mail" aria-label="In-app mail">
      <h2>In-app mail</h2>
      <ol className="thread">
        {agency.notices.map((notice) => (
          <li key={notice.id}>
            <p className="who">{notice.subject}</p>
            <p>{notice.body}</p>
            <p className="fineprint">{formatRecordedAt(notice.createdAt)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function DirectorySettings({ modelId }: { modelId: string }) {
  const revision = useAgencyRevision();
  const stored = readModelProfile(modelId);
  void revision;
  const [visible, setVisible] = useState(stored?.isDirectoryVisible ?? false);
  const [stageName, setStageName] = useState(stored?.stageName ?? "");
  const [city, setCity] = useState(stored?.city ?? "");
  const [country, setCountry] = useState(stored?.country ?? "");
  const [dateOfBirth, setDateOfBirth] = useState(stored?.dateOfBirth ?? "");
  const [heightInches, setHeightInches] = useState(stored?.heightInches ? String(stored.heightInches) : "");
  const [hairColor, setHairColor] = useState<HairColor | "">(stored?.hairColor ?? "");
  const [eyeColor, setEyeColor] = useState<EyeColor | "">(stored?.eyeColor ?? "");
  const [images, setImages] = useState<string[]>(stored?.portfolioImages ?? []);
  const [imageUrl, setImageUrl] = useState("");
  const [castingEmail, setCastingEmail] = useState(stored?.castingContactEmail ?? "");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...images];
    for (const file of Array.from(list)) {
      if (next.length >= 4) break;
      try {
        next.push(await readFileAsDataUrl(file, FILE_LIMIT));
      } catch {
        setError("That file is too large.");
        return;
      }
    }
    setImages(next);
    setError("");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const age = ageFromDateOfBirth(dateOfBirth);
    const inches = Number(heightInches);
    if (visible) {
      if (
        stageName.trim().length < 2 ||
        city.trim().length < 2 ||
        country.trim().length < 2 ||
        !isHairColor(hairColor) ||
        !isEyeColor(eyeColor) ||
        !EMAIL_PATTERN.test(castingEmail.trim()) ||
        !heightInches ||
        !Number.isInteger(inches) ||
        inches < HEIGHT_MIN ||
        inches > HEIGHT_MAX
      ) {
        setError("Add a stage name, city, country, date of birth, height, hair, eyes, and a casting email before listing.");
        setSaved(false);
        return;
      }
      if (age === null || age < AGE_MIN) {
        setError("Directory listing is for ages 18 and older.");
        setSaved(false);
        return;
      }
    }
    const profile: ModelDirectoryProfile = {
      modelId,
      isDirectoryVisible: visible,
      stageName: stageName.trim(),
      city: city.trim(),
      country: country.trim(),
      dateOfBirth,
      heightInches: Number.isInteger(inches) ? inches : 0,
      hairColor: isHairColor(hairColor) ? hairColor : "Brown",
      eyeColor: isEyeColor(eyeColor) ? eyeColor : "Brown",
      portfolioImages: images,
      castingContactEmail: castingEmail.trim(),
    };
    if (!visible && !isHairColor(hairColor)) profile.hairColor = "Brown";
    if (!visible && !isEyeColor(eyeColor)) profile.eyeColor = "Brown";
    if (!visible && profile.heightInches === 0) profile.heightInches = HEIGHT_MIN;
    try {
      saveModelProfile(profile);
    } catch {
      setError("The directory settings could not be saved.");
      setSaved(false);
      return;
    }
    setError("");
    setSaved(true);
  }

  return (
    <section className="directory-settings" aria-label="Directory listing">
      <h2>Directory listing</h2>
      <form onSubmit={onSubmit}>
        <label className="check">
          <input type="checkbox" checked={visible} onChange={(event) => setVisible(event.target.checked)} />
          <span>List this profile in the agency directory.</span>
        </label>
        <div className="field">
          <label htmlFor="stage-name">Stage name</label>
          <input id="stage-name" value={stageName} onChange={(event) => setStageName(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="dir-city">City</label>
          <input id="dir-city" value={city} onChange={(event) => setCity(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="dir-country">Country</label>
          <input id="dir-country" value={country} onChange={(event) => setCountry(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="dir-dob">Date of birth</label>
          <input id="dir-dob" type="date" value={dateOfBirth} onChange={(event) => setDateOfBirth(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="dir-height">Height</label>
          <select id="dir-height" value={heightInches} onChange={(event) => setHeightInches(event.target.value)}>
            <option value="">Choose a height</option>
            {heightOptions().map((inches) => (
              <option key={inches} value={inches}>
                {formatHeight(inches)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="dir-hair">Hair</label>
          <select id="dir-hair" value={hairColor} onChange={(event) => setHairColor(event.target.value as HairColor | "")}>
            <option value="">Choose a hair color</option>
            {HAIR_COLORS.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="dir-eyes">Eyes</label>
          <select id="dir-eyes" value={eyeColor} onChange={(event) => setEyeColor(event.target.value as EyeColor | "")}>
            <option value="">Choose an eye color</option>
            {EYE_COLORS.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="casting-email">Casting contact email</label>
          <input
            id="casting-email"
            type="email"
            value={castingEmail}
            onChange={(event) => setCastingEmail(event.target.value)}
          />
          <span className="fineprint">Private until an agency sends a casting inquiry.</span>
        </div>
        <div className="field">
          <label htmlFor="portfolio-url">Portfolio image URL</label>
          <input id="portfolio-url" type="url" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} />
          <button
            className="btn btn-line"
            type="button"
            onClick={() => {
              const trimmed = imageUrl.trim();
              if (!trimmed || images.length >= 4) return;
              setImages([...images, trimmed]);
              setImageUrl("");
            }}
          >
            Add image URL
          </button>
        </div>
        <div className="field">
          <label htmlFor="portfolio-files">Portfolio files</label>
          <input
            id="portfolio-files"
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              void addFiles(event.target.files);
              event.target.value = "";
            }}
          />
        </div>
        {images.length > 0 ? (
          <ul className="thumb-row">
            {images.map((src) => (
              <li key={src}>
                <img src={src} alt="" />
                <button type="button" onClick={() => setImages(images.filter((item) => item !== src))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {error ? (
          <p className="field-error" role="alert">
            {error}
          </p>
        ) : null}
        {saved ? <p>Directory settings saved.</p> : null}
        <button className="btn btn-solid" type="submit">
          Save directory settings
        </button>
      </form>
    </section>
  );
}

export function ModelInquiries({ modelId }: { modelId: string }) {
  const revision = useAgencyRevision();
  const inquiries = readInquiries(modelId);
  void revision;
  if (inquiries.length === 0) return null;
  return (
    <section aria-label="Casting inquiries">
      <h2>Casting inquiries</h2>
      <p>Reply off-platform. Nothing here is a contract.</p>
      <ol className="thread">
        {inquiries.map((inquiry) => {
          const agency = readAgencies().find((item) => item.id === inquiry.agencyId);
          return (
            <li key={inquiry.id}>
              <p>
                <strong>{agency?.companyName ?? "Agency"}</strong>
              </p>
              <p>{inquiry.projectTitle}</p>
              <p>{inquiry.shootDates}</p>
              <p>{inquiry.location}</p>
              <p>{inquiry.compensationDetails}</p>
              <p>{inquiry.message}</p>
              {agency ? (
                <p>
                  {agency.websiteUrl ? (
                    <>
                      <a href={agency.websiteUrl} target="_blank" rel="noopener noreferrer">
                        {agency.websiteUrl}
                      </a>
                      {" · "}
                    </>
                  ) : null}
                  <a href={`mailto:${agency.officialEmail}`}>{agency.officialEmail}</a>
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export function AgencyRegisterPage() {
  usePageTitle("Agency registration · Model Me Pro");
  const editor = usePageCopy("mmp.page.agencyRegister.v1", {
    eyebrow: "Agencies",
    title: "Verified agency registration",
    lede: "No payments, subscriptions, or booking fees. Directory access waits on admin verification.",
    done: "Directory access unlocks after admin verification.",
  });
  const copy = editor.shown;
  const [companyName, setCompanyName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [officialEmail, setOfficialEmail] = useState("");
  const [password, setPassword] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [country, setCountry] = useState("");
  const [taxIdOrEin, setTaxIdOrEin] = useState("");
  const [talentLicenseNumber, setTalentLicenseNumber] = useState("");
  const [doc, setDoc] = useState<{ name: string; mime: string; dataUrl: string } | null>(null);
  const [referralCode, setReferralCode] = useState("");
  const [activeEntity, setActiveEntity] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [solved, setSolved] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    try {
      const dataUrl = await readFileAsDataUrl(file, FILE_LIMIT);
      setDoc({ name: file.name, mime: file.type || "application/octet-stream", dataUrl });
      setError("");
    } catch {
      setDoc(null);
      setError("That verification file is too large.");
    }
  }

  const emailReady = EMAIL_PATTERN.test(officialEmail.trim()) && !isConsumerEmail(officialEmail);
  const businessNameReady = companyName.trim().length >= 2;
  const canSubmit = businessNameReady && emailReady && password.length >= 8 && activeEntity && agreed && solved && !busy;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (!solved) {
      setError("Solve the puzzle before registering.");
      return;
    }
    if (!businessNameReady || !emailReady || !activeEntity || !agreed) {
      if (!emailReady && officialEmail.trim()) {
        setError("Use an official business email. Gmail, Yahoo, Hotmail, and Outlook addresses are not accepted.");
      }
      return;
    }
    if (password.length < 8) {
      setError("Use a password of at least 8 characters.");
      return;
    }
    let website = "";
    if (websiteUrl.trim()) {
      try {
        const parsed = new URL(websiteUrl.trim());
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          setError("Enter the agency website, including https://.");
          return;
        }
        website = parsed.toString();
      } catch {
        setError("Enter the agency website, including https://.");
        return;
      }
    }
    const release = pauseAuthAdoption();
    setBusy(true);
    try {
      const outcome = await signInOrRegister({
        email: officialEmail.trim(),
        password,
        role: "agent",
        displayName: companyName.trim(),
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
      if (outcome.role !== "agent") {
        await signOutAccount();
        setError("This email is a model account. Use create profile.");
        return;
      }
      registerAgency({
        companyName: companyName.trim(),
        websiteUrl: website,
        officialEmail: officialEmail.trim(),
        businessAddress: businessAddress.trim(),
        country: country.trim(),
        taxIdOrEin: taxIdOrEin.trim(),
        talentLicenseNumber: talentLicenseNumber.trim(),
        ...(doc ? { verificationDoc: doc } : {}),
        referralCode: referralCode.trim(),
        activeLlcOrCorporation: true,
        agreedToCodeOfConduct: true,
      });
      setDone(true);
    } catch {
      setError("The registration could not be saved.");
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
      <LegalLine />
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      {done ? (
        <p>{copy.done}</p>
      ) : (
        <form className="checkout-form" onSubmit={(event) => void onSubmit(event)} noValidate>
          <p>Sign up with a business account.</p>
          <div className="field">
            <label htmlFor="agency-company">Business name</label>
            <input
              id="agency-company"
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
              required
              aria-required="true"
            />
          </div>
          <div className="field">
            <label htmlFor="agency-web">Website</label>
            <input id="agency-web" type="url" value={websiteUrl} onChange={(event) => setWebsiteUrl(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="agency-email">Official business email</label>
            <input
              id="agency-email"
              type="email"
              value={officialEmail}
              onChange={(event) => setOfficialEmail(event.target.value)}
              required
              aria-required="true"
            />
          </div>
          <div className="field">
            <label htmlFor="agency-password">Password</label>
            <input
              id="agency-password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              aria-required="true"
            />
          </div>
          <div className="field">
            <label htmlFor="agency-address">Business address</label>
            <input id="agency-address" value={businessAddress} onChange={(event) => setBusinessAddress(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="agency-country">Country</label>
            <input id="agency-country" value={country} onChange={(event) => setCountry(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="agency-tax">Tax ID or EIN</label>
            <input id="agency-tax" value={taxIdOrEin} onChange={(event) => setTaxIdOrEin(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="agency-license">Talent license number</label>
            <input
              id="agency-license"
              value={talentLicenseNumber}
              onChange={(event) => setTalentLicenseNumber(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="agency-doc">Verification document</label>
            <input
              id="agency-doc"
              type="file"
              onChange={(event) => {
                void onFile(event.target.files?.[0]);
              }}
            />
          </div>
          <div className="field">
            <label htmlFor="agency-referral">Referral code</label>
            <input
              id="agency-referral"
              value={referralCode}
              onChange={(event) => setReferralCode(event.target.value)}
              autoComplete="off"
            />
          </div>
          <label className="check">
            <input
              id="agency-entity"
              type="checkbox"
              checked={activeEntity}
              onChange={(event) => setActiveEntity(event.target.checked)}
              required
              aria-required="true"
            />
            <span>I confirm this business is an active LLC or corporation.</span>
          </label>
          <label className="check">
            <input
              id="agency-conduct"
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              required
              aria-required="true"
            />
            <span>{CODE_OF_CONDUCT}</span>
          </label>
          <PuzzleCaptcha solved={solved} onSolved={setSolved} />
          {isConsumerEmail(officialEmail) ? (
            <p className="field-error" role="alert">
              Use an official business email. Gmail, Yahoo, Hotmail, and Outlook addresses are not accepted.
            </p>
          ) : null}
          {notice ? <p role="status">{notice}</p> : null}
          {error ? (
            <p className="field-error" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn btn-solid" type="submit" disabled={!canSubmit}>
            Register
          </button>
        </form>
      )}
    </div>
  );
}

export function AgencyAdminPage() {
  usePageTitle("Agency review · Model Me Pro");
  const editor = usePageCopy("mmp.page.agencyAdmin.v1", {
    eyebrow: "Admin",
    title: "Agency verification",
    lede: "Approve or reject a registration.",
    empty: "No agencies yet.",
  });
  const copy = editor.shown;
  const revision = useAgencyRevision();
  const agencies = readAgencies();
  void revision;
  const [note, setNote] = useState("");

  function decide(id: string, status: "APPROVED" | "REJECTED") {
    setAgencyStatus(id, status);
    setNote("Recorded.");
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
      <LegalLine />
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      {note ? <p>{note}</p> : null}
      {agencies.length === 0 ? <p>{copy.empty}</p> : null}
      {AGENCY_STATUSES.map((status) => (
        <section key={status} aria-label={status}>
          <h2>{status}</h2>
          <ul className="agency-admin-list">
            {agencies
              .filter((agency) => agency.status === status)
              .map((agency) => (
                <li key={agency.id}>
                  <h3>{agency.companyName}</h3>
                  <p>{agency.officialEmail}</p>
                  <p>{agency.businessAddress}</p>
                  <p>
                    {agency.country}
                    {" · "}
                    {agency.taxIdOrEin}
                    {agency.talentLicenseNumber ? ` · License ${agency.talentLicenseNumber}` : ""}
                  </p>
                  {agency.websiteUrl ? (
                    <p>
                      <a href={agency.websiteUrl} target="_blank" rel="noopener noreferrer">
                        Open website
                      </a>
                    </p>
                  ) : null}
                  {agency.activeLlcOrCorporation ? <p>Active LLC or corporation</p> : null}
                  {agency.verificationDoc?.dataUrl.startsWith("data:image/") ? (
                    <img className="doc-preview" src={agency.verificationDoc.dataUrl} alt="" />
                  ) : null}
                  {agency.verificationDoc ? (
                    <p>
                      <a href={agency.verificationDoc.dataUrl} target="_blank" rel="noopener noreferrer">
                        Open verification file
                      </a>
                    </p>
                  ) : null}
                  <div className="buyer-picks">
                    <button type="button" onClick={() => decide(agency.id, "APPROVED")}>
                      Approve
                    </button>
                    <button type="button" onClick={() => decide(agency.id, "REJECTED")}>
                      Reject
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Lookbook({
  agency,
  model,
  onClose,
}: {
  agency: AgencyAccount;
  model: ModelDirectoryProfile;
  onClose: () => void;
}) {
  const [projectTitle, setProjectTitle] = useState("");
  const [shootDates, setShootDates] = useState("");
  const [location, setLocation] = useState("");
  const [compensationDetails, setCompensationDetails] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const age = ageFromDateOfBirth(model.dateOfBirth);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      projectTitle.trim().length < 2 ||
      shootDates.trim().length < 2 ||
      location.trim().length < 2 ||
      compensationDetails.trim().length < 2 ||
      message.trim().length < 2
    ) {
      setError("Add the project, dates, location, compensation, and a message.");
      return;
    }
    saveInquiry({
      agencyId: agency.id,
      modelId: model.modelId,
      projectTitle: projectTitle.trim(),
      shootDates: shootDates.trim(),
      location: location.trim(),
      compensationDetails: compensationDetails.trim(),
      message: message.trim(),
    });
    setError("");
    setSent(true);
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lookbook-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="btn btn-line" type="button" onClick={onClose}>
          Close
        </button>
        <h2 id="lookbook-title">{model.stageName}</h2>
        <p>
          {model.city}, {model.country}
          {age !== null ? ` · ${age}` : ""}
          {" · "}
          {formatHeight(model.heightInches)}
          {" · "}
          {model.hairColor}
          {" · "}
          {model.eyeColor}
        </p>
        <ul className="lookbook">
          {model.portfolioImages.map((src) => (
            <li key={src}>
              <img src={src} alt="" />
            </li>
          ))}
        </ul>
        {sent ? (
          <div>
            <p>Inquiry saved. Reply off-platform.</p>
            <p>{agency.companyName}</p>
            {agency.websiteUrl ? (
              <p>
                <a href={agency.websiteUrl} target="_blank" rel="noopener noreferrer">
                  {agency.websiteUrl}
                </a>
              </p>
            ) : null}
            <p>
              <a href={`mailto:${agency.officialEmail}`}>{agency.officialEmail}</a>
            </p>
            <p>{projectTitle}</p>
            <p>{shootDates}</p>
            <p>{location}</p>
            <p>{compensationDetails}</p>
            <p>{message}</p>
            <p>Casting contact: {model.castingContactEmail}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <h3>Send Casting Inquiry</h3>
            <div className="field">
              <label htmlFor="inq-title">Project</label>
              <input id="inq-title" value={projectTitle} onChange={(event) => setProjectTitle(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="inq-dates">Shoot dates</label>
              <input id="inq-dates" value={shootDates} onChange={(event) => setShootDates(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="inq-location">Location</label>
              <input id="inq-location" value={location} onChange={(event) => setLocation(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="inq-pay">Compensation</label>
              <input
                id="inq-pay"
                value={compensationDetails}
                onChange={(event) => setCompensationDetails(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="inq-message">Message</label>
              <textarea id="inq-message" rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
            {error ? (
              <p className="field-error" role="alert">
                {error}
              </p>
            ) : null}
            <button className="btn btn-solid" type="submit">
              Send Casting Inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function DirectoryBrowser({ agency }: { agency: AgencyAccount }) {
  const revision = useAgencyRevision();
  const models = visibleDirectoryModels();
  void revision;
  const [hair, setHair] = useState<HairColor[]>([]);
  const [eyes, setEyes] = useState<EyeColor[]>([]);
  const [heightMin, setHeightMin] = useState(HEIGHT_MIN);
  const [heightMax, setHeightMax] = useState(HEIGHT_MAX);
  const [ageMin, setAgeMin] = useState(AGE_MIN);
  const [ageMax, setAgeMax] = useState(AGE_MAX);
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle<T extends string>(list: T[], value: T, setList: (next: T[]) => void) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  const filtered = useMemo(
    () =>
      models.filter((model) => {
        const age = ageFromDateOfBirth(model.dateOfBirth);
        if (age === null || age < ageMin || age > ageMax) return false;
        if (model.heightInches < heightMin || model.heightInches > heightMax) return false;
        if (hair.length > 0 && !hair.includes(model.hairColor)) return false;
        if (eyes.length > 0 && !eyes.includes(model.eyeColor)) return false;
        return true;
      }),
    [models, hair, eyes, heightMin, heightMax, ageMin, ageMax],
  );
  const open = filtered.find((model) => model.modelId === openId) ?? null;

  return (
    <>
      <form className="directory-filters" aria-label="Directory filters">
        <fieldset>
          <legend>Hair</legend>
          {HAIR_COLORS.map((color) => (
            <label key={color} className="check">
              <input
                type="checkbox"
                checked={hair.includes(color)}
                onChange={() => toggle(hair, color, setHair)}
              />
              <span>{color}</span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>Eyes</legend>
          {EYE_COLORS.map((color) => (
            <label key={color} className="check">
              <input type="checkbox" checked={eyes.includes(color)} onChange={() => toggle(eyes, color, setEyes)} />
              <span>{color}</span>
            </label>
          ))}
        </fieldset>
        <label>
          Height from
          <select value={heightMin} onChange={(event) => setHeightMin(Number(event.target.value))}>
            {heightOptions().map((inches) => (
              <option key={inches} value={inches}>
                {formatHeight(inches)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Height to
          <select value={heightMax} onChange={(event) => setHeightMax(Number(event.target.value))}>
            {heightOptions().map((inches) => (
              <option key={inches} value={inches}>
                {formatHeight(inches)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Age from
          <input
            type="number"
            min={AGE_MIN}
            max={AGE_MAX}
            value={ageMin}
            onChange={(event) => setAgeMin(Number(event.target.value))}
          />
        </label>
        <label>
          Age to
          <input
            type="number"
            min={AGE_MIN}
            max={AGE_MAX}
            value={ageMax}
            onChange={(event) => setAgeMax(Number(event.target.value))}
          />
        </label>
        <button
          className="btn btn-line"
          type="button"
          onClick={() => {
            setHair([]);
            setEyes([]);
            setHeightMin(HEIGHT_MIN);
            setHeightMax(HEIGHT_MAX);
            setAgeMin(AGE_MIN);
            setAgeMax(AGE_MAX);
          }}
        >
          Reset
        </button>
      </form>
      <p aria-live="polite">{filtered.length} in the directory</p>
      <ul className="directory-grid">
        {filtered.map((model) => {
          const age = ageFromDateOfBirth(model.dateOfBirth);
          return (
            <li key={model.modelId}>
              <button type="button" className="model-card" onClick={() => setOpenId(model.modelId)}>
                {model.portfolioImages[0] ? <img src={model.portfolioImages[0]} alt="" /> : <span className="headshot-empty" />}
                <strong>{model.stageName}</strong>
                <span>
                  {model.city}, {model.country}
                </span>
                <span>{age}</span>
                <span>{formatHeight(model.heightInches)}</span>
                <span>
                  {model.hairColor}
                  {" · "}
                  {model.eyeColor}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {open ? <Lookbook agency={agency} model={open} onClose={() => setOpenId(null)} /> : null}
    </>
  );
}

export function AgencyDirectoryPage() {
  usePageTitle("Agency directory · Model Me Pro");
  const editor = usePageCopy("mmp.page.agencyDirectory.v1", {
    eyebrow: "Agencies",
    title: "Directory",
    lede: "Approved agencies can read opted-in profiles. There is no booking fee.",
    register: "Register an agency",
    registerTail: " to request directory access.",
    pending: "Verification in Progress",
    rejected: "This registration was not approved.",
  });
  const copy = editor.shown;
  const revision = useAgencyRevision();
  const agency = readAgencySession();
  void revision;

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
      <LegalLine />
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      {!agency ? (
        <p>
          <Link to="/agencies/register">{copy.register}</Link>
          {copy.registerTail}
        </p>
      ) : null}
      {agency?.status === "PENDING" ? <h2>{copy.pending}</h2> : null}
      {agency?.status === "REJECTED" ? <p>{copy.rejected}</p> : null}
      {agency ? <InAppMail agency={agency} /> : null}
      {agency?.status === "APPROVED" ? (
        <p>
          <Link to="/feed">{agency.companyName}</Link> has a verified agency profile on the feed.
        </p>
      ) : null}
      {agency?.status === "APPROVED" ? <DirectoryBrowser agency={agency} /> : null}
    </div>
  );
}
