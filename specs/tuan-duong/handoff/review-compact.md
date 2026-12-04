# Handoff compact — review

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T21:15:00.000Z
taskId: task_ebed7eab
autoApprove: ON
e2eQa: ON
review_confirm: fix_gaps
ship: NO
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorQaHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorDevHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## Decisions
- changeScope: new_page (hub PatrolHubPage · cite patrol-home · **cấm** fork / ERP.* / mfeStdUrl)
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- review_confirm: **fix_gaps** (autoApprove=ON) · DoR **không PASS**
- findings: P0=0 · Must OPEN=4 · Should=1 (demo const quarantine)
- code dual `#sc-tuan-duong`: live GET×3+POST · offline block+toast · staff=canAssign · **PASS scoped**
- visual/align: **SKIP** — no CORE PNG · **cấm** done khi GAP-MOB-E2E-VIS-01 mở
- crawl 5d: deferred (VERIFY GATE + launch FAIL)
- open questions: none
- next: qa_fail_rollback → Pending capture re-QA (`--bundle-id=com.drvn.rmms.store`) → CORE PNG → `/agent-review-mobile`
- **cấm** yarn queue completed @ role này

## Inventory (slim) — findings counts
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| P0 | security | — | 0 open |
| Must | VIS/E2E/STORE/REAL | OPEN | GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-QA-REAL-01 |
| code | PatrolHome dual | hub | PASS scoped · toast · live-only |
| align | CORE vs proto | SKIP | no PNG · no ui/review |
| crawl | CLICKABLES | deferred | after re-QA |

## Screens / zones (ids only)
- DES-MOB-TD-HUB `#sc-tuan-duong` · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment · start-options
- PNG: none · reviewUrlIos/Android = prototype/ios|android/index.html#sc-tuan-duong
- peerStdUrl=— · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01..04 App→Bff OK (code) · UI not proven @ QA
- T-TD-IOS/AND-01..04 done · T-TD-QA-01 FAIL · T-BE n/a
- OUT: invent ctrl · ERP · mfeStdUrl · Step 4b · e2e @ review

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/review/findings.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/qa/store/tuan-duong/CAPTURE.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/qa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
