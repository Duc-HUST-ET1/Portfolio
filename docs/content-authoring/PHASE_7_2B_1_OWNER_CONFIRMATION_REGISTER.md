# Phase 7.2B.1 — Owner Confirmation Register

Answer only the items relevant to projects you want considered. “Yes” should be supported with a path, test log, link, or concrete description where the question asks for evidence. Until confirmed, omit the associated claim from public content.

## SmartRail DSVN platform

1. Is the local `DSVN/` workspace a project you personally worked on? Which repository or repositories did you author, implement, review, or operate? Name the concrete components/files and separate your work from team work.
2. Which status is accurate for each component you worked on: active, completed for a course/demo, paused, or abandoned? Which scope is still mock, partial or planned?
3. Which exact stack did you personally use (Python/MQTT/Kafka, NestJS, PostgreSQL/TimescaleDB, Expo/React Native, Docker Compose, etc.) and in which service? The manifests/config prove project dependencies, not personal use.
4. Which deployment environments did you actually run: local Compose, LAN device, hosted cloud, or production? Provide a sanitized runbook or deployment record. No cloud or production deployment was found in the inspected evidence.
5. Which backend, frontend and integration suites did you personally run? Provide the command, environment, date, and captured result; distinguish skipped tests from passing tests.
6. Are there measured outcomes you can support with a reproducible source/report? If none, confirm that descriptions should focus on implementation and omit metrics/results.
7. May the specific repositories and architecture be shared publicly? Confirm team/company/course permissions and review `.env`, identity data, device details, railway/operator data and any other private material before linking.

## System Monitor

1. Is `DSVN/system-monitor/` your own contribution, a team contribution, or a subsystem of another person's SmartRail work? Which backend/frontend/Prometheus/Grafana components are yours?
2. Did you run host-native `make monitor`, Compose monitor, or both? Which tests/E2E specs passed, and can you provide logs? The audit only verified source/tests/configuration exist.
3. Was this used outside local development? If so, what environment and what is safe to disclose? Do not describe local loopback/developer monitoring as production observability.
4. Can this be a separate portfolio entry, or should it be explained inside the SmartRail case study to avoid duplicating team work?

## xv6-riscv kernel threads / OS-Project

1. The repository's ownership and test docs allocate work by member and describe lifecycle-test evidence for one member. Does that role correspond to you? Which functions/files did you implement, review, or test personally?
2. Was this a course/team project? Confirm its correct label and whether it is completed, ongoing or only partially accepted.
3. Did `make`/QEMU build succeed in your environment? Did `lifecyclecheck`, `usertests -q`, clone/join/leak tests, or other tests run? Provide the exact output and date; the test README's expected result is not itself a run log.
4. Which concurrency, page-table, locking or process-lifecycle decisions were yours, and which were team decisions? Can you point to commits/reviews or a contribution statement that supports the split?
5. Is the project and its tests/code safe to link publicly, including its license and coursework/team rules?

## xv6 networking lab / E1000 driver

1. Is the current uncommitted diff in `HDH/Networking/xv6-labs-2025/kernel/e1000.c` your work? Which TX/RX descriptor and packet-buffer changes did you personally make?
2. Which `nettest.py`, `test-xv6.py`, or lab grader commands did you run, on which QEMU/toolchain, and what exact results did they produce?
3. Is the uncommitted working tree the canonical source for this work? Can a clean, attributable repository revision be identified without losing the current diff?
4. May the code be publicly shared under its current upstream/course license and attribution requirements?

## UEFI bootloader (`MyBootloader`)

1. Did you implement `main.c` and build `main.efi`? Which features (EFI filesystem scan, boot-entry list, add/search, LoadImage/StartImage) work in your tested environment?
2. Did it boot in QEMU/OVMF, on physical hardware, or both? Provide the exact command/setup and observed result. The existing EFI binary is not a boot test result.
3. What edge cases were verified (no boot entries, missing target image, invalid path, full entry list, load failure)? Which remain untested?
4. The source includes a personal identifier. Do you approve removing/redacting it before any public repository or portfolio link is used?
5. Is this a coursework lab or independent project, and may the source/artifacts be shared publicly?

## Linux Kernel Build

1. Did you personally configure and build the kernel in `kernelbuild/linux-7.2.5/`? Which tutorial steps and commands did you perform?
2. Which `.config` choices were intentional and what hardware/VM target did you use? Did you make any source patch or build an out-of-tree module?
3. Did the resulting `vmlinux` or another image boot? Provide the exact environment and test evidence; no boot result was found.
4. Is the source tree copied from an upstream distribution, modified, or a separate Git checkout? There is no `.git` metadata in this directory.
5. Is the configuration safe to share publicly after checking it for device and host-specific details?

## LAN_Media — owner-confirmed

The owner confirms personally writing code and implementing contributions in all four areas below, and confirms there are no additional contribution areas:

1. Backend development using Node.js, TypeScript, and Express.
2. WebSocket implementation.
3. MySQL design, queries, or integration.
4. System architecture and frontend-backend integration.

The owner explicitly approved the LAN_Media project description recorded in `PHASE_7_2B_1_PROJECT_AUDIT.md`. Preserve it without expanding its claims. The owner states that the source repository is on their Windows machine. The supplied `/home/trananhduc_20233337/Downloads/LAN_Media_Source_Code_Audit.md` was inspected and its exact source paths/functions are reflected in the skills evidence matrix. The Windows repository itself was not independently reopened here. Do not infer that the owner wrote every line or module; Git metadata in the audit report is supporting context only.

No owner confirmation is recorded for additional areas. No test result, deployment, production use, metric, performance claim, user count, cloud use, or CI/CD claim is established here.

## Unavailable candidate name

1. Where is the **QKD vs PQC** project material? Is it source code, a coursework report, a research comparison, or a planned topic? Provide the report/repository and confirm your role and status.

## Public evidence and status across selected projects

For each project selected after this review, confirm its approved title, category, dates/status, collaborators, exact personal role, tested functionality, public URL, and what must be redacted. If there are no reproducible metrics or deployment evidence, confirm that those claims should be omitted.

## Phase 7.2A dependency

The Phase 7.2A Profile Blueprint was not found in this repository or the accessible attachments searched for this audit. Please provide it or confirm its identity decisions if they are intended to constrain later content drafting. This audit has not inferred any missing decision from the file path or prior context.
