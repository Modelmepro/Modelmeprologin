import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  hasSiteAccess,
  isAccountFlow,
  readEntryGate,
  subscribeEntryGate,
  writeEntryGate,
  type EntryGateRecord,
  type EntryRole,
} from "../lib/entryGate";

export function EntryGate() {
  const location = useLocation();
  const navigate = useNavigate();
  const [gate, setGate] = useState<EntryGateRecord>(() => readEntryGate());
  const [open, setOpen] = useState(() => hasSiteAccess());

  useEffect(() => subscribeEntryGate(() => {
    setGate(readEntryGate());
    setOpen(hasSiteAccess());
  }), []);

  const visible = !open && !isAccountFlow(location.pathname, gate);

  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  if (!visible) return null;

  function update(next: EntryGateRecord) {
    writeEntryGate(next);
    setGate(readEntryGate());
  }

  function enter(role: EntryRole) {
    const next: EntryGateRecord = { yes: true, role };
    writeEntryGate(next);
    setGate(next);
    navigate(role === "agent" ? "/agencies/register" : "/create-profile");
  }

  return (
    <div className="entry-gate" role="dialog" aria-modal="true" aria-labelledby="entry-question">
      <div className="sky-venus" aria-hidden="true" />
      <div className="entry-gate-card">
        {gate.yes ? (
          <>
            <h1 id="entry-question">Model or Agent?</h1>
            <div className="entry-choice">
              <button type="button" className="btn btn-solid" onClick={() => enter("model")}>
                Model
              </button>
              <button type="button" className="btn btn-solid" onClick={() => enter("agent")}>
                Agent
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 id="entry-question">Would you like to work with Model Me Pro?</h1>
            <button type="button" className="btn btn-solid" onClick={() => update({ ...gate, yes: true })}>
              Yes
            </button>
          </>
        )}
      </div>
      <Link className="btn entry-admin" to="/admin/login">
        Admin
      </Link>
    </div>
  );
}
