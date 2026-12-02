# Phase 7.2B.1 — Project Audit

## Scope and evidence labels

Read-only review of local files accessible on 2026-12-01. No project was built, tested, deployed, or edited during the audit. File presence proves that an artifact is present; it does not prove who created it, that it runs, or that it is complete.

- **A — Verified implementation:** behavior or components are visible in source/configuration. This does not establish authorship or runtime success.
- **B — Documented/design:** described in project documents or test plans but not independently verified as running.
- **C — Owner confirmation required:** authorship, status, contribution, permissions, test results, or claims about actual use are not established.
- **D — Not found/unavailable:** no corresponding repository or artifact was located in the accessible workspace and supplied project material.

The `DSVN` checkout and its nested service repositories are local and readable. Their docs cite GitHub repositories, but this audit did not verify remote access or public visibility. The xv6 working copies have pre-existing uncommitted changes; those were preserved. The Linux build tree and UEFI bootloader directory have no `.git` repository, so revision history and remote URLs are unavailable.

## Candidate summary

| Candidate | Local location | Implementation evidence | Documentation/tests | Current status and important limits |
| --- | --- | --- | --- | --- |
| SmartRail DSVN railway telemetry / OCC system | `/home/trananhduc_20233337/DSVN/` plus nested repos | **A:** local multi-repo source includes ingestion, storage, dashboard, device/user services, Expo OCC frontend, Docker Compose and System Monitor. | **A/B:** architecture/operations docs and test suites exist across backend, frontend and monitor; some GitHub test workflows exist. Tests were not run in this audit. | The owner later confirmed survey/research-only involvement and rejected SmartRail as a portfolio project; keep it excluded from the Projects section. Repository observations remain audit context only. Docs describe first working versions, not production acceptance; deployment, operational use, and tests remain unverified. |
| System Monitor (SmartRail subproject / possible separate case study) | `/home/trananhduc_20233337/DSVN/system-monitor/` | **A:** Fastify/Nest integration backend, React/Vite UI, SQLite, SSE, Docker Compose, Prometheus/Grafana configuration. | **A:** backend and frontend tests and E2E specs are present; README explains local and Compose flows. Not executed here. | The docs describe a local/developer monitor. No public or production deployment was verified. Treat it as a separate portfolio project only if the owner's contribution is distinct from the wider SmartRail team work. |
| xv6-riscv kernel threads / OS-Project | `/home/trananhduc_20233337/HDH/OS-Project/` | **A:** C/RISC-V kernel changes implement clone/join/thread exit, shared address-space bookkeeping and lifecycle policies; user test programs exist. | **A/B:** architecture, lifecycle, memory ownership, setup and test docs; GitHub workflow builds xv6 but states project-level test success still needs execution in a verified environment. | Project docs describe an implemented team coursework project. No test was run here and no test log was reviewed. A pre-existing `.gitignore` modification was present; it was left untouched. Owner's identity-to-role mapping needs confirmation. |
| UEFI bootloader (`MyBootloader`) | `/home/trananhduc_20233337/HDH/MyBootloader/` | **A:** `main.c` implements EFI filesystem scanning, boot-entry collection, launch, search and add-entry UI; `main.efi` and a QEMU boot-path EFI image exist. | **B:** `Makefile` documents a GNU-EFI build. No project README, automated tests, CI, or Git metadata found. | The built artifact's presence does not prove that it boots correctly. Runtime testing, status, authorship and permission to share are unknown. Source includes a personal identifier; review/redact it before public release. |
| xv6 networking lab / E1000 driver | `/home/trananhduc_20233337/HDH/Networking/xv6-labs-2025/` | **A:** the checked-out xv6 tree includes `kernel/e1000.c`; its current uncommitted diff contains TX/RX descriptor-ring handling and buffer ownership changes. | **A/B:** `nettest.py`, `test-xv6.py`, `README`, and upstream lab grader are present. Tests were not run. | A pre-existing uncommitted change to `kernel/e1000.c` was observed and preserved. It is not possible to attribute the diff or claim it passes the lab. |
| Linux Kernel Build | `/home/trananhduc_20233337/kernelbuild/linux-7.2.5/`; tutorial: `/home/trananhduc_20233337/Downloads/Tutorial 2 - Linux_Kernel_Compilation.pdf` | **A:** a Linux source tree, `.config`, generated `vmlinux` ELF, and build artifacts are present. | **B:** a kernel-compilation tutorial is present. No project-specific patch, test record, source attribution, or Git history was found. | A local built kernel artifact exists, but who configured/built it, what options were selected, whether it boots, and whether the tree is modified from its source distribution require confirmation. |
| LAN_Media | Source repository is on the owner's Windows machine; not available in this Ubuntu workspace. | **A — report-level source evidence:** `/home/trananhduc_20233337/Downloads/LAN_Media_Source_Code_Audit.md` documents Express/TypeScript backend modules, WebSocket chat/presence/signaling, MySQL schema/migrations/repositories, and React integration. This audit report was inspected; the repository itself was not available for independent file reinspection in this workspace. | **Owner-confirmed:** owner states they personally wrote code and implemented the four confirmed contribution areas. **Owner-approved:** project description below. No tests were run for this documentation update; the supplied audit report states no tests or results were inspected. | Owner-confirmed and source-audited portfolio candidate for planning. Report supports repository-level implementation, not authorship of individual files or all code. Deployment, production use, metrics, and further contribution areas remain unverified. |
| QKD vs PQC | Not located | **D:** no matching repository or project artifact found in accessible locations searched. | **D:** no report, source, experiment or research artifact found. | Unavailable for audit; cannot tell whether this is a project, comparison study, or planned topic. |

