// Print route: renders all seven slides stacked as fixed 16:9 pages
// with hard page breaks, so a headless-Chrome print produces a clean
// 7-page PDF. Server component, no interactivity. Slide content is
// imported from ../slides so it never drifts from the live deck.
import { EXECUTIVE_SLIDES as SLIDES } from "../executive-slides";

export const metadata = {
  title: "Compliance Droid — deck (print)",
};

export default function Print() {
  return (
    <main className="print-deck">
      {SLIDES.map((Slide, idx) => (
        <section className="print-page" key={idx}>
          <Slide />
          <div className="print-foot">
            <span>COMPLIANCE DROID &middot; FACTORY PROPOSAL</span>
            <span>
              {String(idx + 1).padStart(2, "0")} /{" "}
              {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </section>
      ))}
    </main>
  );
}
