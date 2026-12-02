# Phase 7.2B.1 — Project Shortlist

## Recommendation status

This is a shortlist for owner review, not a decision to publish. The rankings weigh DevOps/Cloud relevance, implementation depth, available source/docs/tests, architecture explainability and visible problem-solving. **SmartRail is excluded from the portfolio Projects section:** the owner confirms survey/research-only involvement and explicitly rejected it as a project. Its existing technical audit findings remain in the audit document. LAN_Media is included without a ranking; its four contribution areas are owner-confirmed and its supplied source audit is summarized in the evidence matrix. No project should be added to the production portfolio registry until publication decisions and any required evidence/sharing review are complete.

## Recommended candidates

| Rank | Candidate | DevOps/Cloud relevance | Implementation / evidence | Contribution evidence | Recommendation rationale |
| --- | --- | --- | --- | --- | --- |
| Excluded | **SmartRail DSVN railway telemetry / OCC platform** | High (technical relevance) | Broad multi-service source, Compose wiring, architecture docs, tests across backend/frontend/monitor. Docs distinguish implemented, partial and planned features. | Owner confirms survey/research-only involvement and explicitly rejects this as a portfolio project. | Excluded from the portfolio Projects section. Retained here only as an audited workspace context; no personal implementation or DevOps project claim should be derived from its repository artifacts. |
| 1 | **SmartRail System Monitor** | High | Separate repo with backend/frontend source, unit tests, E2E specs, Docker Compose, Prometheus and Grafana provisioning. | Team/workspace ownership is unverified; relation to the owner's SmartRail role needs confirmation. | Directly relevant to monitoring, operational debugging, local container orchestration and metrics. It may make a focused case study if the owner's work is distinct. If the same contribution is already the SmartRail story, combine it to avoid splitting one system into overlapping portfolio entries. |
| 2 | **xv6-riscv kernel threads / OS-Project** | Moderate | Substantial C/RISC-V implementation, design and ownership docs, guest tests and build workflow. | Project docs assign member responsibilities and document a lifecycle-test role, but mapping those assignments to the owner and verified test outcomes remains open. | Strong evidence of low-level systems reasoning, concurrency, lifecycle and resource ownership. It is coursework/team work, not DevOps experience; present it as systems foundations with the exact owner contribution and actual test logs. |
| 3 | **UEFI bootloader (`MyBootloader`)** | Low to moderate | C source, GNU-EFI Makefile, EFI binary and QEMU boot-path artifact. No test suite/docs or Git history found. | Authorship is not independently established; source contains a personal identifier that needs a public-sharing decision. | A concrete systems/firmware artifact with a readable implementation scope. Lower cloud relevance and weaker validation evidence than the first three. Include only if the owner confirms the feature flow works in QEMU/hardware, adds reproducible test evidence, and clears the embedded identifier. |
| Unranked | **LAN_Media — LAN-based Multimedia Communication Platform** | — | The supplied source audit reports a Node.js/TypeScript/Express backend, React frontend, WebSocket chat/presence/WebRTC signaling, MySQL migrations/repositories, and local file transfer. | Owner confirms personal code implementation in backend development, WebSocket, MySQL, and architecture/frontend-backend integration. Individual file authorship is unverified. | Included as an owner-confirmed, source-audited candidate without assigning a rank or calling it the strongest project. The Windows source was not independently reopened here; tests and runtime results remain unverified. The approved description is recorded in `PHASE_7_2B_1_PROJECT_AUDIT.md`. |

## Criteria review

| Candidate | Architecture and decisions explainable? | Test/documentation evidence | Visible problem-solving | Main gap before selection |
| --- | --- | --- | --- | --- |
| SmartRail (excluded) | Technical audit context only: MQTT → ingestion → Kafka/Redpanda → storage → dashboard, with an independent monitor path. | Extensive checked-in docs/tests, no audit-run result. | Service contracts, identity gating, data validation, query routing and monitoring boundaries appear in code/docs. | Owner confirms survey/research-only involvement and rejects SmartRail as a project; exclude it from the portfolio Projects section. |
| System Monitor | High potential: health collection, event flow, metrics/storage and dashboards. | README, source tests and E2E specs exist; not run here. | Data redaction, fail-open behavior, local vs Compose operation and resource/metrics boundaries. | Owner's distinct contribution and verified operation/results. |
| xv6 kernel threads | High potential: thread groups, shared address space, syscall/lifecycle and locking rules. | Detailed design/test docs, guest tests and workflow; no runtime result reviewed. | Resource ownership, lifecycle race boundaries and regression policies are explicit in code/docs. | Owner-to-role mapping, test output, status, and team/coursework context. |
| UEFI bootloader | Moderate: filesystem scan, entry selection and EFI image launch path. | Build instructions and artifacts only; no tests or history. | Manual entry discovery/add/search and image loading exist in source. | Verified boot behavior, error/edge-case validation, authorship and public-safe source. |

## Candidates not shortlisted yet

- **xv6 networking lab / E1000:** there is a specific local transmit/receive-ring implementation in an uncommitted `kernel/e1000.c` change and a test harness. It is a narrower lab than the xv6 thread project, with no test result and uncertain authorship. Reconsider if the owner confirms the diff and supplies a successful lab test record.
- **Linux Kernel Build:** `.config` and `vmlinux` artifacts plus a compilation tutorial support a local kernel-build exercise. No custom patch, distinctive configuration rationale, Git history, boot result or test record was found. Reconsider if the owner can explain and reproduce a meaningful configuration/build task.
- **QKD vs PQC:** no repository or project artifact was found in the accessible locations; it cannot be ranked without evidence.

## Portfolio framing guardrails

- Describe only the component the owner personally implemented/reviewed; do not attribute a whole team workspace to one person.
- Keep coursework/lab labels explicit where applicable.
- Do not infer deployment, cloud provider, production use, scale, team size, metrics, performance or successful tests from source/docs alone.
- SmartRail is excluded from the portfolio Projects section based on the owner's survey/research-only involvement and explicit rejection of it as a project.
- Link only to owner-approved public repositories with secrets, identifiers, and private/operator data removed.