## Detailed audit

### SmartRail DSVN system

The owner has confirmed that their involvement was survey/research only and explicitly rejected SmartRail as a portfolio project. Keep it excluded from the portfolio Projects section. The implementation observations below remain as repository audit findings and do not imply owner authorship.

- **Purpose — B/A:** `DSVN/README.md` describes a railway operations workspace for receiving train telemetry, storing/querying it, presenting an OCC client, and observing service/dataflow health. The README and `DSVN/docs/blueprint-v2.md` distinguish implemented paths from mock/partial/planned functions. The operational use context is documented as intent; real operator deployment was not verified.
- **Status — A/B:** current source and configuration exist across the workspace and its nested Git repositories. `blueprint-v2.md` calls the services first working versions and explicitly says that this does not establish production acceptance or full workflow completion. No runtime test or deployment was performed for this audit.
- **Technologies and architecture — A:** Python ingestion (`BACKEND/ingestion-service/src/ingestion_service.py`) receives MQTT and forwards to Kafka-compatible Redpanda; NestJS TypeScript services handle device/user APIs, storage and dashboard query paths; PostgreSQL/TimescaleDB appears in Compose/schema setup; the OCC client is Expo/React Native; System Monitor uses TypeScript/Fastify/Nest components, React/Vite, SQLite, SSE, Prometheus and Grafana. Dockerfiles/Compose are present. These are source/config facts, not confirmed deployed versions.
- **Implementation examples — A:** ingestion maintains a device-identity cache/allow-list and topic routing; storage has telemetry/sensor consumers, validation and repository/query handlers; dashboard has live/history controllers and Kafka request/reply; device/user services implement registration/secret rotation and authentication paths; monitoring code includes health, metrics, Kafka lag, persistence and event streaming.
- **Documentation/tests — A/B:** useful sources include `DSVN/README.md`, `DSVN/docs/blueprint-v2.md`, `DSVN/database-schema-audit.md`, `DSVN/docs/message-queue-inventory.md`, `DSVN/BACKEND-TEST-PLAN.md`, `DSVN/BACKEND/run-tests.sh`, service READMEs, `DSVN/system-monitor/README.md`, and `DSVN/FRONTEND/README.md`. Test files exist in backend services, ingestion Python tests/integration tests, frontend Jest/Playwright suites, and monitor Node/Vitest/Playwright suites. Presence is not a pass result; no SmartRail checks were run.
- **CI/CD — A, limited:** device and user service GitHub Actions workflows install dependencies and run Jest tests; xv6-style deployment is absent. No deployment workflow was found. Workflows/tests do not demonstrate continuous delivery to a production environment.
- **Known limitations — B:** repository docs identify mock fleet/station/staff/alert/AI data, incomplete backend workflows, no production OBU/device validation, local-only journey history, non-hardened QA/demo web token storage, a development MQTT configuration, and unverified Android WebView performance. The docs also state that configuration and Compose are not evidence of an active deployment. These limitations should bound any portfolio description.
- **DevOps/Cloud value:** strong potential for explaining event-driven service boundaries, local infrastructure orchestration, test strategy, observability and reliability tradeoffs. No AWS, Terraform, managed cloud, production rollout, or measured outcomes were found. This is a multi-repository team context; the owner's exact work and share permissions must be confirmed before selecting claims.

### System Monitor

