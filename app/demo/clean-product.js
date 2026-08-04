"use client";

import { useMemo, useState } from "react";

const ISSUE = {
  id: "INC-2471",
  service: "Mortgage Eligibility Engine",
  repo: "mortgage-eligibility",
  detected: "2 minutes ago",
  owner: "Model Risk · Raj Gupta",
};

const STAGES = ["Issue", "Diagnose", "Monitor", "Fix", "Verify"];

function Badge({ children, tone = "neutral" }) {
  return <span className={`clean-badge ${tone}`}>{children}</span>;
}

function Button({ children, onClick, secondary = false, disabled = false }) {
  return <button className={`clean-button ${secondary ? "secondary" : ""}`} onClick={onClick} disabled={disabled}>{children}</button>;
}

function Evidence({ label, value, status = "Recorded" }) {
  return <div className="clean-evidence"><span>{label}</span><b>{value}</b><small>{status}</small></div>;
}

function StageNav({ stage, setStage }) {
  return <nav className="clean-stages">{STAGES.map((item, index) => <button key={item} className={index === stage ? "active" : index < stage ? "done" : ""} onClick={() => index <= stage && setStage(index)}><i>{index < stage ? "✓" : index + 1}</i><span>{item}</span></button>)}</nav>;
}

function Issue({ setStage }) {
  return <section className="clean-panel clean-issue">
    <div className="clean-panel-head"><div><span className="clean-kicker">Signal / production</span><h2>Approval rates changed after a cache rollout</h2><p>Compliance Droid detected a fairness regression in the mortgage decision path.</p></div><Badge tone="warning">Needs attention</Badge></div>
    <div className="clean-issue-grid">
      <div><span className="clean-label">Observed</span><strong>2.8%</strong><p>approval-rate delta for non-traditional income sources</p></div>
      <div><span className="clean-label">Threshold</span><strong>1.0%</strong><p>Fair Lending review threshold</p></div>
      <div><span className="clean-label">Started</span><strong>09:41</strong><p>after commit <code>f7a91c2</code> reached production</p></div>
    </div>
    <div className="clean-callout warning"><b>Why this matters</b><span>The cache key ignores income source. Applicants with the same ID can receive a decision calculated for a different source.</span></div>
    <div className="clean-actions"><Button onClick={() => setStage(1)}>Diagnose issue →</Button></div>
  </section>;
}

function Diagnose({ setStage }) {
  return <section className="clean-panel">
    <div className="clean-panel-head"><div><span className="clean-kicker">Step 02 / Diagnosis</span><h2>Root cause identified</h2><p>The droid traced the signal from the decision metric to the changed code path.</p></div><Badge tone="warning">Confirmed</Badge></div>
    <div className="clean-trace"><div><span>1</span><div><b>Signal</b><p>Non-traditional income approvals fell 2.8%.</p></div></div><div><span>2</span><div><b>Changed path</b><p><code>cache_service.py:44</code> serves cached income by applicant ID only.</p></div></div><div><span>3</span><div><b>Root cause</b><p>The key omits <code>income_source</code>, causing cross-source cache collisions.</p></div></div></div>
    <div className="clean-diff"><div className="clean-diff-head">Proposed remediation <Badge tone="pass">Low-risk fix</Badge></div><pre><span className="minus">- cache_key = applicant.id</span>{"\n"}<span className="plus">+ cache_key = f"{'{'}applicant.id{'}'}:{'{'}income_source{'}'}"</span></pre></div>
    <div className="clean-actions"><Button secondary onClick={() => setStage(0)}>← Back</Button><Button onClick={() => setStage(2)}>Start monitoring →</Button></div>
  </section>;
}

