---
title: "Autonomous Mission Engineering: Turning Intent and Feedback Into Capability"
description: "A proposed architecture for continuously translating mission intent and operational feedback into evidence-supported software capability within established authority."
date: 2026-12-17T09:00:00-05:00
status: published
pdfPath: /papers/autonomous-mission-engineering.pdf
narrationPath: /audio/writing/autonomous-mission-engineering-narration.m4a
narrationDurationSeconds: 2376.48
narrationCuesPath: /narration/writing/autonomous-mission-engineering.json
tags:
  - autonomous-mission-engineering
  - mission-software
  - super-intelligence
  - software-modernization
  - continuous-assurance
  - agent-control-plane
  - evidence
  - dowi-8430-01
---

## Executive Argument

The defense software enterprise has spent years improving its ability to deliver code. The harder problem is now becoming visible: **how does the enterprise continuously turn mission intent and operational feedback into improved capability at the tempo the mission demands?**

At the Summit, I heard Allan Dianic identify the need for industry to **“enable patterns of rapid deployment.”** That is my recollection, not a transcript or an institutional commitment. The observation points to a larger engineering requirement. Rapid deployment is valuable only when the enterprise can determine what should change, produce the right change, establish that the change remains supported, place it into operation under legitimate authority, and learn from the result.

Super Intelligence can materially expand that capacity. It can interpret objectives, maintain engineering context, analyze observations, develop alternatives, implement candidate changes, generate evidence, and retain learning across iterations. But faster production alone does not create mission capability. Autonomous engineering, governed execution, independent assurance, institutional acceptance, and operational feedback have to function as one system.

I call that proposed system **Autonomous Mission Engineering**.

Autonomous Mission Engineering is the technical pillar that **turns intent and operational feedback into capability, autonomously**. It begins with an assigned mission outcome and an established authority to iterate. It maintains traceability through the engineering baseline, interprets operational observations, develops and compares candidate responses, assigns work to people and agents, produces release evidence, supports deployment and acceptance decisions, observes results, and adapts again.

