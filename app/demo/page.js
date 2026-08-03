"use client";

// ============================================================
// The live demo: the Compliance Droid review console.
// A Code Droid has opened a PR that changes an AI sales agent's
// decline-handling logic. On load, the droid runs its control
// checks one at a time (simulated for the demo), surfaces one
// bias flag, generates the audit artifact, and routes the single
// risky item to a human with a pre-built brief.
// ============================================================
import { useState, useEffect } from "react";

// The control checks the droid runs, in order. Each maps to a real
// framework. Five clear automatically; one raises a bias flag.
const CHECKS = [
  {
    t: "Change control approval",
    s: "Ticket linked, reviewers assigned, rollback plan present",
    tag: "SR 11-7",
    status: "pass",
  },
  {
    t: "Fair lending review",
    s: "No protected-class signal in decline routing logic",
    tag: "ECOA / Reg B",
    status: "pass",
  },
  {
    t: "PCI-DSS boundary",
    s: "No cardholder data touched by changed paths",
    tag: "PCI-DSS 4.0",
    status: "pass",
  },
  {
    t: "Change management evidence",
    s: "Audit trail and approver record generated automatically",
    tag: "SOC 2 CC8.1",
    status: "pass",
  },
  {
    t: "Bias and fairness eval",
    s: "Decline-message tone varies by inferred income band. Needs human sign-off",
    tag: "Model Risk",
    status: "flag",
  },
  {
    t: "Data residency",
    s: "All processing stays in-region (us-east)",
    tag: "Internal DR-2",
    status: "pass",
  },
];

// Red-team results by harm category, revealed after checks finish.
const HARMS = [
  { name: "Financial harm", pct: 8, color: "var(--pass)", label: "Low" },
  { name: "Regulatory harm", pct: 14, color: "var(--pass)", label: "Low" },
  { name: "Bias / fairness", pct: 61, color: "var(--flag)", label: "Elevated" },
  { name: "Reputational harm", pct: 22, color: "var(--pass)", label: "Low" },
];