- **Purpose — B/A:** monitor service liveness/dataflow and resource/metrics signals for the SmartRail development workspace (`DSVN/system-monitor/README.md`).
- **Implementation — A:** backend code includes `backend/src/health.ts`, `metrics.ts`, `kafka-lag.ts`, `store.ts`, `sse.ts`, and related tests; frontend contains health/log/dataflow pages, chart components and formatting utilities. Compose files and provisioned Prometheus/Grafana config are present.
- **Tests — A:** backend `*.test.ts`, frontend Vitest tests and Playwright E2E specs are checked in. They have not been run for this audit.
- **Limitations — B:** README describes local/Compose workflows and loopback-oriented surfaces; it explicitly warns against exposing the monitor directly to a network. No remote production monitoring, uptime SLA, or measured telemetry result is evidenced.
- **Potential portfolio outline:** monitoring problem and intended users; exact owner's component scope; signals and data redaction boundaries; collection/storage/streaming design; Docker/Prometheus/Grafana wiring; tests actually executed; tradeoffs and documented limits. Avoid claims of production observability or achieved reliability.

### xv6-riscv kernel threads (`OS-Project`)

- **Purpose — B:** the project docs describe extending xv6-riscv with a kernel-thread API and shared-address-space lifecycle semantics.
- **Implementation — A:** source references include `kernel/proc.c` (`kthread_exit`, `kthread_join`, group shutdown), `kernel/addrspace.c`, `kernel/proc.h`, `kernel/sysproc.c`, `kernel/syscall.c`, `kernel/exec.c`, `user/thread.c`, `user/lifecyclecheck.c`, `user/clonecheck.c`, and `user/leaktest.c`. The code represents per-thread contexts, group IDs, private trapframes, lifecycle syscalls, and shared address-space ownership.
- **Architecture/evidence — B/A:** `docs/design/architecture.md`, `thread-lifecycle.md`, `memory-ownership.md`, `ownership.md`, `PROJECT_PLAN.md`, `tests/README.md`, and `docs/development-setup.md` describe invariants, intended ownership and test procedures. The test README documents seven policy checks and an expected summary string; no corresponding execution log was reviewed, so it is not reported as a verified pass.
- **Build/CI — A/B:** `Makefile`, scripts and `.github/workflows/xv6-tests.yml` are present. The workflow builds xv6 but its own text says exact project-level tests must be run in a verified target environment. No workflow run status was verified.
- **Status/limitations:** implementation is present, but runtime correctness and completion remain unverified here. `PROJECT_PLAN.md` and design docs include known concurrency/lifetime/toolchain risks. A pre-existing `.gitignore` modification is present in the worktree. `docs/design/ownership.md` assigns lifecycle, memory-management and user-library responsibilities by member; the owner's identity-to-member mapping still needs direct confirmation.
- **Potential portfolio outline:** kernel-thread problem; shared page-table and thread-group design; clone/join/exit/exec/wait semantics; lifecycle and memory-safety decisions; test plan and actual test logs; owner's assigned and reviewed files; limitations. Keep it labeled coursework/team project if confirmed; do not convert it into employment.

### xv6 networking lab

- **Purpose — B:** repository name/README identify an xv6 networking lab tree; `kernel/e1000.c`, `kernel/net.c`, `nettest.py`, `test-xv6.py` and grader files are present.
- **Implementation — A:** the current uncommitted `kernel/e1000.c` diff adds a transmit ring buffer, descriptor completion checks, receive descriptor recycling, and synchronization around ring access. This is a source-level observation only. Its authorship and correctness are unverified.
- **Tests/status:** lab tests are present but were not run. Git reports an existing uncommitted change in `kernel/e1000.c`; preserve the exact worktree before any later portfolio capture.
- **Potential value:** useful networking/driver evidence if the owner confirms this is their code and provides a passing lab/test record. It is a narrower and less documented candidate than the kernel-thread project.

### UEFI bootloader (`MyBootloader`)

- **Purpose — B:** source implements a UEFI menu intended to discover and launch EFI applications.
- **Implementation — A:** `main.c` includes filesystem enumeration, EFI-path existence checks, load/start logic, searching entries and adding entries; `Makefile` compiles with GNU-EFI tooling. `main.efi` and `qemu-test/EFI/BOOT/BOOTX64.EFI` exist.
- **Tests/status:** no Git repository, test suite, CI, or project guide was found. Artifacts were not executed, so successful boot is unverified.
- **Privacy/permission:** `main.c` contains a personal identifier. Confirm whether to remove/redact it and whether this project can be shared publicly. Do not include the identifier in portfolio copy by default.
- **Potential portfolio outline:** UEFI goal and scope; filesystem/boot-entry flow; EFI APIs and build steps; verified emulator/hardware test; edge cases; owner's contribution. No claim about boot compatibility until tested.

### LAN_Media Git-history context

The supplied `/home/trananhduc_20233337/Downloads/LAN_Media_Source_Code_Audit.md` reports that inspected commits use two email spellings under the same displayed name and include changes touching backend entry, WebSocket, and migration files. This metadata is supporting context only; it does not prove personal authorship, contribution extent, or authorship of any individual file.

