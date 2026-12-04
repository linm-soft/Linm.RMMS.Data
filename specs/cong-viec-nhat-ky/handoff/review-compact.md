# Handoff compact — review

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: review
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:18:25.000Z
taskId: task_bfa72564
slash: /agent-review-mobile
autoApprove: ON
e2eQa: ON (prior QA fail · **cấm** e2e ở review)
review_confirm: approve
path: review-code
contentHash: sha256:cong-viec-nhat-ky-review-20261120a
contentHashPrior: sha256:cong-viec-nhat-ky-qa-fail-adb-20261120a

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly · FormMode=view · write none)
- packKind: **list** (≠ overwrite peer mnt-log)
- verdict: **approve** · dual native khớp design/SA/TL/dev · Dev VERIFY PASS · QA capture FAIL = infra adb (P2 residual)
- mfe / be: native · GET `maintenance/work-orders/{id}` · client derive · Step4b N/A · **cấm** invent `…/logs` / ERP.* / mfeStdUrl
- visual: SKIP (no CORE PNG) · không block review-code
- open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (Pending capture) · HIST DEFER
- chain: không (roleOnly=review · GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle/TopBar | PASS code |
| woHeader.* | code/title/status/route/type | Card RO | PASS |
| timeline.* | mốc xử lý | TimelineList | derive P1 PASS |
| empty/retry/back | Chưa có nhật ký | Empty + ghost | PASS |
| roHint | Nhật ký chỉ xem… | Caption | PASS |
| export/CRUD/POST/logs | — | OUT | honored |

## Screens / zones (ids only)
- `#sc-cv-nhat-ky` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view
- `#wo-header` · `#timeline` · `#empty` · `#banner-missing` · `#ro-hint` · `#toast` · `#loading` · `#btn-retry` · `#btn-back`
- entry: cong-viec act.log done (`showsLogAction`) · back → cong-viec
- PNG: none · mfeStdUrl: —

## API / tasks (ids only)
- API-01 GET maintenance/work-orders/{id} · derive timeline · write none
- T-IOS/AND-CVNK-01..04 done · T-CVNK-QA-01 FAIL capture · T-BE-CVNK-HIST defer
- OUT: …/logs · invent POST · ERP.* · export · mfeStdUrl

## VERIFY
- findings.md · compact · STATUS · review_confirm=approve
- **cấm** yarn build/e2e/start:std · **cấm** Step4b
- residual: Pending capture (adb) — optional `/agent-qa*` follow-up

## UNCLEAR
- none

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/review/findings.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/STATUS.md
