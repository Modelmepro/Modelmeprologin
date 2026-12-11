import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { EntryGate } from "./EntryGate";
import { readAdminSession, useAdminSession } from "../lib/admin";
import { usePurchase } from "../context/PurchaseContext";
import { readAgencySession } from "../lib/agencyPortal";
import { accountExists, hasSiteAccess, isAccountFlow, readEntryGate, subscribeEntryGate } from "../lib/entryGate";

const NAV = [
  { to: "/courses", label: "Lessons" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/events", label: "Events" },
  { to: "/about", label: "About" },
];

const VISIT = [
  ...NAV,
  { to: "/profile", label: "Your profile" },
  { to: "/feed", label: "Feed" },
  { to: "/founder", label: "Founder view" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/contribute", label: "Contribute" },
  { to: "/agencies/register", label: "Agencies" },
  { to: "/agencies/directory", label: "Agency directory" },
  { to: "/admin/agencies", label: "Agency review" },
  { to: "/admin", label: "Admin" },
];

function navClass(isActive: boolean) {
  return isActive ? "is-active" : undefined;
}

function requiredPortal(pathname: string): string | null {
  if (pathname === "/terms" || pathname === "/privacy" || pathname.startsWith("/admin")) return null;
  if (readAdminSession()) return null;
  const gate = readEntryGate();
  if (!gate.yes) return null;
  if (gate.role === "model" && !accountExists()) return "/create-profile";
  if (gate.role === "agent" && !readAgencySession()) return "/agencies/register";
  return null;
}

export function SiteLayout() {
  const { notice } = usePurchase();
  const admin = useAdminSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const [gateRev, setGateRev] = useState(0);
  const location = useLocation();
  const portal = requiredPortal(location.pathname);
  void gateRev;
  const gate = readEntryGate();
  const open = hasSiteAccess();
  const creating = isAccountFlow(location.pathname, gate);
  const adminLogin = location.pathname === "/admin/login";
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => subscribeEntryGate(() => setGateRev((value) => value + 1)), []);

  useEffect(() => {
    setMenuOpen(false);
    setVisitOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  if (!open && !creating && !adminLogin) {
    return (
      <div className="site">
        <EntryGate />
      </div>
    );
  }

  if (!open) {
    return (
      <div className="site">
        <div className="sky-venus" aria-hidden="true" />
        <main id="main">
          <Outlet />
        </main>
      </div>
    );
  }

  return (
    <div className="site">
      <div className="sky-venus" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <p className="sr-only" role="status">
        {notice}
      </p>
      <header className="site-nav">
        <div className="nav-bar">
          <Link to="/" className="wordmark">
            Model Me Pro
          </Link>
          <nav className="nav-desktop" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => navClass(isActive)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-tools">
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>
        {menuOpen ? (
          <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="mobile-top">
              <p className="eyebrow">Model Me Pro</p>
              <button type="button" ref={closeRef} onClick={() => setMenuOpen(false)}>
                Close
              </button>
            </div>
            <nav aria-label="Mobile">
              {NAV.map((item) => (
                <NavLink key={item.to} to={item.to}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
        <main id="main">
          {portal && location.pathname !== portal ? <Navigate to={portal} replace /> : <Outlet />}
        </main>
        <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <p className="wordmark">Model Me Pro</p>
            <p>
              Come do the lesson with us. Model Me Pro LLC is not an agency. The written lessons,
              the private feed, and the chance of a covered trip are here. Travel is an opportunity,
              not a promise.
            </p>
          </div>
          {admin ? (
            <div className="visit-menu">
              <button
                type="button"
                className="eyebrow visit-toggle"
                aria-expanded={visitOpen}
                aria-controls="visit-links"
                onClick={() => setVisitOpen((open) => !open)}
              >
                Visit
              </button>
              {visitOpen ? (
                <ul className="footer-links" id="visit-links">
                  {VISIT.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
          <div>
            <p className="fineprint">© {new Date().getFullYear()} Model Me Pro LLC</p>
          </div>
        </div>
        </footer>
      <EntryGate />
    </div>
  );
}
