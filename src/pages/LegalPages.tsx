import { LEGAL_CONTACT_EMAIL } from "../content/legal";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

const TERMS = {
  title: "Terms of Service",
  s1: "1. Operator & Legal Entity",
  s2: "2. Binding Agreement & Billing",
  s3: "3. Intellectual Property",
  s4: "4. Governing Law",
  s5: "5. Subscriptions, Automatic Renewal & Cancellation",
  s6: "6. Contributor Submissions, Model Likeness & User Content",
};

export function TermsPage() {
  usePageTitle("Terms of Service · Model Me Pro");
  const editor = usePageCopy("mmp.page.terms.v1", TERMS);
  const copy = editor.shown;

  return (
    <article className="wrap page-pad prose legal-doc">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <h1>{copy.title}</h1>
      <section>
        <h2>{copy.s1}</h2>
        <p>
          Welcome to Model Me Pro (the "Site"). This website and its digital content,
          subscription services, and related offerings are owned, published, and operated by Model
          Me Pro LLC, a Nevada limited liability company ("Company," "we," "us," or "our"), with a
          principal mailing address at 304 S. Jones Blvd #789, Las Vegas, NV 89107.
        </p>
      </section>
      <section>
        <h2>{copy.s2}</h2>
        <p>
          Any subscription, purchase, advertiser placement, or agreement entered into through this Site
          constitutes a legally binding contract strictly between you and Model Me Pro LLC. All
          invoices, receipts, and payment processing are conducted exclusively under the legal name
          Model Me Pro LLC.
        </p>
      </section>
      <section>
        <h2>{copy.s3}</h2>
        <p>
          The Model Me Pro name, along with all articles, photography, graphics, layout designs, and
          digital media published on the Site, are the exclusive property of Model Me Pro LLC or
          its licensors and are protected under United States and international copyright and
          trademark laws.
        </p>
      </section>
      <section>
        <h2>{copy.s4}</h2>
        <p>
          These Terms and any disputes arising out of or relating to this Site or your relationship
          with Model Me Pro LLC shall be governed by and construed in accordance with the laws of
          the State of Nevada, without regard to conflict-of-law principles.
        </p>
      </section>
      <section>
        <h2>{copy.s5}</h2>
        <p>
          a. Recurring Billing Authorization. Paid subscriptions are billed on a recurring
          periodic basis (such as monthly or annually, depending on the plan you select at
          checkout) by Model Me Pro LLC. By enrolling in a subscription, you authorize Model Me Pro
          LLC to automatically charge your designated payment method at the start of each billing
          cycle at the then-current subscription rate, plus applicable taxes, until you cancel.
        </p>
        <p>
          b. Free Trials & Promotional Offers. If your subscription begins with a free trial or
          promotional rate, your payment method will automatically be charged the standard
          recurring subscription rate on the day after the trial or promotional period ends unless
          you cancel before that date.
        </p>
        <p>
          c. How to Cancel. You may cancel your subscription at any time before your next scheduled
          renewal date to avoid future charges. You can cancel directly through your account
          settings on the Site or by emailing{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a> at least 24 hours
          before your renewal date. Cancellation takes effect at the end of your current paid
          billing period, and you will retain access to the Site through the remainder of that period.
        </p>
        <p id="refund-policy">
          d. Refund Policy & Price Changes. Except where required by applicable law, subscription
          fees are non-refundable once a billing cycle has begun, and we do not provide prorated
          refunds for partial billing periods. If Model Me Pro LLC changes the subscription price,
          we will notify you by email in advance so you have the opportunity to cancel before the
          new rate takes effect.
        </p>
      </section>
      <section id="property-rights">
        <h2>{copy.s6}</h2>
        <p>
          a. Grant of License for Submissions. If you submit, upload, or provide any photographs,
          videos, articles, interviews, portfolios, comments, or other materials ("User Content") to
          Model Me Pro LLC, you retain ownership of your underlying intellectual property,
          but you grant Model Me Pro LLC a worldwide, non-exclusive, royalty-free, perpetual,
          transferable, and sublicensable license to use, reproduce, edit, format, publish,
          distribute, and display such User Content in connection with Model Me Pro LLC and
          its promotional, social media, and marketing channels across all media formats.
        </p>
        <p>
          b. Name, Image & Likeness Release. By submitting User Content or participating in a
          feature, interview, or photoshoot for Model Me Pro, you irrevocably consent to and authorize Model
          Me Pro LLC to use your name, stage name, image, voice, biographical details, and likeness
          in connection with the publication, advertising, and promotion of Model Me Pro
          LLC, without additional compensation unless otherwise agreed in a separate written
          contract signed by Model Me Pro LLC.
        </p>
        <p>
          c. Warranties & Third-Party Clearances. You represent and warrant that: (i) you own all
          rights to your User Content or have obtained all necessary written permissions, copyright
          licenses, and model/photographer releases required to grant the rights above; and (ii)
          your User Content does not infringe upon any third-party intellectual property, privacy,
          or publicity rights. You agree to indemnify and hold harmless Model Me Pro LLC from any
          claims arising out of a breach of these representations.
        </p>
        <p>
          d. Editorial Discretion. Model Me Pro LLC reserves the right, in its sole discretion, to
          edit, crop, decline, or remove any User Content at any time without notice.
        </p>
      </section>
    </article>
  );
}

export function PrivacyPage() {
  usePageTitle("Privacy Policy · Model Me Pro");
  const editor = usePageCopy("mmp.page.privacy.v1", {
    title: "Privacy Policy",
    effective: "Effective Date: December 4, 2026",
  });
  const copy = editor.shown;

  return (
    <article className="wrap page-pad prose legal-doc">
      <PageEditBar
        editing={editor.editing}
        error={editor.error}
        onEdit={editor.openEditor}
        onSave={editor.save}
        onRestore={editor.restore}
        onCancel={editor.cancel}
      />
      {editor.editing ? <CopyForm copy={copy} onText={editor.setText} onList={editor.setListItem} /> : null}
      <h1>{copy.title}</h1>
      <p>{copy.effective}</p>
      <p>
        This Privacy Policy describes how Model Me Pro LLC ("Company," "we," "us," or "our")
        collects, uses, and protects personal information when you visit, subscribe to, or
        interact with this Site. Model Me Pro LLC is the legal operator and data
        controller for all information collected through this Site.
      </p>
      <p>
        Contact Information:
        <br />
        Model Me Pro LLC
        <br />
        304 S. Jones Blvd #789, Las Vegas, NV 89107
        <br />
        Email: <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
      </p>
    </article>
  );
}
