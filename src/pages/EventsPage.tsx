import { useState } from "react";
import { CopyForm, PageEditBar } from "../components/PageEditBar";
import { PageHeader } from "../components/PageHeader";
import { usePageCopy } from "../lib/usePageCopy";
import { usePageTitle } from "../lib/usePageTitle";

type EventItem = { title: string; dates: string; place: string; note?: string };

export type TravelEvent = { title: string; dates: string; place: string; group: "Local" | "Passport" };

export function travelEvents(): TravelEvent[] {
  return [
    ...LOCAL.map((event) => ({ title: event.title, dates: event.dates, place: event.place, group: "Local" as const })),
    ...PASSPORT.map((event) => ({
      title: event.title,
      dates: event.dates,
      place: event.place,
      group: "Passport" as const,
    })),
  ].sort((a, b) => eventStart(a.dates) - eventStart(b.dates) || a.title.localeCompare(b.title));
}

const LOCAL: EventItem[] = [
  { title: "Sundance Film Festival", dates: "January 21–31, 2027", place: "Boulder, CO" },
  { title: "New York Fashion Week (Fall/Winter)", dates: "February 9–16, 2027", place: "New York, NY" },
  { title: "Miami International Boat Show", dates: "February 10–14, 2027", place: "Miami, FL" },
  { title: "Super Bowl LXI", dates: "February 14, 2027", place: "Inglewood, CA" },
  { title: "South Beach Wine & Food Festival", dates: "February 25–28, 2027", place: "Miami Beach, FL" },
  { title: "The Amelia Concours d'Elegance", dates: "March 4–7, 2027", place: "Amelia Island, FL" },
  { title: "The Masters Tournament", dates: "April 5–11, 2027", place: "Augusta, GA" },
  {
    title: "Coachella Valley Music & Arts Festival",
    dates: "April 9–11 and April 16–18, 2027",
    place: "Indio, CA",
  },
  { title: "Formula 1 Miami Grand Prix", dates: "April 30 – May 2, 2027", place: "Miami Gardens, FL" },
  { title: "Kentucky Derby", dates: "May 1, 2027", place: "Louisville, KY" },
  { title: "U.S. Open Golf Championship", dates: "June 14–20, 2027", place: "Pebble Beach, CA" },
  { title: "Food & Wine Classic in Aspen", dates: "June 18–20, 2027", place: "Aspen, CO" },
  { title: "Festival Napa Valley", dates: "July 16–25, 2027", place: "Napa Valley, CA" },
  { title: "Monterey Car Week", dates: "August 6–15, 2027", place: "Monterey and Pebble Beach, CA" },
  { title: "Pebble Beach Concours d'Elegance", dates: "August 15, 2027", place: "Pebble Beach, CA" },
  { title: "US Open Tennis Championships", dates: "August 29 – September 12, 2027", place: "New York, NY" },
  { title: "New York Fashion Week (Spring/Summer)", dates: "September 9–15, 2027", place: "New York, NY" },
  { title: "Formula 1 United States Grand Prix", dates: "October 22–24, 2027", place: "Austin, TX" },
  {
    title: "Fort Lauderdale International Boat Show (FLIBS)",
    dates: "October 27–31, 2027",
    place: "Fort Lauderdale, FL",
  },
  { title: "Breeders' Cup World Championships", dates: "October 29–30, 2027", place: "Elmont, NY" },
  { title: "Formula 1 Las Vegas Grand Prix", dates: "November 18–20, 2027", place: "Las Vegas, NV" },
  { title: "Art Basel Miami Beach", dates: "December 3–6, 2027", place: "Miami Beach, FL" },
];

