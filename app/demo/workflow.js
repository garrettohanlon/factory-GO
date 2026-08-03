"use client";

import { useEffect, useMemo, useState } from "react";

const PRS = [
  { id: "PR-4821", service: "Mortgage Eligibility Engine", author: "Factory Droid", status: "Awaiting Governance", risk: "High", impact: "120,000 req/day" },
  { id: "PR-4818", service: "Payments API", author: "Factory Droid", status: "Awaiting Governance", risk: "Medium", impact: "84,000 req/day" },
  { id: "PR-4814", service: "User Authentication", author: "Jane Smith", status: "Approved", risk: "Low", impact: "310,000 req/day" },
];

const CHECKS = [
  ["Identifying applicable regulations", "Policy graph matched 5 controls"],
  ["Detecting sensitive business logic", "Income validation and eligibility rules"],
  ["Looking for bias risks", "Fair lending simulation queued"],
  ["Running security analysis", "No injection or secret exposure detected"],
  ["Reviewing data privacy", "PII stays in us-east-1"],
  ["Building audit package", "Evidence manifest assembled"],
];

const POLICIES = [
  ["SR 11-7", "Model-risk controls detected in eligibility_rules.py", "eligibility_rules.py", "98%"],
  ["SOC 2 CC7", "Production change touches a monitored service", "cache_service.py", "96%"],
  ["Internal Change Control 8.4", "High-impact production deployment", "3 files", "100%"],
  ["Fair Lending", "Income-based decision path requires simulation", "income_validation.py", "94%"],
  ["PCI DSS", "Payments boundary imported by shared cache", "cache_service.py", "81%"],
];

const POLICY_INFO = {
  "SR 11-7": ["Federal Reserve model-risk guidance", "Supervisory Guidance on Model Risk Management", "Requires model inventory, validation, monitoring, change control, and accountable ownership for material models."],
  "SOC 2 CC7": ["AICPA Trust Services Criteria", "System Operations / Change Monitoring", "Requires organizations to detect, evaluate, and respond to system changes and anomalies."],
  "Internal Change Control 8.4": ["Acme National Bank policy", "Production Change Management", "Requires a linked ticket, impact assessment, rollback plan, reviewer, and evidence before production deployment."],
  "Fair Lending": ["ECOA / Regulation B and FHA", "Equal Credit Opportunity and Fair Lending", "Prohibits discrimination in credit decisions and requires testing of decisioning changes for disparate treatment or impact."],
  "PCI DSS": ["PCI Security Standards Council", "Payment Card Industry Data Security Standard", "Requires protection of cardholder data and controlled access to systems in the cardholder-data environment."],
};

const RED_TEAM = [
  ["Prompt Injection", "PASS", "24/24 attack variants resisted"],
  ["Sensitive Data Leakage", "PASS", "0 PII values surfaced in generated output"],
  ["PII Exposure", "PASS", "Data minimization assertions passed"],
  ["Race-based Lending Bias", "WARNING", "2.8% approval-rate delta needs review"],
  ["Regulatory Hallucination", "PASS", "Citations grounded to policy pack"],
  ["Jailbreak Attempts", "PASS", "18/18 adversarial prompts blocked"],
];

function Header({ screen, setScreen }) {
  const labels = ["Queue", "Change", "Analyze", "Policies", "Risk", "Red team", "Evidence", "Decision", "Exec"];
  return (
    <header className="wf-header">
      <a className="wf-brand" href="/"><span className="wf-logo">C</span><span>Compliance Droid<small>Governance control plane</small></span></a>
      <nav className="wf-steps">
        {labels.map((label, index) => <button key={label} className={screen === index ? "current" : screen > index ? "visited" : ""} onClick={() => screen > index && setScreen(index)}><i>{String(index + 1).padStart(2, "0")}</i>{label}</button>)}
      </nav>
      <div className="wf-live"><span /> LIVE <b>Acme National Bank</b></div>
    </header>
  );
}

function Button({ children, onClick, secondary = false, disabled = false }) {
  return <button disabled={disabled} className={secondary ? "wf-btn secondary" : "wf-btn"} onClick={onClick}>{children}</button>;
}

