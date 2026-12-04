# Handoff compact — sa

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:28:00.000Z
taskId: task_f1352c71
autoApprove: ON
e2eQa: ON
solution_confirm: approve
analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a
bffContentHash: sha256:auth-sessions-forward

## Decisions
- changeScope: new_page (list sessions · **cấm** typed CRUD)
- formPattern: N/A (list + revoke confirm)
- thisAction: List ME-DEVICES only · revoke + confirm · current → reuse logout
- ownership: UI iOS+Android · BFF AuthSessionsController · Auth users/me/sessions* · **cấm ERP.*** · **cấm** mfeStdUrl
- be_repo_confirm: rmms · Step 4b SKIP · migration none
- gates: TZ=display-only · XCO=n/a · SHARE=n/a
- mobile: offline→error · X-Device-Id required · no GPS/cam · kit confirm+toast
- OUT: revoke-all UI · ipAddress bind · invent devices RMMS
- open questions: none

## Inventory (slim)
| id | label | controlHint | API |
|----|-------|-------------|-----|
| device.label | Thiết bị | Text | GET sessions.label |
| device.isCurrent | Thiết bị này | Badge | isCurrent |
| device.signedInAt | Đăng nhập | Text datetime | signedInAt |
| device.lastSeenAt | Dùng gần nhất | Text datetime | lastSeenAt |
| deviceLogout | Đăng xuất thiết bị | Button+Confirm | POST …/revoke |
| confirmRevoke / toastOk | Confirm / Toast | kit | client |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- S-TTB-01 · DES-MOB-DEVICES · ME-DEVICES · data-field=device
- filter=none · export=none · Leave N/A
- reviewUrlIos/Android = STATUS · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/sessions
- API-02 POST auth/sessions/{deviceId}/revoke · body `{}`
- reuse: login-logout (revoke current)
- OUT: revoke-all UI · ipAddress · invent devices
- T-*: (TL next) · T-BE n/a · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-bff-endpoints.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