const PASSPORT: EventItem[] = [
  { title: "Snow Polo World Cup St. Moritz", dates: "January 22–24, 2027", place: "St. Moritz, Switzerland" },
  { title: "Vienna Opera Ball", dates: "February 4, 2027", place: "Vienna, Austria" },
  { title: "White Turf St. Moritz", dates: "February 7, 14, and 21, 2027", place: "St. Moritz, Switzerland" },
  { title: "Art Basel Hong Kong", dates: "March 25–27, 2027", place: "Hong Kong, China" },
  { title: "Dubai World Cup", dates: "March 27, 2027", place: "Dubai, United Arab Emirates" },
  { title: "Watches and Wonders Geneva", dates: "April 5–11, 2027", place: "Geneva, Switzerland" },
  { title: "Salone del Mobile (Milan)", dates: "April 13–18, 2027", place: "Milan, Italy" },
  {
    title: "Cannes Film Festival",
    dates: "May 11–22, 2027",
    place: "Cannes, France",
  },
  { title: "Formula 1 Monaco Grand Prix", dates: "June 4–6, 2027", place: "Monte Carlo, Monaco" },
  { title: "Royal Ascot", dates: "June 15–19, 2027", place: "Ascot, United Kingdom" },
  { title: "Art Basel (Basel)", dates: "June 17–20, 2027", place: "Basel, Switzerland" },
  { title: "Wimbledon Championships", dates: "June 28 – July 11, 2027", place: "London, United Kingdom" },
  { title: "Henley Royal Regatta", dates: "June 29 – July 4, 2027", place: "Henley-on-Thames, United Kingdom" },
  { title: "Goodwood Festival of Speed", dates: "July 15–18, 2027", place: "Chichester, United Kingdom" },
  { title: "Salzburg Festival", dates: "July 16 – August 29, 2027", place: "Salzburg, Austria" },
  { title: "Monaco Yacht Show", dates: "September 22–25, 2027", place: "Monte Carlo, Monaco" },
  { title: "Formula 1 Abu Dhabi Grand Prix", dates: "December 10–12, 2027", place: "Abu Dhabi, United Arab Emirates" },
];

const PAGE_SIZE = 4;

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

function eventStart(dates: string): number {
  const year = Number(dates.match(/(\d{4})/)?.[1] ?? 2027);
  const monthName = dates.match(/[A-Za-z]+/)?.[0]?.toLowerCase() ?? "january";
  const month = Math.max(0, MONTHS.indexOf(monthName));
  const day = Number(dates.match(/[A-Za-z]+\s+(\d{1,2})/)?.[1] ?? 1);
  return Date.UTC(year, month, day);
}

function byDate(a: EventItem, b: EventItem): number {
  return eventStart(a.dates) - eventStart(b.dates) || a.title.localeCompare(b.title);
}

function EventList({ events }: { events: EventItem[] }) {
  return (
    <ol className="event-list">
      {events.map((event) => (
        <li key={event.title}>
          <h3>{event.title}</h3>
          <p className="where">{event.place}</p>
          <p className="when">{event.dates}</p>
        </li>
      ))}
    </ol>
  );
}

export function EventsPage() {
  usePageTitle("Events · Model Me Pro");
  const editor = usePageCopy("mmp.page.events.v1", {
    eyebrow: "Photo, video, and networking",
    title: "Events",
    lede: "These are events Model Me Pro may attend to make photographs and video, and for networking. A name on this list is not a promise that the company will be there. It is not a ticket, and it is not a contract.",
    localTab: "Local",
    passportTab: "Passport",
  });
  const copy = editor.shown;
  const [group, setGroup] = useState<"local" | "passport">("local");
  const [pageByGroup, setPageByGroup] = useState({ local: 0, passport: 0 });
  const choices = [
    { id: "local" as const, label: copy.localTab, events: [...LOCAL].sort(byDate) },
    { id: "passport" as const, label: copy.passportTab, events: [...PASSPORT].sort(byDate) },
  ];
  const active = choices.find((item) => item.id === group) ?? choices[0];
  const pages = Math.max(1, Math.ceil(active.events.length / PAGE_SIZE));
  const page = Math.min(pageByGroup[active.id], pages - 1);
  const visible = active.events.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  function setPage(next: number) {
    setPageByGroup((current) => ({ ...current, [active.id]: next }));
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
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <div className="event-choices">
        <div>
          {choices.map((item) => (
            <button key={item.id} type="button" className="event-choice" onClick={() => setGroup(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <div>
          <EventList events={visible} />
          <div className="event-pager">
            <button type="button" className="btn btn-line" onClick={() => setPage(page - 1)} disabled={page === 0}>
              Previous
            </button>
            <button type="button" className="btn btn-line" onClick={() => setPage(page + 1)} disabled={page >= pages - 1}>
              Next
            </button>
            <p className="fineprint">
              {page + 1} of {pages}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