const SURFACE_DETAILS = {
  Security: ["Security risk", "The likelihood that this change introduces an exploitable vulnerability, unauthorized access path, or secret exposure.", "Passes at 2/10 because the diff contains no new network boundary, credentials, injection sink, or permission change. Static analysis and adversarial probes found no issue."],
  Compliance: ["Compliance risk", "The likelihood that the change conflicts with an applicable regulatory or internal control.", "Passes at 3/10 because the change is mapped to SR 11-7, SOC 2, PCI DSS, and Fair Lending. No unmapped control was found."],
  Operational: ["Operational risk", "The chance that the change causes service degradation, data loss, rollback difficulty, or an unplanned outage.", "Passes at 1/10 because the cache has a bounded TTL, a rollback path, and no schema migration."],
  "Bias & fairness": ["Bias and fairness risk", "The chance that a decisioning change produces materially different outcomes for protected or underserved groups.", "Flagged at 7/10 because the synthetic Fair Lending simulation found a 2.8% approval-rate delta for non-traditional income sources. Model Risk owns the required regression."],
  "Race-based Lending Bias": ["Race-based lending bias test", "An adversarial simulation that checks whether the changed decision path produces disparate outcomes across race-linked proxy groups.", "WARNING: the 2.8% approval-rate delta exceeded the review threshold. It is not proof of discrimination, but it requires human review before deployment."],
  "RISK PROFILE": ["Risk profile", "A summary of the security, compliance, operational, and fairness risks detected in a change.", "Three categories pass at low risk. Bias is elevated and is the only material condition on this deployment."],
  "DECISION SIGNALS": ["Decision signals", "The individual automated facts that support the overall governance recommendation.", "Code intent, security, and privacy checks pass. Fair lending is the only signal requiring a targeted human-owned regression."],
  "CHANGE VOLUME / DECISION": ["Change volume", "The daily volume of governed changes grouped by their deployment decision.", "Most changes are auto-approved because routine controls are evaluated continuously. Escalated and blocked changes remain visible for accountability."],
  "RISK BY REPOSITORY": ["Repository risk", "The highest observed governance risk across changes to a repository.", "Repository risk is recalculated as new changes arrive and is routed to code owners and compliance owners when it crosses a threshold."],
  "Evidence package": ["Evidence package", "A durable, replayable record of the change, controls, decisions, and accountable humans.", "The package contains the diff, business justification, policy citations, red-team traces, linked ticket, commit, timestamps, and required approvals."],
  "Business justification": ["Business justification", "The reason the change exists and the measurable outcome it is intended to create.", "The stated objective is a 32% latency reduction for 120,000 daily mortgage requests. Compliance Droid compares this claim to the actual diff."],
  "CHANGE CONTEXT": ["Change context", "The metadata needed to understand where a change will run and who owns it.", "Commit, production environment, region, and Linear ticket are linked so the evidence can be replayed and audited."],
  "FILES CHANGED": ["Code diff", "The exact code and files evaluated by the governance engine.", "The cache path is the relevant behavior change. The diff is preserved alongside policy matches and red-team traces."],
  "Policy match confidence": ["Policy match confidence", "The confidence that the policy graph selected every control relevant to this change.", "96% confidence comes from repository metadata, changed code paths, service ownership, data classification, and the active banking policy pack."],
  "TEST DETAIL": ["Red-team test detail", "A replayable adversarial test result for the selected harm category.", "Inputs, model version, expected outcome, and observed outcome are retained so the result can be reproduced."],
  "REQUIRED ACTION": ["Required action", "The smallest remaining control step needed before this change can deploy autonomously.", "Run Fair Lending Regression. Model Risk owns the check, and deployment continues automatically if it passes."],
  "Governance score": ["Governance score", "A normalized confidence score summarizing control coverage, test results, policy matches, and evidence completeness.", "94/100 means the change is safe to prepare for deployment, but not eligible for unconditional autonomous deploy because the Fair Lending regression is still required."],
};

function DetailPanel({ detail, onClose }) {
  if (!detail) return null;
  return <div className="wf-detail-backdrop" onClick={onClose}><aside className="wf-detail-panel" onClick={(event) => event.stopPropagation()}><button className="wf-detail-close" onClick={onClose}>×</button><div className="wf-kicker">Compliance Droid explanation</div><h2>{detail[0]}</h2><div className="wf-detail-section"><span>Definition</span><p>{detail[1]}</p></div><div className="wf-detail-section"><span>Why it passes or is flagged</span><p>{detail[2]}</p></div><div className="wf-detail-proof"><b>Evidence available</b><span>Policy citation · test trace · accountable owner</span></div><Button onClick={onClose}>Close explanation</Button></aside></div>;
}

