# Handoff compact — review

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: review
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:40:00.000Z
taskId: task_380d5672
priorTaskId: task_f788b346
analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a
autoApprove: ON
e2eQa: ON (queued re-QA)
slash: /agent-review-mobile
review_confirm: fix_gaps
ship: NO

## Decisions
- changeScope: new_page (list sessions · formPattern N/A · revoke confirm)
- review_confirm: **fix_gaps** · không ship khi QA FAIL / visual BLOCKED
- Product/spec/dev chain: **PASS** · hash aligned · dual MeDevices · OUT ip/revoke-all
- Visual align: **BLOCKED** · no CORE PNG (A3/P6)
- Open: GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01
- next: Pending capture → `/agent-qa*` re-QA · then re-review visual
- mfe / be: native · BFF AuthSessions · Step4b SKIP · **cấm** mfeStdUrl · **cấm ERP.*** · **cấm** e2e@review

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | TopBar | dual OK |
| devicesHint | Mỗi thiết bị… | Text meta | dual OK |
| device.label | label / Thiết bị | Card | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt / lastSeenAt | datetime | Text | dd/MM/yyyy HH:mm |
| deviceLogout / confirmRevoke / toastOk | revoke flow | kit | cấm raw alert |
| ipAddress / revokeAll | — | OUT | cấm UI · verified absent |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · `#sc-toi-thiet-bi`
- PNG: **none** · align blocked
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/sessions · API-02 POST …/revoke
- T-IOS-TTB / T-AND-TTB: Dev PASS · T-QA-TTB: fail · T-BE: n/a
- Gates: tz_display / xco_na / share_na

## VERIFY
- Spec↔code spot: PASS (dual MeDevices · e2e ids · current→logout)
- QA e2e: FAIL (simctl launch code=4) · A10 PASS only
- Visual: blocked · **cấm** yarn e2e/build@review

## UNCLEAR
- none

## Full paths
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/review/findings.md
- REVIEW-META: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/review/REVIEW-META.json
- qa scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/qa/store/toi-thiet-bi/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md

<!-- compact schemaVersion=1 role=review feature=toi-thiet-bi taskId=task_380d5672 -->
