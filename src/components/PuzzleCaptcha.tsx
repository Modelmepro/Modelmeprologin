import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type PuzzleCaptchaProps = {
  solved: boolean;
  onSolved: (solved: boolean) => void;
};

export function PuzzleCaptcha({ solved, onSolved }: PuzzleCaptchaProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [{ target, start }] = useState(() => {
    const mark = 24 + Math.random() * 52;
    return { target: mark, start: mark > 50 ? 8 : 92 };
  });
  const [pos, setPos] = useState(start);

  function place(value: number) {
    const next = Math.min(96, Math.max(4, value));
    if (Math.abs(next - target) <= 3.5) {
      setPos(target);
      onSolved(true);
      return;
    }
    setPos(next);
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (solved) return;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (solved || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    place(((event.clientX - rect.left) / rect.width) * 100);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (solved) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    place(pos + (event.key === "ArrowRight" ? 2 : -2));
  }

  return (
    <div className="puzzle">
      <p id="puzzle-hint">Slide the piece to the mark.</p>
      <div className="puzzle-track" ref={trackRef}>
        <span className="puzzle-mark" style={{ left: `${target}%` }} />
        <button
          type="button"
          className={solved ? "puzzle-piece is-solved" : "puzzle-piece"}
          style={{ left: `${pos}%` }}
          aria-describedby="puzzle-hint"
          aria-label="Puzzle piece"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={solved ? "Puzzle solved." : "Not aligned"}
          role="slider"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onKeyDown={onKeyDown}
        />
      </div>
      <p className="fineprint" role="status">
        {solved ? "Puzzle solved." : ""}
      </p>
    </div>
  );
}