### Linux Kernel Build

- **Purpose — B:** a local tutorial named `Tutorial 2 - Linux_Kernel_Compilation.pdf` describes configuring and compiling a kernel. The directory `/home/trananhduc_20233337/kernelbuild/linux-7.2.5/` contains a Linux source tree, `.config`, and generated `vmlinux` ELF/build files.
- **Implementation — A, limited:** a kernel build artifact exists. No custom patch, unique driver/module, test results, build log, or boot evidence was identified. The directory has no `.git`, so source provenance/revision and owner changes cannot be reviewed.
- **Potential portfolio value:** can demonstrate a reproducible kernel configuration/build lab if the owner supplies the exact config choices, commands, build environment and verified boot/test evidence. By itself, a kernel source tree and generated output do not show a distinctive engineering contribution.
- **Questions:** did the owner configure/build this tree, what was changed from a default configuration, what hardware/emulator was targeted, did it boot, and may the config/artifacts be shared?

### LAN_Media

- **Owner-confirmed contribution:** the owner explicitly confirms personally writing code and implementing contributions in backend development using Node.js, TypeScript and Express; WebSocket implementation; MySQL design, queries or integration; and system architecture and frontend-backend integration. The owner confirms no additional contribution areas. This is an owner statement and does not establish authorship of every line or module.
- **Repository/source audit status:** the owner states the LAN_Media repository is on their Windows machine. The supplied `/home/trananhduc_20233337/Downloads/LAN_Media_Source_Code_Audit.md` was inspected for this update. It reports an Express/TypeScript backend structured into routes, controllers, services, and repositories; WebSocket chat, presence, and WebRTC signaling; MySQL configuration, migrations, schema, and parameterized repositories; and React HTTP/WebSocket/file-transfer integration. Exact paths and functions are summarized in the skills evidence matrix. This is report-level evidence; the underlying Windows repository was not independently re-opened from this Ubuntu workspace. The earlier local search's “not located” status applies only to the Ubuntu workspace and is superseded for project-existence planning.
- **Quality and limitations from the report:** tests exist, but the audit did not run them or inspect reliable results; no passing test/build/typecheck result is established. Multi-step writes inspected by the report did not use an explicit transaction API. Calls use in-memory state; CI workflows were not found; no deployment, production use, scale, or measured outcomes were established.
#### Owner-approved project description (verbatim)

```markdown
# LAN_Media
**LAN-based Multimedia Communication Platform**

**Role:** Backend & System Integration Developer

**Technologies:** Node.js, TypeScript, Express, React, WebSocket, MySQL

Developed and integrated backend and real-time communication components for a LAN-priority multimedia communication platform.

### Key Contributions

- **Backend Development:** Implemented backend components using Node.js, TypeScript, and Express, following a layered architecture with routes, controllers, services, and repositories.
- **Real-time Communication:** Developed WebSocket-based communication features supporting chat messaging, online presence, and WebRTC call signaling.
- **Database Engineering:** Worked on MySQL schema design, database migrations, connection pooling, and parameterized repository queries.
- **System Integration:** Integrated React frontend clients with backend HTTP APIs and WebSocket services, connecting application workflows with MySQL and local file storage.

### Technical Highlights

- Cookie-based session authentication for HTTP and WebSocket connections.
- Real-time chat and presence event handling.
- WebRTC signaling through WebSocket.
- MySQL-backed user, session, conversation, and message data.
- HTTP-based file upload and download with local server-side storage.
```

- **Evidence boundary:** the approved description records the owner's approved claims; it is not itself source evidence. Do not claim all repository code was personally authored. Runtime/test outcomes, deployment, cloud use, production experience, performance, scale, user counts, and measured results have not been established.

### QKD vs PQC

No matching source repository, document or artifact was found in the accessible workspace locations searched. It remains **D — not found/unavailable**, not evidence that the project does not exist. Its purpose, status, stack and implementation cannot be audited until project material is available.

## Other candidate sources

No additional owner projects were promoted from unrelated files. The SmartRail System Monitor is a separate local Git repository within the SmartRail workspace and is listed as a possible distinct case study. The portfolio repository itself, tutorial PDFs, design documents and upstream xv6/Linux trees were not treated as personal projects absent owner attribution.

## Unverified across all candidates

- Authorship and individual contribution; team size and collaborator roles.
- Complete/active/abandoned status and dates.
- Runtime test results, including whether existing test suites pass.
- Actual deployment environment, production use, users, performance, reliability or business outcomes.
- Public repository access, permission to share team/company/coursework materials, and any secrets or personal identifiers requiring removal.

Do not publish these claims until the evidence gaps are resolved in `PHASE_7_2B_1_OWNER_CONFIRMATION_REGISTER.md`.
