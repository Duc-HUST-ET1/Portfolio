# Phase 7.2B.1 — Project Shortlist

## Recommendation status

This is a shortlist for owner review, not a decision to publish. The rankings weigh DevOps/Cloud relevance, implementation depth, available source/docs/tests, architecture explainability and visible problem-solving. **Personal contribution is unresolved for every candidate.** No project should be added to the portfolio until the owner confirms authorship, scope, status, evidence and public-sharing permission.

## Recommended candidates

| Rank | Candidate | DevOps/Cloud relevance | Implementation / evidence | Contribution evidence | Recommendation rationale |
| --- | --- | --- | --- | --- | --- |
| 1 | **SmartRail DSVN railway telemetry / OCC platform** | High | Broad multi-service source, Compose wiring, architecture docs, tests across backend/frontend/monitor. Docs distinguish implemented, partial and planned features. | Team project; exact owner contribution is not established. | Strongest potential case for event-driven architecture, multi-service integration, test strategy, local infrastructure and reliability/observability tradeoffs. Must bound claims carefully: no verified cloud or production deployment, and project docs list significant incomplete/security limitations. Consider presenting one clearly owned component rather than claiming the whole platform. |
| 2 | **SmartRail System Monitor** | High | Separate repo with backend/frontend source, unit tests, E2E specs, Docker Compose, Prometheus and Grafana provisioning. | Team/workspace ownership is unverified; relation to the owner's SmartRail role needs confirmation. | Directly relevant to monitoring, operational debugging, local container orchestration and metrics. It may make a focused case study if the owner's work is distinct. If the same contribution is already the SmartRail story, combine it to avoid splitting one system into overlapping portfolio entries. |
| 3 | **xv6-riscv kernel threads / OS-Project** | Moderate | Substantial C/RISC-V implementation, design and ownership docs, guest tests and build workflow. | Project docs assign member responsibilities and document a lifecycle-test role, but mapping those assignments to the owner and verified test outcomes remains open. | Strong evidence of low-level systems reasoning, concurrency, lifecycle and resource ownership. It is coursework/team work, not DevOps experience; present it as systems foundations with the exact owner contribution and actual test logs. |
| 4 | **UEFI bootloader (`MyBootloader`)** | Low to moderate | C source, GNU-EFI Makefile, EFI binary and QEMU boot-path artifact. No test suite/docs or Git history found. | Authorship is not independently established; source contains a personal identifier that needs a public-sharing decision. | A concrete systems/firmware artifact with a readable implementation scope. Lower cloud relevance and weaker validation evidence than the first three. Include only if the owner confirms the feature flow works in QEMU/hardware, adds reproducible test evidence, and clears the embedded identifier. |

## Criteria review

| Candidate | Architecture and decisions explainable? | Test/documentation evidence | Visible problem-solving | Main gap before selection |
| --- | --- | --- | --- | --- |
| SmartRail | High potential: MQTT → ingestion → Kafka/Redpanda → storage → dashboard, with an independent monitor path. | Extensive checked-in docs/tests, no audit-run result. | Service contracts, identity gating, data validation, query routing and monitoring boundaries appear in code/docs. | Exact owner component(s), team role, execution/deployment evidence, and sharing permission. |
| System Monitor | High potential: health collection, event flow, metrics/storage and dashboards. | README, source tests and E2E specs exist; not run here. | Data redaction, fail-open behavior, local vs Compose operation and resource/metrics boundaries. | Owner's distinct contribution and verified operation/results. |
| xv6 kernel threads | High potential: thread groups, shared address space, syscall/lifecycle and locking rules. | Detailed design/test docs, guest tests and workflow; no runtime result reviewed. | Resource ownership, lifecycle race boundaries and regression policies are explicit in code/docs. | Owner-to-role mapping, test output, status, and team/coursework context. |
| UEFI bootloader | Moderate: filesystem scan, entry selection and EFI image launch path. | Build instructions and artifacts only; no tests or history. | Manual entry discovery/add/search and image loading exist in source. | Verified boot behavior, error/edge-case validation, authorship and public-safe source. |

## Candidates not shortlisted yet

- **xv6 networking lab / E1000:** there is a specific local transmit/receive-ring implementation in an uncommitted `kernel/e1000.c` change and a test harness. It is a narrower lab than the xv6 thread project, with no test result and uncertain authorship. Reconsider if the owner confirms the diff and supplies a successful lab test record.
- **Linux Kernel Build:** `.config` and `vmlinux` artifacts plus a compilation tutorial support a local kernel-build exercise. No custom patch, distinctive configuration rationale, Git history, boot result or test record was found. Reconsider if the owner can explain and reproduce a meaningful configuration/build task.
- **LAN_Media** and **QKD vs PQC:** no repository or project artifact was found in the accessible locations; they cannot be ranked without evidence.

## Portfolio framing guardrails

- Describe only the component the owner personally implemented/reviewed; do not attribute a whole team workspace to one person.
- Keep coursework/lab labels explicit where applicable.
- Do not infer deployment, cloud provider, production use, scale, team size, metrics, performance or successful tests from source/docs alone.
- For SmartRail, label mock UI and simulated telemetry clearly; do not imply the route simulator or architecture diagrams are live railway operations.
- Link only to owner-approved public repositories with secrets, identifiers, and private/operator data removed.
