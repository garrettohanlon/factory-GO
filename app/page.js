"use client";

// ============================================================
// The interactive deck. Seven full-screen slides with keyboard
// and click navigation. Slide content lives in ./slides so the
// print route (/print) stays in sync automatically.
// Left/Right arrows (or the dots) move between slides.
// ============================================================
import { useState, useEffect, useCallback } from "react";
import { EXECUTIVE_SLIDES as SLIDES } from "./executive-slides";

export default function Deck() {
  const [i, setI] = useState(0);
  const n = SLIDES.length;

  // move between slides, clamped to the deck bounds
  const go = useCallback(
    (dir) => setI((v) => Math.min(n - 1, Math.max(0, v + dir))),
    [n]
  );

  // keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown")
        go(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
      if (e.key === "Home") setI(0);
      if (e.key === "End") setI(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, n]);

  const Current = SLIDES[i];

  return (
    <main className="deck">
      {/* top progress bar reflects position in the deck */}
      <div className="progress" style={{ width: `${((i + 1) / n) * 100}%` }} />

      <Current />

      <div className="deck-footer">
        <div>COMPLIANCE DROID &middot; FACTORY PROPOSAL</div>
        <div className="dots">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              className={"dot" + (idx === i ? " active" : "")}
              onClick={() => setI(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        <div>
          <span className="kbd">&larr;</span> <span className="kbd">&rarr;</span>{" "}
          &nbsp;{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </div>
      </div>
    </main>
  );
}