That proposal now has a direct policy context. On November 7, 2025, the Deputy Secretary of War directed the disestablishment of JCIDS, reoriented the JROC around ranked Joint Force Key Operational Problems, and directed creation of a Requirements and Resourcing Alignment Board, a Mission Engineering and Integration Activity, and a Joint Acceleration Reserve. The MEIA is specifically charged to engage industry early, conduct mission engineering, integrate capabilities, and run structured and iterative experimentation campaigns. The memorandum does not establish Autonomous Mission Engineering or endorse this architecture. It creates an institutional path that this proposed technical operating model is designed to support. [Department of War, *Reforming the Joint Requirements Process to Accelerate Fielding of Warfighting Capabilities*](https://media.defense.gov/2025/nov/10/2003819442/-1/-1/1/reforming-the-joint-requirements-process-to-accelerate-fielding-of-warfighting-capabilities.pdf).

The central claim is straightforward:

> An SI-native defense enterprise should be able to improve mission software repeatedly inside a defined change envelope without reconstructing the engineering, authority, and assurance system for every release.

That requires more than an SI coding agent. It requires a governed engineering loop.

![Autonomous Mission Engineering proposed architecture](/papers/autonomous-mission-engineering/diagrams/autonomous_mission_engineering_architecture.svg)

## Keep the Functions Distinct

The existing body of work already defines several institutional and technical functions. Autonomous Mission Engineering connects them without collapsing their responsibilities.

| Element | Responsibility |
|---|---|
| **Autonomous Mission Engineering** | Produces and improves capability in response to assigned intent and operational feedback. |
| **[Agent Control Plane](https://www.adamboas.com/writing/acp-ra/)** | Governs the actors, identities, permissions, tools, data access, and actions used to perform the work. |
| **[Continuous Assurance Fabric](https://www.adamboas.com/writing/caf-ra/)** | Establishes whether evidence supports a decision, release, remediation, and continued operation. |
| **[Agentic Information Enterprise](https://www.adamboas.com/writing/agentic-information-enterprise/)** | Supplies institutional ownership, Work Unit assignment, human acceptance, workforce controls, and capacity measurement. |
| **Authority to Iterate** | Defines the conditions under which repeated change may proceed, including scope, required evidence, reserved decisions, escalation, suspension, and expiration. |

These are not five competing platforms. They are five functions in one operating system.

Autonomous Mission Engineering is responsible for the engineering work. ACP constrains how the work may be performed. CAF evaluates and preserves the evidence used to make consequential decisions. The agentic information enterprise determines who owns the work, who accepts it, and whether the added machinery creates net capacity. Authority to Iterate establishes which changes may proceed repeatedly and which changes require a new accountable decision.

This separation is essential. A producing agent should not be able to expand its own permissions, redefine the objective, lower the acceptance standard, declare its evidence sufficient, approve its own release, or silently enlarge the change envelope. Autonomy belongs inside the engineering cycle. Authority remains externally established and revocable.

## Use Requirements Reform as the Institutional Entry Point

The November 2025 requirements-reform memorandum changes the institutional terrain around this proposal. It directs the Department away from JCIDS document validation as the default joint mechanism and toward ranked operational problems, mission engineering, industry engagement, iterative experimentation, integration, and explicit resource decisions. The center of gravity moves from approving a requirement document to maintaining a defensible thread from an operational problem through candidate solutions, experiments, integration decisions, funding, and fielded capability.

| Reform element | Operating implication |
|---|---|
| **JROC and Key Operational Problems** | Identify and rank the Joint Force problems that should drive analysis and investment, rather than centrally validating most Component requirement documents. |
| **Mission Engineering and Integration Activity** | Refine problem understanding and solution suitability, engage industry continuously, integrate Service and industry capabilities, and organize structured, iterative experimentation campaigns. |
| **Requirements and Resourcing Alignment Board** | Convert analysis into decisions on program starts, realignments, terminations, other program changes, and proposed allocations that move directly into the budget build unless otherwise directed. |
| **Joint Acceleration Reserve** | Beginning with the Fiscal Year 2027 budget cycle, provide a funding mechanism for prioritized Key Operational Problems and validated MEIA outputs selected through the RRAB. |
| **Military Department processes** | Retain responsibility for Service requirements while increasing force-design alignment, earlier industry engagement, experimentation-led approaches, performance trades, and engineering-led interoperability. |

This reform supplies an institutional demand signal, campaign structure, and resourcing path. The detailed technical operating model is outside the memorandum's scope. It does not specify how candidate solutions maintain mission-to-release traceability, how people and agents receive bounded authority, how evidence is assembled and invalidated, how evaluation remains independent from production, or how operational feedback becomes the next engineering decision. Those are the gaps this paper addresses.

In a MEIA campaign, a ranked Key Operational Problem can become the assigned mission outcome. The campaign charter can establish the Authority to Iterate. Service and industry contributions can enter as bounded candidate solutions. Autonomous Mission Engineering can maintain the technical thread and execute the iteration cycle; ACP can constrain actors and actions; CAF can preserve and evaluate the evidence; and accountable officials can decide what is accepted, fielded, proposed for RRAB action, or recommended for JAR funding. Every element after the first sentence remains a proposed implementation pattern, not a claim about how the Department has implemented the reform.

## Autonomy Is the Engineering Cycle

Autonomous engineering is sometimes reduced to code generation. That is the least interesting version of the idea.

The meaningful unit of autonomy is the **engineering cycle**:

1. understand an assigned objective and its constraints;
2. maintain the traceable technical baseline;
3. observe the operating system and classify what changed;
4. identify affected assumptions, requirements, interfaces, components, data, and tests;
5. develop and compare candidate responses;
6. implement the selected candidate through governed execution;
7. generate the evidence required for evaluation and acceptance;
8. deploy within established authority;
9. observe the result; and
10. incorporate what was learned into the next decision.

Each step can use people, SI agents, or both. The architecture does not assume that one agent performs the entire cycle. It assumes that the system can assign bounded engineering work to identified actors, preserve lineage across their contributions, and stop when evidence or authority is insufficient.

The engineering system therefore needs an explicit technical thread:

**mission outcome → operating constraints → requirements → architecture → interfaces → software, models, and data → tests → release → deployment → operational observations**

The thread does not have to be perfect before work begins. Real mission models are incomplete. Requirements change. Interfaces are poorly documented. Tests may cover the software more completely than they cover the mission. The requirement is not omniscience. The requirement is to make the current claim, its evidence, its assumptions, and its uncertainty inspectable enough to support the next decision.

When an observation arrives, the system should be able to ask:

- Which mission outcome or constraint does this observation affect?
- Which assumption may no longer hold?
- Which requirement, interface, component, model, data source, or test is implicated?
- Is the issue already covered by an approved operational response?
- Is more investigation required before a change is justified?
- Does the observation support a capability change inside the current authority to iterate?

That is the difference between an autonomous engineering system and a collection of disconnected agents.

## Route the Stimulus Before Changing the Capability

Not every operational stimulus should produce a software change.

An SI-native system needs a deliberate routing decision among three paths:

### 1. Execute an Approved Operational Response

Some conditions are already anticipated. The system may fail over to an approved service, reduce a workload, apply a known configuration, isolate a component, or invoke another bounded response. This is operational execution. It uses already approved behavior inside the existing operating envelope.

Immediate response should not be confused with engineering. The objective is to control the present condition, preserve evidence, and keep the system inside established bounds.

### 2. Investigate

Some observations are ambiguous. The system may need to reproduce the condition, compare telemetry, inspect data quality, evaluate whether a dependency changed, or determine whether the apparent issue reflects the software, the mission model, the environment, or operator behavior.

Investigation may produce no capability change. That is a valid result. Autonomous engineering should not reward motion for its own sake.

### 3. Develop a Capability Change

When the evidence supports a technical change, the system opens or updates a Work Unit, traces the affected baseline, develops candidates, compares consequences, and proceeds through implementation and evaluation. That is the engineering loop.

The router matters because autonomy can otherwise turn every anomaly into code churn. The fastest response is not always a new release. The right response is the one supported by the mission objective, current evidence, and established authority.

The routing decision is itself a governed decision. It should preserve the observation, applicable operating state, evidence freshness, candidate dispositions, confidence, and the identity of the actor or rule that selected the path. When classification is uncertain, evidence is stale, or two paths conflict, the default disposition should be **investigate, hold, or escalate**. Uncertainty is not authority to change the capability.

## Establish an Authority to Iterate

Traditional approval systems often treat every release as a separate event. Fully unconstrained autonomy takes the opposite error and treats repeated change as self-authorizing. Autonomous Mission Engineering needs a middle path: an explicit **Authority to Iterate**.

Authority to Iterate is a bounded grant to repeat a class of engineering changes under specified conditions. At a minimum, it should define:

- the mission objective and technical scope;
- the release targets and environments;
- the permitted classes of change;
- the identities, tools, models, repositories, and data sources that may be used;
- the required evidence and acceptance criteria;
- consequence thresholds and prohibited effects;
- reserved human decisions;
- escalation and exception paths;
- suspension, revocation, and expiration conditions; and
- the observations that require reassessment of the envelope itself.

The authority can support meaningful autonomy. An agent team may investigate a defect, develop alternatives, modify an approved component, run required tests, assemble a release candidate, and request deployment without seeking a new decision at every internal step.

Automatic release should be limited to explicitly preauthorized change classes with bounded consequences, valid evidence, a known target environment, tested rollback behavior, and no unresolved exception requiring a reserved decision. A higher-consequence release, an irreversible effect, a material expansion of access, or a change whose evidence no longer applies should return to an accountable human decision. The existence of an Authority to Iterate does not make every iteration eligible for automatic deployment.

But some changes are not iterations inside the envelope. A change to the mission objective, permissions, acceptance criteria, consequence threshold, target environment, or Authority to Iterate is a change to the governing decision. It must return to the accountable owner or other proper authority.

The envelope should also fail closed when evidence is missing, invalid, stale, or no longer applicable. If the operating environment changes enough to invalidate a test claim, the system has not merely discovered a documentation gap. It has lost the basis for action.

## Maintain a Mission-to-Release Digital Thread

Autonomous engineering depends on traceability, but traceability should serve decisions rather than become a ceremonial matrix.

The technical thread should answer five questions:

1. **Why does this capability exist?** The assigned mission outcome, operating problem, and relevant constraints.
2. **What technical claim is being made?** The requirement, architecture, interface, behavior, model, data dependency, or performance expectation.
3. **What changed?** The exact baseline delta, affected assumptions, and candidate rationale.
4. **What evidence supports the claim?** Tests, analyses, provenance, observations, and limitations linked to the evaluated artifact and environment.
5. **What happened after deployment?** The observed operational result, exceptions, operator intervention, unintended consequences, and retained learning.

This thread lets the system perform impact analysis in both directions. A changed mission constraint can identify affected requirements and components. A failed test or operational observation can identify the mission claims that may no longer be supported.

The thread should include software, models, data, prompts, tool definitions, policy bundles, infrastructure, and test assets when they influence behavior. An SI-produced change can be technically correct in isolation and still fail because a data distribution shifted, an interface contract changed, a model version behaved differently, a physical dependency was unavailable, or an operator could not absorb the new workflow.

Autonomous Mission Engineering must therefore reason about the capability system, not only the repository.

## Develop and Compare Candidate Responses

The system should rarely treat the first plausible change as the answer.

Candidate responses should be compared against at least four dimensions:

- **Mission value:** which mission outcome improves, by how much, and under what assumptions?
- **Time:** how quickly can the candidate be evaluated, fielded, and observed?
- **Cost and capacity:** what engineering, assurance, integration, operational, and sustainment burden does it create?
- **Consequences:** what new failure modes, dependencies, permissions, safety implications, or reversibility concerns does it introduce?

The comparison should preserve rejected alternatives and the reasons they were rejected. That retained reasoning matters when conditions change. A candidate rejected because an interface was unavailable may become viable when the interface is exposed. A candidate selected for speed may need replacement when the operational tempo changes.

SI agents can materially improve this work. They can develop architecture options, identify affected requirements, generate prototypes, model consequences, prepare experiments, and expose inconsistencies. They can also be confidently wrong. Candidate generation and candidate selection should therefore remain distinct functions, with consequence-appropriate independence between the producing work and the evaluation used to accept it.

## Execute Engineering Work Through ACP

Once a candidate is selected, ACP governs the actors and actions used to produce it.

Engineering work is assigned as bounded Work Units to people and non-person agents. Each actor has a durable identity, scoped permissions, approved tools, access to the necessary data, and an accountable owner. The prompt can describe the task. It cannot grant authority.

ACP should mediate consequential actions at the doing boundary, including repository changes, build execution, artifact publication, environment modification, deployment, rollback, and access to controlled data. The resulting action envelopes should preserve who or what acted, under which delegation, through which tool and model versions, against which baseline, and with what result.

This matters for engineering quality as much as security. When a release behaves unexpectedly, the team needs to know which artifact was produced, which source and dependencies it used, which agent or human changed it, which tools participated, and whether the execution remained inside the authorized scope.

The producing agent's explanation can help a reviewer understand the work. It is not independent evidence that the work is correct.

### Define Independence Operationally

Independent evaluation is not achieved by assigning a second prompt to the same actor inside the same policy domain. Independence should be proportionate to consequence and expressed through controls that the producer cannot rewrite or bypass.

For consequential changes, the producing, evaluating, deploying, and accepting functions should use separate identities and explicit role assignments. Evaluation should run through separately controlled pipelines or policy domains, use protected test definitions and evidence stores, and preserve who selected the method, environment, and acceptance threshold. Deployment authority should remain distinct from artifact production. Acceptance should remain with the role authorized to decide whether the evidence is sufficient for the intended use.

Lower-consequence changes may share infrastructure when compensating controls preserve separation. Higher-consequence changes may require organizationally independent evaluation, government-controlled evidence, or a new accountable decision. The required degree of independence belongs in the Authority to Iterate and the release profile, not in an informal assumption.

## Make Release Evidence Concrete

CAF already describes evidence-first releases. ACP provides substantial identity, lineage, supply-chain, and execution controls. Autonomous Mission Engineering needs an implementation component that assembles the release decision around the exact candidate capability.

I propose a **Software Release Evidence Profile**.

The profile is not a new government standard. It is a proposed, portable release record with a common core and mission-specific extensions. Its purpose is to make the evidence for a release inspectable, reusable where conditions remain valid, and explicit about what has not been established.

### Common Core

| Evidence area | Minimum content |
|---|---|
| **Release identity** | Exact release identifier; source and artifact hashes; baseline changes; target environment; applicable Authority to Iterate; deployment unit. |
| **Composition and provenance** | Software bill of materials; build environment and attestations; dependency provenance; relevant SI agent, model, prompt or instruction set, toolchain, and policy-bundle traceability. |
| **Requirement-linked evidence** | Functional, integration, security, performance, resilience, and applicable safety evidence linked to the claim, evaluated artifact, test method, and environment. |
| **Decision conditions** | Acceptance criteria; evidence validity period; required independent checks; consequence tier; deployment and observation conditions. |
| **Limitations and risk** | Known limitations; untested conditions; residual risks; exceptions; waivers or deviations; accountable decisions and owners. |
| **Deployment readiness** | Target configuration; pre-deployment verification; canary or phased-release plan; rollback readiness; recovery dependencies; stop conditions. |
| **Reuse conditions** | Which evidence may be reused; the environments, configurations, and assumptions under which the claim remains valid; events that require reassessment. |

### Mission-Specific Extensions

The common core is necessary but insufficient. Mission extensions should add the evidence required for the intended use, such as:

- mission-thread and operational-suitability results;
- data freshness, completeness, classification, and distribution limits;
- human workload and decision-quality effects;
- contested, disconnected, intermittent, or low-bandwidth behavior;
- degraded-mode performance;
- safety, weapons, intelligence, medical, or other domain-specific controls;
- physical-system dependencies and environmental constraints;
- interoperability with the receiving system and organization; and
- operational measures that determine whether the release actually helped.

The profile should be generated as part of engineering, not assembled manually after the release is complete. Evidence must resolve to the exact artifact, configuration, data, model, test, and environment it supports. If those conditions change, the profile should identify which claims remain reusable and which require new evidence.

### Illustrative Machine-Readable Profile

The following abbreviated example shows the level of specificity required. It is illustrative, not a proposed final schema.

```json
{
  "profile_version": "0.1-proposed",
  "release": {
    "id": "maintenance-routing/2.3.1+build.184",
    "source_sha256": "5d9f...b821",
    "artifact_sha256": "a118...7c0e",
    "baseline_delta": "queue reconciliation and staleness labeling",
    "target": "site-alpha/canary",
    "authority_to_iterate": "ati-maint-routing-v4"
  },
  "production": {
    "producer_identity": "npe:engineering-agent-team-7",
    "model": "approved-model/version-identifier",
    "toolchain": "factory-baseline-2026.12",
    "sbom": "evidence://sbom/2.3.1",
    "build_attestation": "evidence://build/184"
  },
  "claims": [
    {
      "requirement": "REQ-DIL-014",
      "claim": "holds recommendations when inventory age exceeds the approved threshold",
      "evidence": ["evidence://test/replay-882", "evidence://test/integration-410"],
      "valid_when": ["interface=v3", "staleness_threshold=15m", "site=alpha"],
      "invalidated_by": ["interface change", "threshold change", "target-environment change"]
    }
  ],
  "exceptions": [
    {
      "id": "EX-019",
      "limitation": "manual reconciliation workload not established beyond four-hour outages",
      "owner": "role:product-owner",
      "decision": "permit one-site canary",
      "accepting_authority": "role:logistics-release-authority",
      "expires": "2027-01-31"
    }
  ],
  "deployment": {
    "state": "approved-canary",
    "rollback": "release:2.2.6",
    "stop_conditions": ["duplicate recommendation", "rollback unavailable", "evidence invalidated"]
  },
  "reuse": {
    "permitted_for": ["site-alpha/canary"],
    "requires_reassessment_for": ["other site", "new interface", "new model", "new authority envelope"]
  }
}
```

The identifiers in a production profile should resolve to protected records. The profile should be signed or otherwise integrity-protected, and its claims should be invalidated automatically when a referenced artifact, environment, interface, model, policy bundle, or assumption changes.

## Connect the Profile to DoWI 8430.01

[DoWI 8430.01, _Accelerated Mission Software_](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/843001p.pdf), provides an important policy foundation for this approach.

The instruction treats software as an enduring capability and requires measurable, testable requirements traceable to mission-critical functions, including cyber survivability, resilience, and zero trust. It directs software activities to optimize the complete value stream through operational use and to use recurring user feedback and automated delivery data to refine requirements and capability. [DoWI 8430.01, Sections 1.2, 3.2, and 3.3](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/843001p.pdf).

It also directs platforms and factories to produce and share machine-readable evidence, with authorizing officials accepting standard evidence for reciprocity when appropriate. Covered software is to be supported by machine-readable evidence of composition, build integrity, and application security. The instruction calls for trusted sources, provenance and attestations, integrated developmental and operational testing, continuous assessment of mission capability and resilience, and periodic independent government cyber testing. [DoWI 8430.01, Sections 3.4 and 3.5](https://www.esd.whs.mil/Portals/54/Documents/DD/issuances/dodi/843001p.pdf).

Those requirements support the profile's common core. They do not establish this proposed profile, prescribe its schema, or make evidence automatically sufficient for release. Shared evidence can reduce redundant reconstruction. It does not displace mission-specific judgment, operational testing, or an accountable decision.

Section 3.6 identifies requirements concerning human responsibility and accountability, protection of government data, security validation of SI-generated code, approved SI applications and environments, reliable SI, component transparency, training, and design and implementation with SI. Its historical subsection titles use the earlier terms, including **“Security Validation of AI-Generated Code”** and **“AI Component Transparency.”** Those source titles are preserved here. [Executive Order 14434](https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/) directs the executive branch to use **Super Intelligence** and **SI** in current non-statutory documents while preserving historical documents.

There is a source limitation. The PDF text extraction available during this review exposed the Section 3.6 titles but not the complete operative subsection text. I therefore use those titles to identify the relevant policy areas and do not claim specific Section 3.6 obligations beyond text I could verify. Any implementation mapping should be checked against the authoritative complete instruction and subsequent implementation guidance.

## Illustrative Scenario: Distributed Maintenance Support

The following scenario is illustrative. It describes proposed behavior, not a demonstrated result.

### Assigned Objective

A distributed maintenance organization assigns a software service the objective of reducing the time from a supply disruption to an approved parts-reallocation recommendation. The service may recommend changes to priority and routing. A designated logistics officer retains authority to approve the reallocation.

The Work Unit defines the mission outcome, data sources, permitted recommendation actions, response-time objective, inventory protections, acceptance criteria, and the evidence required for each release. The Authority to Iterate covers changes to the recommendation service and its approved interfaces. It does not authorize the service to change the mission objective, approve a transfer, access a new data source, or lower the acceptance threshold.

### First Evaluated Capability

The autonomous engineering system traces the objective to the recommendation logic, inventory interfaces, data-freshness assumptions, latency requirements, test suite, and operator workflow. It develops several candidate approaches and selects one that improves recommendation speed while preserving human approval.

ACP assigns implementation, test generation, documentation, and evidence-assembly Work Units to approved people and agents. Independently controlled test services evaluate functional behavior, integration, security, performance, and the required mission-support scenarios. CAF links the results to the exact release candidate. The Software Release Evidence Profile identifies limitations, including the assumption that inventory updates arrive within a defined interval.

The accepting authority approves a bounded deployment to two sites. Deployment is not proof of success. It is the beginning of operational observation.

### Changed Conditions

During an exercise, communications become intermittent. Inventory updates arrive late and out of order. The service produces recommendations quickly, but some are based on stale inventory and would create duplicate allocations if approved.

The stimulus router makes three separate decisions.

First, it invokes the approved degraded mode. Recommendations with stale data are held for human review. That is an immediate operational response inside the existing envelope.

Second, it opens an investigation. The system preserves telemetry, affected recommendations, data timestamps, interface behavior, and operator corrections. The producing service does not declare the cause or approve its own change.

Third, the investigation establishes that the original data-freshness assumption no longer holds under the observed condition. That evidence justifies a capability-change Work Unit.

### Develop and Evaluate an Improvement

The engineering system identifies the affected requirements, interface assumptions, reconciliation logic, tests, and operating procedures. It develops three candidates:

1. reject all recommendations when connectivity degrades;
2. use a local queue with explicit staleness labels and require manual reconciliation; or
3. add distributed conflict detection and automatic reconciliation.

The first candidate is fast and safe but provides little mission value. The third may provide greater value but requires new permissions, more integration work, and a larger change to the approved operating model. The second candidate fits the current Authority to Iterate and can be evaluated quickly.

ACP governs the implementation work and prevents the agents from adding the new permissions required by the third candidate. Separately controlled tests replay the observed outage, introduce out-of-order updates, exercise conflict cases, and verify that the system holds recommendations when its confidence conditions are not met. The release profile records the exact delta, evidence, known limitations, rollback path, and the conditions under which the tests remain valid.

The accepting authority approves a canary deployment at one site. Operational feedback shows that duplicate recommendations fall, response time remains acceptable, and operators can understand why a recommendation was held. It also shows that manual reconciliation creates a new workload during longer outages.

That result becomes input to the next engineering decision. It does not prove that the third candidate should be fielded. It establishes where the second candidate helped, where it imposed burden, and which additional evidence would be needed to justify a larger architectural change.

The cycle continues.

## What This Architecture Does Not Solve Automatically

Autonomous Mission Engineering does not remove the hard parts of mission engineering. It makes them harder to hide.

### Threats to the Learning Loop

The same feedback and automation that make repeated improvement possible create attack and failure paths that must be designed explicitly.

| Threat | Required response |
|---|---|
| **Poisoned feedback or compromised telemetry** | Preserve source identity and provenance; compare independent observations; quarantine suspicious inputs; prevent a single untrusted signal from authorizing a change. |
| **Malicious or compromised dependencies** | Require trusted sources, composition evidence, provenance, attestations, isolation, and policy-enforced promotion. |
| **Evaluator capture** | Separate producer and evaluator identities, protected tests, evidence ownership, and acceptance authority; prevent the producer from changing the threshold it must satisfy. |
| **Permission drift** | Continuously compare effective permissions to the approved envelope; suspend work when identity, delegation, tool, data, or environment scope changes. |
| **Unsafe rollback** | Test rollback as an operational capability; record state and data compatibility; stop automated release when the recovery path is unavailable or unproven. |
| **Evidence tampering or replay** | Bind evidence to the exact artifact, environment, time, policy, and actor; integrity-protect records; reject stale or context-mismatched evidence. |

### Incomplete Mission Models

If the enterprise cannot state the outcome, operating assumptions, or relevant constraints, the system may optimize a proxy. Autonomy can accelerate the wrong objective with impressive consistency.

### Inadequate Tests

A passing test establishes only what the test actually evaluated. Weak tests can create strong-looking evidence for weak claims. Mission-relevant evaluation and independently controlled checks remain necessary.

### Integration Dependencies

The best software change may still depend on another program, unavailable interface, data-rights condition, network path, credential, hardware modification, or receiving organization. Engineering autonomy does not make those dependencies disappear.

### Physical Constraints

Software can improve sensing, decisions, coordination, and control. It cannot violate physics, create missing bandwidth, replace unavailable spares, or eliminate the time required for a physical action.

### Institutional Capacity

Faster candidate production can overload testers, authorizing officials, mission owners, operators, and sustainers. The measure is accepted operational improvement after the full engineering and assurance burden, not releases per day. This is the capacity problem developed in [_The Next Software Bottleneck Is the Capacity to Absorb Change_](https://www.adamboas.com/writing/capacity-to-absorb-change/).

### Feedback Quality

Operational telemetry can be incomplete, delayed, manipulated, or detached from the actual mission outcome. The system must preserve uncertainty and distinguish observation from interpretation. More feedback is not automatically better feedback.

### Authority Drift

Repeated success can create pressure to expand the envelope informally. The architecture should make that expansion visible as a new governing decision. A system that changes its own objective, permissions, or acceptance standard has crossed from autonomous engineering into unauthorized governance.

## Status of This Proposal

This paper makes three kinds of claims, and they should not be confused.

| Claim type | Status in this paper |
|---|---|
| **Architectural requirements** | Autonomous Mission Engineering, Authority to Iterate, and the Software Release Evidence Profile are proposed design requirements. They describe what the system should do. |
| **Illustrative implementation patterns** | The stimulus router, profile fields, separation controls, state transitions, and event flows are candidate patterns. Implementations may differ if they preserve the required behavior and evidence. |
| **Illustrative behavior** | The distributed maintenance-support scenario shows how the proposed functions could interact. It is not an operational report. |
| **Demonstrated results** | None are claimed. This paper does not report a demonstrated government implementation, an adopted government standard, or an endorsement by the people and organizations whose implementation concerns motivate the work. |

ACP-RA and CAF-RA are also proposed reference architectures. The Agentic Information Enterprise is a proposed operating concept. The November 2025 requirements-reform memorandum is authoritative for its directed changes to JCIDS, the JROC, RRAB, MEIA, JAR, and Military Department requirements reviews. It does not establish Autonomous Mission Engineering, ACP, CAF, Authority to Iterate, or the Software Release Evidence Profile. DoWI 8430.01 and Executive Order 14434 are also governing sources within their scope. Where this paper interprets how those sources could be implemented, that interpretation is mine.

## From Architecture to an Implementation Profile

This paper is sufficient to commission a bounded demonstration. It is not a complete build specification. An engineering team should convert the architecture into an **Autonomous Mission Engineering Implementation Profile** for its environment.

At minimum, that profile should define:

- logical components, accountable owners, trust boundaries, and target environments;
- event and API contracts among the stimulus router, engineering loop, ACP, CAF, deployment services, and institutional acceptance;
- Work Unit, Authority to Iterate, candidate, decision, and release-evidence schemas;
- change classes, consequence tiers, reserved decisions, and eligibility rules for automatic release;
- runtime states for investigation, hold, degraded operation, evaluation, deployment, rollback, revocation, and retirement;
- evidence-validity and invalidation rules, including environment and assumption changes;
- producer, evaluator, deployer, and accepting-authority separation controls;
- classification, cross-domain, data-rights, safety, and physical-system boundaries;
- minimum evidence gates and conformance tests; and
- demonstration staffing, baseline measures, environments, schedule, and ownership.

Implementation should progress in stages. Start with assisted impact analysis and evidence assembly while people retain selection and release decisions. Advance to bounded autonomous engineering inside approved Work Units. Permit bounded autonomous release only after the organization has demonstrated reliable routing, independently controlled evaluation, enforceable authority, valid rollback, and sustained operational observation. Maturity is demonstrated by accepted mission improvement with controlled burden, not by the number of tasks delegated to agents.

## A Concrete Demonstration Requirement

The first demonstration should not ask whether an SI agent can write software. That question is already too small.

Choose a bounded mission-support capability with a measurable operational outcome, an existing delivery environment, a defined accepting authority, and enough operating feedback to support more than one iteration. Establish the baseline before introducing the autonomous loop. Measure engineering time, evidence quality, review burden, deployment lead time, operational effect, exceptions, rollback readiness, and sustainment cost.

Where the requirements reform is being implemented, align the demonstration to a ranked Key Operational Problem and structure it as a MEIA-style experimentation campaign. End with an RRAB- and JAR-ready decision package: the operational problem, alternatives considered, integration dependencies, experiment design, measured results, evidence limits, transition owner, funding requirement, and the specific solution elements recommended for continuation, modification, or termination.

Require the demonstration to complete at least two evidence-supported iterations. Exercise an adverse condition. Force the system to distinguish an approved operational response from an investigation and a capability change. Attempt a change outside the Authority to Iterate and verify that ACP prevents it. Require CAF to invalidate evidence when its artifact, environment, or assumptions no longer match. Keep release evaluation and acceptance independent from the producing agent.

Then give the release pattern and evidence profile to another authorized team. That team should determine which evidence it can reuse, which claims remain environment-specific, and what must be re-established before deployment.

The success condition is not autonomous code generation, a polished demonstration, or a large number of releases.

**Show repeated, evidence-supported improvement in operational capability within established authority, and show that another team can reuse the deployment pattern.**