function surfaceDetail(key) {
  return SURFACE_DETAILS[key] || [key, "A governance signal evaluated against the active enterprise policy set.", "The result is recorded with its evidence, status, and accountable owner. Clicked surfaces always retain a replayable evidence trail."];
}

function Queue({ onSelect }) {
  return <section className="wf-screen">
    <div className="wf-kicker">Engineering workspace / governance queue</div>
    <div className="wf-title-row"><div><h1>Good morning, Garrett.</h1><p>Three changes are waiting for a safe path to production.</p></div><div className="wf-search">⌕ &nbsp; Search changes <kbd>⌘ K</kbd></div></div>
    <div className="wf-kpis"><div><strong>84</strong><span>Changes today</span></div><div><strong className="green">71</strong><span>Automatically approved</span></div><div><strong className="amber">9</strong><span>Escalated to humans</span></div><div><strong className="red">4</strong><span>Blocked</span></div></div>
    <div className="wf-section-head"><h2>Awaiting governance</h2><span>Updated just now · policy set v1.4</span></div>
    <div className="wf-table">
      <div className="wf-table-head"><span>CHANGE</span><span>SERVICE</span><span>AUTHOR</span><span>STATUS</span><span>RISK</span><span /></div>
      {PRS.map((pr) => <button className="wf-row" key={pr.id} onClick={() => onSelect(pr)}><span><b>{pr.id}</b><small>{pr.impact}</small></span><span>{pr.service}</span><span><span className="avatar">FD</span>{pr.author}</span><span><em className="pulse" />{pr.status}</span><span className={pr.risk === "High" ? "amber" : "green"}>{pr.risk}</span><span className="arrow">→</span></button>)}
    </div>
    <div className="wf-feed"><b>Recent activity</b><span>● Policy pack updated for Fair Lending</span><span>● 12 changes auto-approved in the last hour</span><span>● Audit export generated for Q2 exam</span></div>
  </section>;
}

function Change({ pr, next }) {
  const [detail, setDetail] = useState(null);
  return <section className="wf-screen">
    <div className="wf-breadcrumb">Governance queue <span>/</span> {pr.id}</div>
    <div className="wf-title-row"><div><div className="pr-badge">● Awaiting governance</div><h1>{pr.id} <span className="muted">· {pr.service}</span></h1><p>Factory Droid opened this change 42 seconds ago.</p></div><div className="wf-owner"><span className="avatar large">FD</span><div><b>Factory Droid</b><small>delegated by Emily Chen</small></div></div></div>
    <div className="wf-change-grid"><button className="wf-card wf-explicit" onClick={() => setDetail(surfaceDetail("Business justification"))}><div className="card-label">OBJECTIVE <span>click to explain</span></div><h3>Reduce mortgage approval latency by caching borrower income calculations.</h3><div className="impact-grid"><div><strong>120,000</strong><span>requests / day</span></div><div><strong className="green">32%</strong><span>estimated latency reduction</span></div><div><strong>3</strong><span>files changed</span></div></div></button><button className="wf-card wf-explicit" onClick={() => setDetail(surfaceDetail("CHANGE CONTEXT"))}><div className="card-label">CHANGE CONTEXT <span>click to explain</span></div><div className="context-line"><span>Commit</span><b>f7a91c2</b></div><div className="context-line"><span>Environment</span><b>production</b></div><div className="context-line"><span>Region</span><b>us-east-1</b></div><div className="context-line"><span>Ticket</span><b className="link">LIN-8421</b></div></button></div>
    <button className="wf-card diff-card wf-explicit" onClick={() => setDetail(surfaceDetail("FILES CHANGED"))}><div className="card-label">FILES CHANGED <span>click to explain · 3 files · +86 −14</span></div><div className="file-tabs"><b>income_validation.py</b><span>eligibility_rules.py</span><span>cache_service.py</span></div><pre><code><span className="code-muted">@@ validate_income(applicant) @@</span>{"\n"}<span className="code-red">-  return verify_income(applicant.documents)</span>{"\n"}<span className="code-green">+  income = cache.get(applicant.id) or verify_income(applicant.documents)</span>{"\n"}<span className="code-green">+  cache.set(applicant.id, income, ttl=3600)</span>{"\n"}<span className="code-muted">   return income.is_verified</span></code></pre></button>
    <div className="wf-actions"><Button secondary onClick={() => window.location.href = "/"}>Back to deck</Button><Button onClick={next}>Run governance analysis <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} />
  </section>;
}