function Monitor({ setStage }) {
  const bars = [42, 45, 48, 51, 54, 57, 62, 68, 74, 82, 88, 91];
  return <section className="clean-panel">
    <div className="clean-panel-head"><div><span className="clean-kicker">Step 03 / Monitoring</span><h2>Watch the issue in production</h2><p>Two signals will decide whether the remediation is safe to ship.</p></div><Badge tone="live">Live · 30 sec ago</Badge></div>
    <div className="clean-monitor-grid"><div className="clean-metric"><span className="clean-label">Fairness delta</span><strong className="amber">2.8%</strong><small>Target: below 1.0%</small><div className="clean-meter"><i style={{ width: "72%" }} /></div></div><div className="clean-metric"><span className="clean-label">Cache collision rate</span><strong>4.6%</strong><small>Target: below 0.5%</small><div className="clean-meter red-meter"><i style={{ width: "86%" }} /></div></div></div>
    <div className="clean-chart"><div className="clean-chart-title"><b>Approval delta after deployment</b><span>Last 12 samples</span></div><div className="clean-bars">{bars.map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><div className="clean-axis"><span>09:41</span><span>now</span></div></div>
    <div className="clean-evidence-row"><Evidence label="Telemetry" value="Decision outcomes · 30 sec cadence" /><Evidence label="Alert" value="FL-DELTA-001 fired" status="Open" /><Evidence label="Owner" value={ISSUE.owner} /></div>
    <div className="clean-actions"><Button secondary onClick={() => setStage(1)}>← Diagnosis</Button><Button onClick={() => setStage(3)}>Apply fix →</Button></div>
  </section>;
}

function Fix({ setStage }) {
  const [approved, setApproved] = useState(false);
  return <section className="clean-panel">
    <div className="clean-panel-head"><div><span className="clean-kicker">Step 04 / Remediation</span><h2>Fix the cache key</h2><p>Compliance Droid prepared a narrow patch and attached the evidence required for approval.</p></div><Badge tone={approved ? "pass" : "warning"}>{approved ? "Approved" : "Approval required"}</Badge></div>
    <div className="clean-fix-list"><Evidence label="Change" value="PR-4830 · 1 file · +1 −1" /><Evidence label="Test plan" value="Fair Lending Regression · 240 cases" /><Evidence label="Rollback" value="Revert PR-4830 · under 2 minutes" /></div>
    <div className="clean-callout"><b>Human judgment</b><span>Model Risk owns the approval because this change affects a regulated decision. The droid can prepare and validate it, not silently ship it.</span></div>
    {!approved ? <div className="clean-actions"><Button secondary onClick={() => setStage(2)}>← Monitoring</Button><Button onClick={() => setApproved(true)}>Approve and deploy fix</Button></div> : <div className="clean-actions"><span className="clean-approved">✓ Fix deployed to canary · 10% traffic</span><Button onClick={() => setStage(4)}>Verify outcome →</Button></div>}
  </section>;
}

function Verify({ setStage }) {
  const [verified, setVerified] = useState(false);
  return <section className="clean-panel clean-verified">
    <div className="clean-panel-head"><div><span className="clean-kicker">Step 05 / Verification</span><h2>{verified ? "Issue resolved" : "Prove the fix worked"}</h2><p>{verified ? "The same monitor that found the issue confirms the decision path is healthy." : "Run the regression and compare the live signals against the original alert."}</p></div><Badge tone={verified ? "pass" : "warning"}>{verified ? "Resolved" : "Ready to verify"}</Badge></div>
    <div className="clean-result-grid"><div><span className="clean-label">Fairness delta</span><strong className={verified ? "green" : "amber"}>{verified ? "0.4%" : "2.8%"}</strong><small>{verified ? "Below 1.0% threshold" : "Before fix"}</small></div><div><span className="clean-label">Collision rate</span><strong className={verified ? "green" : "red"}>{verified ? "0.1%" : "4.6%"}</strong><small>{verified ? "Below 0.5% threshold" : "Before fix"}</small></div><div><span className="clean-label">Regression suite</span><strong className={verified ? "green" : ""}>{verified ? "240 / 240" : "Pending"}</strong><small>{verified ? "Passed" : "Run required"}</small></div></div>
    <div className="clean-callout success"><b>Closed-loop evidence</b><span>Issue → root cause → patch → owner approval → production telemetry. Every step is linked to the same incident record.</span></div>
    <div className="clean-actions"><Button secondary onClick={() => setStage(3)}>← Fix</Button>{!verified && <Button onClick={() => setVerified(true)}>Run verification</Button>}{verified && <Button onClick={() => setStage(0)}>Start another investigation</Button>}</div>
  </section>;
}

export default function CleanProduct() {
  const [stage, setStage] = useState(0);
  const content = useMemo(() => [<Issue setStage={setStage} />, <Diagnose setStage={setStage} />, <Monitor setStage={setStage} />, <Fix setStage={setStage} />, <Verify setStage={setStage} />][stage], [stage]);
  return <main className="clean-app"><header className="clean-header"><a href="/" className="clean-brand"><span>C</span><div>Compliance Droid<small>Signal-to-fix control plane</small></div></a><div className="clean-context"><span className="clean-live-dot" /> Acme National Bank <b>/</b> Production</div><div className="clean-issue-id">{ISSUE.id}</div></header><div className="clean-body"><div className="clean-intro"><div><span className="clean-kicker">One issue. One accountable path.</span><h1>Find the problem.<br /><em>Fix the outcome.</em></h1><p>Compliance Droid turns a production signal into a diagnosed, monitored, human-approved remediation.</p></div><div className="clean-status"><span>INCIDENT STATUS</span><strong>{stage === 4 ? "Resolved" : "Investigating"}</strong><small>{ISSUE.service} · {ISSUE.detected}</small></div></div><StageNav stage={stage} setStage={setStage} />{content}<div className="clean-footer"><span>COMPLIANCE DROID · SYNTHETIC BANKING DATA</span><span>Evidence is attached at every step</span></div></div></main>;
}