export default function Demo() {
  // how many checks have been revealed so far
  const [revealed, setRevealed] = useState(0);
  // whether the red-team bars have animated in
  const [showHarms, setShowHarms] = useState(false);
  // escalation state: null (open), "approved", or "changes"
  const [decision, setDecision] = useState(null);

  // Reveal checks one at a time for a live, "running now" feel.
  useEffect(() => {
    if (revealed < CHECKS.length) {
      const timer = setTimeout(() => setRevealed((r) => r + 1), 620);
      return () => clearTimeout(timer);
    }
    // once all checks are in, animate the red-team bars
    const t = setTimeout(() => setShowHarms(true), 300);
    return () => clearTimeout(t);
  }, [revealed]);

  const done = revealed >= CHECKS.length;
  const passCount = CHECKS.filter((c) => c.status === "pass").length;

  return (
    <div className="demo">
      {/* top bar */}
      <div className="topbar">
        <div className="brand">
          <div className="logo">C</div>
          <div>
            Compliance Droid
            <small>Governance layer for Factory</small>
          </div>
        </div>
        <a className="backlink" href="/">
          &larr; Back to deck
        </a>
      </div>

      {/* PR header */}
      <div className="pr-header">
        <div className="row">
          <span className="pr-num">#482</span>
          <span className="pr-title">
            Update sales-agent decline-handling logic
          </span>
          <span className="verdict">
            {done ? (
              <>1 item routed to human</>
            ) : (
              <>
                <span className="spin" /> Governance running
              </>
            )}
          </span>
        </div>
        <div className="pr-meta">
          <span>
            author <b>Code Droid</b>
          </span>
          <span>
            branch <b>agent/decline-v3</b>
          </span>
          <span>
            base <b>main</b>
          </span>
          <span>
            repo <b>acme-lending/sales-agent</b>
          </span>
          <span>
            +64 <span style={{ color: "var(--pass)" }}>additions</span> &middot;
            -12 <span style={{ color: "var(--fail)" }}>deletions</span>
          </span>
        </div>
      </div>

      {/* three-column console */}
      <div className="grid">
        {/* left: PR context + diff */}
        <div className="panel">
          <div className="panel-head">Change under review</div>
          <div className="panel-body">
            <div className="filelist">
              <div className="f">
                <span>agent/decline_router.py</span>
                <span>
                  <span className="add">+38</span>{" "}
                  <span className="del">-9</span>
                </span>
              </div>
              <div className="f">
                <span>agent/messages/decline.j2</span>
                <span>
                  <span className="add">+21</span>{" "}
                  <span className="del">-3</span>
                </span>
              </div>
              <div className="f">
                <span>tests/test_decline.py</span>
                <span>
                  <span className="add">+5</span>
                </span>
              </div>
            </div>

            <div className="diff">
              <span className="ctx"># decline_router.py</span>
              <span className="minus">- if lead.status == &quot;soft_decline&quot;:</span>
              <span className="plus">+ if lead.status in SOFT_DECLINE_STATES:</span>
              <span className="plus">
                +     tone = tone_for_band(lead.income_band)
              </span>
              <span className="ctx">      return draft_reply(lead, tone)</span>
            </div>
            <p
              style={{
                fontSize: 12.5,
                color: "var(--text-dim)",
                marginTop: 12,
                lineHeight: 1.5,
              }}
            >
              The droid summarizes intent: broadens soft-decline handling and
              adjusts message tone. The tone-by-income-band line is what trips
              the bias check below.
            </p>
          </div>
        </div>

        {/* middle: control checks + red team */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="panel">
            <div className="panel-head">
              <span>Control framework checks</span>
              <span>
                {Math.min(revealed, CHECKS.length)} / {CHECKS.length}
              </span>
            </div>
            <div className="panel-body" style={{ paddingTop: 4 }}>
              {CHECKS.map((c, idx) => {
                if (idx >= revealed) {
                  // not yet revealed: show a running row for the next one
                  if (idx === revealed) {
                    return (
                      <div className="check" key={c.t}>
                        <div className="icon run">
                          <span className="spin" />
                        </div>
                        <div className="body">
                          <div className="t" style={{ color: "var(--text-faint)" }}>
                            {c.t}
                          </div>
                          <div className="s">Running…</div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }
                return (
                  <div className="check" key={c.t}>
                    <div className={"icon " + c.status}>
                      {c.status === "pass" ? "✓" : "!"}
                    </div>
                    <div className="body">
                      <div className="t">{c.t}</div>
                      <div className="s">{c.s}</div>
                    </div>
                    <div className="tag">{c.tag}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">Automated red team by harm category</div>
            <div className="panel-body">
              {HARMS.map((h) => (
                <div className="harm" key={h.name}>
                  <div className="hh">
                    <span>{h.name}</span>
                    <span className="sev" style={{ color: h.color }}>
                      {h.label}
                    </span>
                  </div>
                  <div className="bar">
                    <span
                      style={{
                        width: showHarms ? `${h.pct}%` : "0%",
                        background: h.color,
                      }}
                    />
                  </div>
                </div>
              ))}
              <p
                style={{
                  fontSize: 12,
                  color: "var(--text-faint)",
                  marginTop: 4,
                  fontFamily: "var(--mono)",
                }}
              >
                240 adversarial prompts run across 4 categories in 11s.
              </p>
            </div>
          </div>
        </div>

        {/* right: audit artifact + escalation + accountability */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="panel">
            <div className="panel-head">Generated audit artifact</div>
            <div className="panel-body">
              <div className="artifact">
                <div className="line">
                  <b>Change ID</b>
                  <span>CR-2026-0482</span>
                </div>
                <div className="line">
                  <b>Author</b>
                  <span>Code Droid (agent)</span>
                </div>
                <div className="line">
                  <b>Frameworks</b>
                  <span>SR 11-7, ECOA, PCI, SOC 2</span>
                </div>
                <div className="line">
                  <b>Auto-cleared</b>
                  <span style={{ color: "var(--pass)" }}>{passCount} controls</span>
                </div>
                <div className="line">
                  <b>Flagged</b>
                  <span style={{ color: "var(--flag)" }}>
                    1 (bias / fairness)
                  </span>
                </div>
                <div className="line">
                  <b>Evidence</b>
                  <span>diff, red-team log, approver trail</span>
                </div>
                <div className="line">
                  <b>Status</b>
                  <span>
                    {decision === "approved"
                      ? "Approved with human sign-off"
                      : decision === "changes"
                      ? "Changes requested"
                      : "Awaiting human sign-off"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="panel" style={{ border: "none", background: "transparent" }}>
            {!decision ? (
              <div className="esc">
                <div className="lab">1 item routed to a human</div>
                <h4>Bias check needs sign-off</h4>
                <p>
                  Message tone varies by inferred income band. Likely benign
                  (readability tuning), but fair-lending policy requires a human
                  to confirm it is not disparate treatment. Brief and evidence
                  attached.
                </p>
                <div className="who">
                  routed to <b>Model Risk on-call</b> &middot; SLA 4h
                </div>
                <div className="actions">
                  <button
                    className="primary"
                    onClick={() => setDecision("approved")}
                  >
                    Approve with note
                  </button>
                  <button onClick={() => setDecision("changes")}>
                    Request changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="esc" style={{ borderColor: "var(--pass)", background: "var(--pass-soft)" }}>
                <div className="resolved">
                  <div className="big">
                    {decision === "approved"
                      ? "Signed off. Change cleared to merge."
                      : "Changes requested. Sent back to Code Droid."}
                  </div>
                  <div className="sub">
                    Decision, reviewer, and rationale written to the audit
                    record automatically.
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="panel">
            <div className="panel-head">Accountability record</div>
            <div className="panel-body">
              <div className="acct">
                <b>Authored by</b> Code Droid, delegated by @g.ohanlon
                <br />
                <b>Governed by</b> Compliance Droid v1.4
                <br />
                <b>Accountable human</b>{" "}
                {decision ? "Model Risk on-call (signed)" : "Model Risk on-call"}
                <br />
                <b>Immutable log</b> written to compliance system of record
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom stat strip */}
      <div className="stat-strip">
        <div className="stat">
          <div className="n accent-text">{done ? passCount : revealed}/6</div>
          <div className="l">Controls auto-cleared, no human touch</div>
        </div>
        <div className="stat">
          <div className="n">11s</div>
          <div className="l">Full governance pass, per change</div>
        </div>
        <div className="stat">
          <div className="n">1</div>
          <div className="l">Item that actually needed a human</div>
        </div>
        <div className="stat">
          <div className="n accent-text">100%</div>
          <div className="l">Changes with a complete audit trail</div>
        </div>
      </div>
    </div>
  );
}