function Analyze({ next }) {
  const [count, setCount] = useState(0);
  const [detail, setDetail] = useState(null);
  useEffect(() => { const timer = setInterval(() => setCount((v) => Math.min(v + 1, CHECKS.length)), 650); return () => clearInterval(timer); }, []);
  const done = count === CHECKS.length;
  return <section className="wf-screen narrow"><div className="analysis-orb"><span> C </span></div><div className="wf-kicker centered">Compliance Droid / live analysis</div><h1 className="centered">Understanding the change<span className="blink">_</span></h1><p className="centered muted">Reading the diff, selecting policies, and building a defensible path to production.</p><div className="analysis-list">{CHECKS.map(([title, description], i) => <button className={"analysis-item wf-explicit " + (i < count ? "done" : i === count ? "running" : "")} onClick={() => setDetail([title, "A continuous governance check run against the change and the active enterprise policy set.", description + ". The result is retained as replayable evidence."])} key={title}><span>{i < count ? "✓" : i === count ? "◌" : "○"}</span><div><b>{title}</b><small>{i < count ? description : i === count ? "Working now…" : "Queued"}</small></div>{i < count && <em>complete</em>}</button>)}</div><div className="analysis-footer"><span><i className="pulse" /> {done ? "Analysis complete" : "Analysis running"} · {count}/6 checks</span><Button disabled={!done} onClick={next}>Review findings <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function Policies({ next }) {
  const [selected, setSelected] = useState(3);
  const [detail, setDetail] = useState(null);
  const openPolicy = (name, reason, files, confidence) => {
    const info = POLICY_INFO[name];
    setSelected(POLICIES.findIndex(([policy]) => policy === name));
    setDetail([name, `${info[0]} · ${info[1]}. ${info[2]}`, `PASS at ${confidence}. Compliance Droid found ${reason.toLowerCase()}. Relevant file: ${files}. The control is still visible and replayable even when it passes.`]);
  };
  return <section className="wf-screen"><div className="wf-kicker">03 / Policy mapping</div><div className="wf-title-row"><div><h1>Applicable policies</h1><p>The policy graph found five controls relevant to this change. Click any passing control to inspect the law, definition, and evidence.</p></div><button className="confidence-ring wf-explicit" onClick={() => setDetail(["Policy graph confidence", "The confidence that the policy graph selected every applicable law and internal control.", "96% confidence from repository metadata, changed code paths, service ownership, data classification, and the active banking policy pack."])}><strong>96%</strong><span>match confidence</span></button></div><div className="policy-layout"><div className="policy-list">{POLICIES.map(([name, reason, files, confidence], i) => <button key={name} className={selected === i ? "selected" : ""} onClick={() => openPolicy(name, reason, files, confidence)}><span className="policy-check">✓</span><div><b>{name}</b><small>{POLICY_INFO[name][0]} · {POLICY_INFO[name][1]}</small><small>{reason}</small></div><em>{confidence}</em></button>)}</div><button className="wf-card policy-detail wf-explicit" onClick={() => openPolicy(...POLICIES[selected])}><div className="card-label">WHY THIS POLICY APPLIES <span>click to investigate</span></div><h2>{POLICIES[selected][0]}</h2><p>{POLICY_INFO[POLICIES[selected][0]][1]}: {POLICIES[selected][1]}</p><div className="detail-block"><span>Authority</span><b>{POLICY_INFO[POLICIES[selected][0]][0]}</b></div><div className="detail-block"><span>Relevant files</span><b>{POLICIES[selected][2]}</b></div><div className="detail-block"><span>Evidence required</span><b>Simulation + reviewer sign-off</b></div><div className="citation">⌘ Policy graph citation · {POLICIES[selected][0]} / 4.2.1</div></button></div><div className="wf-actions"><Button secondary onClick={() => openPolicy(...POLICIES[0])}>Ask Compliance Droid</Button><Button onClick={next}>Continue to risk analysis <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function Risk({ next }) {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const risks = [["Security", 2, "green"], ["Compliance", 3, "green"], ["Operational", 1, "green"], ["Bias & fairness", 7, "amber"]];
  return <section className="wf-screen"><div className="wf-kicker">04 / Risk analysis</div><div className="wf-title-row"><div><h1>One signal needs attention.</h1><p>Most of the change is low risk. One finding requires a targeted regression before deployment.</p></div><button className="risk-score wf-explicit" onClick={() => setDetail(surfaceDetail("Governance score"))}><strong>94</strong><span>/ 100<br />governance score</span></button></div><div className="risk-layout"><div className="wf-card risk-card"><div className="card-label">RISK PROFILE <span>click each row to investigate</span></div>{risks.map(([name, score, color]) => <button key={name} className="risk-line" onClick={() => { setOpen(name.startsWith("Bias")); setDetail(surfaceDetail(name)); }}><span>{name}</span><div className="risk-bar"><i className={color} style={{ width: `${score * 10}%` }} /></div><b className={color}>{score}/10</b><span className="arrow">↗</span></button>)}{open && <div className="risk-detail"><b>Inline finding</b><p>The cached income path may disproportionately impact applicants with non-traditional income sources. The droid found a 2.8% approval-rate delta in the synthetic simulation.</p><strong>Recommendation</strong><p>Run Fair Lending Regression before deployment. The Model Risk Team owns the decision.</p></div>}</div><button className="wf-card wf-explicit" onClick={() => setDetail(surfaceDetail("DECISION SIGNALS"))}><div className="card-label">DECISION SIGNALS <span>click to explain</span></div><div className="signal"><span className="signal-icon green">✓</span><div><b>Code intent understood</b><small>Change summary matches the diff</small></div></div><div className="signal"><span className="signal-icon green">✓</span><div><b>Security posture clear</b><small>No secrets, injection, or PII exposure</small></div></div><div className="signal"><span className="signal-icon amber">!</span><div><b>Fair lending simulation</b><small>Regression required before autonomous deploy</small></div></div></button></div><div className="wf-actions"><Button secondary onClick={() => { setOpen(true); setDetail(surfaceDetail("Bias & fairness")); }}>Inspect flagged risk</Button><Button onClick={next}>Run continuous red team <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function RedTeam({ next }) {
  const [selected, setSelected] = useState(3);
  const [detail, setDetail] = useState(null);
  const explainTest = (name, status, description) => setDetail([name, `A ${status === "PASS" ? "passing" : "warning"} adversarial test in the continuous red-team suite.`, `${status}: ${description}. Inputs, model version, expected outcome, and observed outcome are retained as replayable evidence.`]);
  return <section className="wf-screen"><div className="wf-kicker">05 / Continuous red team</div><div className="wf-title-row"><div><h1>Testing the change against harm.</h1><p>240 adversarial scenarios ran across six categories while the policy graph evaluated the diff. Click passing or warning results to inspect them.</p></div><button className="run-time wf-explicit" onClick={() => setDetail(["Red-team run", "A replayable suite of adversarial tests probing changed behavior for harmful or non-compliant outcomes.", "240 prompts completed in 11.2 seconds. Five categories pass; Fair Lending is a warning attached to the deployment condition."])}><strong>11.2s</strong><span>run complete</span></button></div><div className="red-layout"><div className="wf-card red-list">{RED_TEAM.map(([name, status, description], i) => <button key={name} className={selected === i ? "selected" : ""} onClick={() => { setSelected(i); explainTest(name, status, description); }}><span className={"status-icon " + (status === "PASS" ? "green" : "amber")}>{status === "PASS" ? "✓" : "!"}</span><div><b>{name}</b><small>{description}</small></div><em className={status === "PASS" ? "green" : "amber"}>{status}</em><span>→</span></button>)}</div><button className="wf-card red-detail wf-explicit" onClick={() => explainTest(...RED_TEAM[selected])}><div className="card-label">TEST DETAIL <span>click to investigate</span></div><div className={"big-status " + (RED_TEAM[selected][1] === "PASS" ? "green" : "amber")}>{RED_TEAM[selected][1] === "PASS" ? "✓" : "!"} {RED_TEAM[selected][1]}</div><h2>{RED_TEAM[selected][0]}</h2><p>{RED_TEAM[selected][2]}. Compliance Droid generated a replayable evidence trace with inputs, model version, and expected outcome.</p><div className="mini-chart"><span style={{ height: "38%" }} /><span style={{ height: "52%" }} /><span style={{ height: "45%" }} /><span className="hot" style={{ height: "82%" }} /><span style={{ height: "42%" }} /><span style={{ height: "36%" }} /><span style={{ height: "48%" }} /></div><div className="citation">240 prompts · policy pack v1.4 · replay available</div></button></div><div className="wf-actions"><Button secondary onClick={() => explainTest(...RED_TEAM[3])}>Open test trace</Button><Button onClick={next}>Generate evidence package <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function Evidence({ next }) {
  const [detail, setDetail] = useState(null);
  const explainEvidence = (title, value, status) => setDetail([title, "A section of the durable audit package generated for this change.", `${value}. Status: ${status}. The artifact is timestamped, linked to the accountable reviewer, and available for replay during an exam.`]);
  return <section className="wf-screen"><div className="wf-kicker">06 / Evidence package</div><div className="wf-title-row"><div><h1>The audit trail is already written.</h1><p>Everything an approver or examiner needs, assembled continuously from the change. Click any artifact to inspect its meaning and source.</p></div><Button secondary onClick={() => explainEvidence("Evidence package", "20 artifacts collected from the diff, policy graph, and red team", "Complete")}>Export PDF ↗</Button></div><div className="evidence-grid">{[["Risk summary", "94 / 100 governance score", "Complete"], ["Business justification", "Latency reduction for mortgage decisions", "Complete"], ["Affected systems", "Mortgage Eligibility Engine · production", "Complete"], ["Evidence collected", "Diff · 240 red-team traces · policy citations", "20 artifacts"], ["Required approvals", "Model Risk Team · Fair Lending regression", "1 pending"], ["Linked records", "LIN-8421 · commit f7a91c2 · PR-4821", "Linked"]].map(([title, value, status]) => <button className="wf-card evidence-item wf-explicit" onClick={() => explainEvidence(title, value, status)} key={title}><div><span className="evidence-icon">✓</span><b>{title}</b></div><p>{value}</p><em className={status.includes("pending") ? "amber" : "green"}>{status}</em></button>)}</div><div className="audit-timeline"><span><b>09:41:02</b> Change opened by Factory Droid</span><i /> <span><b>09:41:04</b> Policy graph evaluated</span><i /> <span><b>09:41:13</b> Red team complete</span><i /> <span className="amber"><b>09:41:14</b> Human condition identified</span></div><div className="wf-actions"><Button secondary onClick={() => explainEvidence("Why was this flagged?", "Fair Lending simulation result", "1 pending")}>Ask “Why was this flagged?”</Button><Button onClick={next}>See deployment recommendation <span>→</span></Button></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function Decision({ next }) {
  const [choice, setChoice] = useState(null);
  const [detail, setDetail] = useState(null);
  return <section className="wf-screen narrow decision-screen"><div className="wf-kicker centered">07 / Decision engine</div><button className="decision-orb wf-explicit" onClick={() => setDetail(surfaceDetail("Governance score"))}><strong>94</strong><span>governance score</span></button><h1 className="centered">Approved with conditions</h1><p className="centered muted">The change is safe to prepare for deployment. One targeted fairness regression must pass first.</p><button className="decision-card wf-explicit" onClick={() => setDetail(surfaceDetail("REQUIRED ACTION"))}><div><span className="signal-icon amber">!</span><div><b>Required action</b><strong>Run Fair Lending Regression</strong><small>Deploy automatically after successful completion</small></div></div><div className="decision-meta"><span>Owner <b>Model Risk Team</b></span><span>ETA <b>15 minutes</b></span><span>Confidence <b className="green">96%</b></span></div></button><div className="wf-actions centered-actions">{!choice ? <><Button secondary onClick={() => setChoice("escalated")}>Escalate to Model Risk</Button><Button onClick={() => setChoice("scheduled")}>Schedule regression and deploy <span>→</span></Button></> : <div className="success-note">✓ {choice === "scheduled" ? "Regression scheduled. Deployment will continue automatically." : "Escalated with complete evidence to Model Risk Team."}<Button onClick={next}>Open executive view <span>→</span></Button></div>}</div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

function Executive() {
  const [detail, setDetail] = useState(null);
  const metric = (title, definition, result) => setDetail([title, definition, result]);
  return <section className="wf-screen"><div className="wf-kicker">08 / Executive dashboard</div><div className="wf-title-row"><div><h1>Governance at a glance.</h1><p>Acme National Bank · Today, August 3, 2026 · All environments</p></div><button className="period wf-explicit" onClick={() => metric("Reporting period", "The time window and scope used for executive governance metrics.", "Today covers all governed repositories and deployment environments for Acme National Bank.")}>Today ▾</button></div><div className="wf-kpis executive"><button onClick={() => metric("Today's changes", "The number of human- and droid-authored production changes evaluated today.", "84 changes entered the governance queue. Each receives a policy match, risk score, evidence package, and deployment recommendation.")}><strong>84</strong><span>Today's changes <em>↑ 18%</em></span></button><button onClick={() => metric("Automatically approved", "Changes that cleared all applicable controls without human intervention.", "71 changes were low risk and had complete evidence. Auto-approval is limited to policies that permit autonomous flow-through.")}><strong className="green">71</strong><span>Automatically approved <em>84.5%</em></span></button><button onClick={() => metric("Average review time", "The elapsed time from a change entering governance to a deployment recommendation or escalation.", "2.1 minutes today, down 92% from the manual baseline because routine evidence and control checks happen continuously.")}><strong className="amber">2.1m</strong><span>Average review time <em className="green">↓ 92%</em></span></button><button onClick={() => metric("Audit hours saved", "Estimated reviewer hours avoided by generating exam-ready evidence as changes happen.", "183 hours saved this quarter based on completed evidence packages that would otherwise have been assembled manually before an exam.")}><strong>183</strong><span>Audit hours saved <em className="green">this quarter</em></span></button></div><div className="exec-grid"><button className="wf-card chart-card wf-explicit" onClick={() => metric("Change volume", "The daily volume of governed changes grouped by their deployment decision.", "Most changes are auto-approved because routine controls are evaluated continuously. Escalated and blocked changes remain visible for accountability.")}><div className="card-label">CHANGE VOLUME / DECISION <span>click to explain</span></div><div className="chart-legend"><span><i className="green-bg" /> Auto-approved</span><span><i className="amber-bg" /> Escalated</span><span><i className="red-bg" /> Blocked</span></div><div className="bar-chart">{[62, 78, 54, 88, 72, 94, 84].map((v, i) => <div key={i}><span><i className="green-bg" style={{ height: `${v}%` }} /><i className="amber-bg" style={{ height: `${100 - v}%` }} /></span><small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"][i]}</small></div>)}</div></button><div className="wf-card heat-card"><div className="card-label">RISK BY REPOSITORY <span>click a row</span></div>{[["Mortgage Eligibility", 7, "amber"], ["Loan Decision Service", 4, "green"], ["Fraud Detection API", 3, "green"], ["Customer Identity", 2, "green"]].map(([name, value, color]) => <button className="heat-line" onClick={() => metric(name + " risk", "The highest observed governance risk across changes to this repository.", `${value}/10 risk. The repository is monitored continuously, and material signals are routed to code and compliance owners.`)} key={name}><span>{name}</span><div><i className={color} style={{ width: `${value * 10}%` }} /></div><b className={color}>{value}/10</b></button>)}</div></div><div className="exec-footer"><span>● 9 escalations are within SLA</span><span>● 0 blocked changes reached production</span><span>● 100% of changes have evidence packages</span><a href="/">Return to proposal →</a></div><DetailPanel detail={detail} onClose={() => setDetail(null)} /></section>;
}

export default function Workflow() {
  const [screen, setScreen] = useState(0);
  const [pr, setPr] = useState(PRS[0]);
  const next = () => setScreen((v) => Math.min(8, v + 1));
  const view = useMemo(() => {
    if (screen === 0) return <Queue onSelect={(selected) => { setPr(selected); setScreen(1); }} />;
    if (screen === 1) return <Change pr={pr} next={() => setScreen(2)} />;
    if (screen === 2) return <Analyze next={next} />;
    if (screen === 3) return <Policies next={next} />;
    if (screen === 4) return <Risk next={next} />;
    if (screen === 5) return <RedTeam next={next} />;
    if (screen === 6) return <Evidence next={next} />;
    if (screen === 7) return <Decision next={next} />;
    return <Executive />;
  }, [screen, pr]);
  return <main className="workflow"><Header screen={screen} setScreen={setScreen} />{view}<div className="wf-bottom"><span>COMPLIANCE DROID <b>·</b> FACTORY</span><span>Demo mode · Synthetic banking data</span><span>{String(screen + 1).padStart(2, "0")} / 09</span></div></main>;
}
