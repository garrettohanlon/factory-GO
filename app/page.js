"use client";

// ============================================================
// The deck. Seven full-screen slides with keyboard + click nav.
// Left/Right arrows (or the on-screen dots) move between slides.
// Slide 7 links out to the live demo at /demo.
// ============================================================
import { useState, useEffect, useCallback } from "react";

// Each entry below is one slide, rendered by <Slide />.
const SLIDES = [
  // ---------- 1. Title ----------
  () => (
    <div className="slide">
      <div className="eyebrow">A product proposal for Factory</div>
      <h1>
        Compliance Droid
      </h1>
      <p className="lede">
        The governance layer that lets autonomous coding agents ship in
        regulated industries. It is a product, and it is the key that unlocks
        Factory&apos;s hardest, highest-value accounts.
      </p>
      <div className="metrics">
        <div className="metric">
          <div className="n accent-text">$0</div>
          <div className="l">
            of autonomous-agent value a bank can capture today. The code is
            ready. Governance is the blocker.
          </div>
        </div>
        <div className="metric">
          <div className="n">2026</div>
          <div className="l">
            The year AI-authored change outpaced human review. The manual
            control model broke this year.
          </div>
        </div>
        <div className="metric">
          <div className="n">Garrett O&apos;Hanlon</div>
          <div className="l">
            Built and operated an autonomous agent inside a Fortune-500
            regulated lender. This problem is lived, not theorized.
          </div>
        </div>
      </div>
    </div>
  ),

  // ---------- 2. The problem ----------
  () => (
    <div className="slide">
      <div className="eyebrow">01 / The problem</div>
      <h2>
        Droids can write the code. In a regulated shop, they still
        can&apos;t <span className="accent-text">ship</span> it.
      </h2>
      <div className="cols">
        <ul className="blist">
          <li>
            Autonomous agents now write merge-ready production code. The volume
            of AI-authored change is exploding.
          </li>
          <li>
            In banks, insurers, and hospitals, every change is governed. Change
            control, audit trails, model risk (SR 11-7), fair-lending, bias,
            SOC 2, PCI, red teaming.
          </li>
          <li>
            That governance is manual, human, and after-the-fact. It assumes a
            person is accountable for, and can review, every single change.
          </li>
        </ul>
        <div>
          <div className="note">
            <b>The double bind.</b> The industries with the most to gain from
            coding agents (regulated, legacy-heavy) are the ones that can least
            adopt them. Compliance was a speed bump at human speed. At agent
            speed it is the wall.
          </div>
          <div className="note" style={{ marginTop: 16 }}>
            <b>Seen firsthand.</b> Building an autonomous sales agent inside a
            Fortune-500 regulated lender, deployment gated on red teaming and
            fair-lending, not on code. Trust was the bottleneck, every time.
          </div>
        </div>
      </div>
    </div>
  ),

  // ---------- 3. Why now ----------
  () => (
    <div className="slide">
      <div className="eyebrow">02 / Why now</div>
      <h2>Four forces just converged.</h2>
      <div className="cols-4">
        <div className="card">
          <div className="k">Force 01</div>
          <h3>Capability crossed the line</h3>
          <p>
            Agents started writing production-grade code in 2025-26. The input
            volume is now real and rising fast.
          </p>
        </div>
        <div className="card">
          <div className="k">Force 02</div>
          <h3>Regulation is arriving</h3>
          <p>
            EU AI Act high-risk duties phasing in. US model-risk and
            state-level AI and lending laws tightening. &quot;Show me the
            audit trail for the AI&quot; is now a hard gate.
          </p>
        </div>
        <div className="card">
          <div className="k">Force 03</div>
          <h3>Manual review broke</h3>
          <p>
            AI-generated change already exceeds what human reviewers and
            compliance teams can inspect. You now need an agent to govern the
            agents.
          </p>
        </div>
        <div className="card">
          <div className="k">Force 04</div>
          <h3>Enterprises are stalled</h3>
          <p>
            They pilot droids, then freeze at &quot;deploy autonomously in
            production&quot; on governance. That stall is the market.
          </p>
        </div>
      </div>
      <div className="note" style={{ marginTop: 22 }}>
        <b>The timing thesis.</b> Coding agents removed the writing bottleneck
        this year. Governance is the exposed new one. Whoever owns the trust
        layer owns regulated software.
      </div>
    </div>
  ),

  // ---------- 4. Who it's for + value ----------
  () => (
    <div className="slide">
      <div className="eyebrow">03 / Who it&apos;s for and the value</div>
      <h2>The buyer who is stuck, and the value that unsticks them.</h2>
      <div className="cols-3">
        <div className="card">
          <div className="k">Economic buyer</div>
          <p>
            CISO, Head of Engineering Governance, Model Risk, or Chief
            Compliance Officer. Finance first, then insurance, healthcare,
            government.
          </p>
        </div>
        <div className="card">
          <div className="k">User</div>
          <p>
            The compliance reviewer, the engineering lead, and the platform
            team rolling out droids. It clears their queue instead of adding to
            it.
          </p>
        </div>
        <div className="card">
          <div className="k">The value</div>
          <p>
            Turns &quot;we can&apos;t let agents touch production&quot; into
            &quot;we can.&quot; Audit prep goes from a multi-week fire drill to
            continuous.
          </p>
        </div>
      </div>
      <div className="note" style={{ marginTop: 22 }}>
        <b>The unlock for Factory.</b> This product sells the rest of the
        platform. It is the yes from risk, security, and procurement that
        unblocks every other droid. One product, one go-to-market wedge into
        the accounts everyone else can&apos;t enter.
      </div>
    </div>
  ),

  // ---------- 5. What it does ----------
  () => (
    <div className="slide">
      <div className="eyebrow">04 / What it does</div>
      <h2>
        A droid that governs every change, human- or droid-authored.
      </h2>
      <div className="flow">
        <div className="step">
          <div className="num">01</div>
          <h4>Policy-as-code mapping</h4>
          <p>
            Maps each change to the frameworks that apply (SR 11-7, SOC 2, PCI,
            fair-lending, internal change policy) and checks it.
          </p>
        </div>
        <div className="step">
          <div className="num">02</div>
          <h4>Continuous red teaming</h4>
          <p>
            For AI-behavior changes, auto-runs adversarial tests across harm
            categories: financial, regulatory, bias, reputational.
          </p>
        </div>
        <div className="step">
          <div className="num">03</div>
          <h4>Audit artifact generation</h4>
          <p>
            Produces the change justification, risk assessment, and evidence
            package in the format auditors expect. Continuous, not a scramble.
          </p>
        </div>
        <div className="step">
          <div className="num">04</div>
          <h4>Human-in-the-loop escalation</h4>
          <p>
            Routes only genuinely risky changes to a person, with a pre-built
            brief. Everything else flows straight through.
          </p>
        </div>
        <div className="step">
          <div className="num">05</div>
          <h4>Accountability record</h4>
          <p>
            Creates the who-is-accountable-and-why layer regulators require, on
            every change, automatically.
          </p>
        </div>
      </div>
      <div className="note" style={{ marginTop: 22 }}>
        <b>Native, not bolted on.</b> It only works because it sits where the
        code is written. Factory already orchestrates the droids and owns the
        SDLC. Governance becomes part of the authoring loop, not a gate after
        it.
      </div>
    </div>
  ),

  // ---------- 6. Why Factory + GTM + risks ----------
  () => (
    <div className="slide">
      <div className="eyebrow">05 / Why Factory, wedge, and risks</div>
      <h2>Why this is a Factory product, not a startup.</h2>
      <div className="cols">
        <div>
          <ul className="blist tight">
            <li>
              <b>Native advantage.</b>{" "}
              <span>
                Bolting compliance on after the fact is the broken status quo.
                Factory can kill it from inside the authoring loop.
              </span>
            </li>
            <li>
              <b>Product and GTM at once.</b>{" "}
              <span>
                It makes Factory&apos;s own droids deployable in regulated
                shops. Rare to have both in one build.
              </span>
            </li>
            <li>
              <b>Land and expand.</b>{" "}
              <span>
                Land as the thing that lets them pilot at all. Expand into the
                system of record for engineering governance. Sticky by design.
              </span>
            </li>
          </ul>
        </div>
        <div>
          <div className="card">
            <div className="k">Risks I&apos;d name first</div>
            <ul className="blist tight" style={{ marginTop: 4 }}>
              <li>
                <span>
                  Regulatory mapping is deep and vertical-specific. Wedge on
                  banking and lending first, where the expertise already is.
                </span>
              </li>
              <li>
                <span>
                  Trusting an agent to do governance is itself a trust problem.
                  It augments the accountable human, it does not replace them.
                </span>
              </li>
              <li>
                <span>
                  A false &quot;compliant&quot; is dangerous. Raise the floor,
                  full transparency, human accountable on anything material.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  ),

  // ---------- 7. Roadmap + demo CTA ----------
  () => (
    <div className="slide">
      <div className="eyebrow">06 / Roadmap and the ask</div>
      <h2>
        v1 governs the change. v2 governs the whole{" "}
        <span className="accent-text">agent fleet</span>.
      </h2>
      <div className="cols-3">
        <div className="card">
          <div className="k">v1 — Now</div>
          <h3>Change-level governance</h3>
          <p>
            Per-PR control checks, red teaming, audit artifacts, escalation.
            Land in one regulated banking account.
          </p>
        </div>
        <div className="card">
          <div className="k">v2 — Next</div>
          <h3>Fleet-level governance</h3>
          <p>
            Policy across every droid in the org. Continuous posture, drift
            detection, board-ready reporting.
          </p>
        </div>
        <div className="card">
          <div className="k">v3 — Vision</div>
          <h3>The trust system of record</h3>
          <p>
            The layer regulators and auditors read from directly. Factory
            becomes the safe default for regulated software.
          </p>
        </div>
      </div>
      <div
        style={{
          marginTop: 30,
          display: "flex",
          gap: 14,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <a className="btn" href="/demo">
          See the live demo
          <span aria-hidden>&rarr;</span>
        </a>
        <span className="pill">
          One screen. A droid&apos;s PR, governed in real time.
        </span>
      </div>
    </div>
  ),
];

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
