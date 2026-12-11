import type { CopyShape } from "../lib/usePageCopy";

function labelFor(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replace(/\bBrand\b/g, "Lesson")
    .replace(/\bProgram\b/g, "Lesson");
}

export function PageEditBar({
  editing,
  error,
  onEdit,
  onSave,
  onRestore,
  onCancel,
}: {
  editing: boolean;
  error: string;
  onEdit: () => void;
  onSave: () => void;
  onRestore: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="page-edit">
      {editing ? (
        <div className="buyer-picks">
          <button type="button" className="btn btn-solid" onClick={onSave}>
            Save
          </button>
          <button type="button" onClick={onRestore}>
            Restore original
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      ) : (
        <div className="buyer-picks">
          <button type="button" className="btn btn-line" onClick={onEdit}>
            Edit
          </button>
          <button type="button" onClick={onRestore}>
            Restore original
          </button>
        </div>
      )}
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function CopyForm({
  copy,
  onText,
  onList,
}: {
  copy: CopyShape;
  onText: (field: string, value: string) => void;
  onList: (field: string, index: number, value: string) => void;
}) {
  return (
    <div className="checkout-form">
      {Object.entries(copy).map(([key, value]) =>
        typeof value === "string" ? (
          <div className="field" key={key}>
            <label htmlFor={`copy-${key}`}>{labelFor(key)}</label>
            {value.length > 90 ? (
              <textarea
                id={`copy-${key}`}
                rows={4}
                value={value}
                onChange={(event) => onText(key, event.target.value)}
              />
            ) : (
              <input id={`copy-${key}`} value={value} onChange={(event) => onText(key, event.target.value)} />
            )}
          </div>
        ) : (
          value.map((item, index) => (
            <div className="field" key={`${key}-${index}`}>
              <label htmlFor={`copy-${key}-${index}`}>
                {labelFor(key)} {index + 1}
              </label>
              <textarea
                id={`copy-${key}-${index}`}
                rows={3}
                value={item}
                onChange={(event) => onList(key, index, event.target.value)}
              />
            </div>
          ))
        ),
      )}
    </div>
  );
}
