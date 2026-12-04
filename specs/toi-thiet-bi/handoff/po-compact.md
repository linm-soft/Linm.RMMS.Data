# Handoff compact — po

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:17:30.000Z
taskId: task_76e468b5

## Decisions
- changeScope: new_page (list sessions · **cấm** typed CRUD)
- formPattern: N/A (list + revoke confirm)
- thisAction: List thiết bị only · 1 action = 1 feature
- parent: `toi` `#meDevices` · back only · **không** gộp shell
- mfe / be: BY-URL `/toi/thiet-bi` → MyDevicesPage · BFF AuthSessions · **cấm** ERP.* / mfeStdUrl
- autoApprove: ON · e2eQa ON (queued QA only)
- open questions: none (revoke-all / ipAddress UI = OUT)
- analyHash: sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a (hash skip)

## Screens / zones (ids only)
- S-TTB-01 · ME-DEVICES · data-field=device
- filter=none · export=none · tabs=none · Leave N/A · Grid/Report N/A
- peerStdUrl= — · reviewUrl= (Design next)
- demo=N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | shell title |
| devicesHint | Mỗi thiết bị… | Text meta | GAP-F-TTB-01 adapt |
| device.label | label / Thiết bị | Text | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | dd/MM/yyyy HH:mm |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button danger+Confirm | POST revoke |
| confirmRevoke | Đăng xuất thiết bị này? | Confirm kit | cấm raw alert |
| toastOk | Đã đăng xuất thiết bị | Toast | after OK |
| ipAddress / revokeAll | — | OUT | cấm UI |

## DoD (ids)
- DOD-01..09: live GET · empty/error · card fields · confirm revoke · other refresh · current→logout reuse · dual ME-DEVICES

## API / action-tree (ids only)
- GET auth/sessions · POST auth/sessions/{deviceId}/revoke
- OUT: revoke-all UI · ipAddress · invent devices RMMS
- reuse: login-logout (revoke current)
- T-*: (TL next)

## Device AC (slim)
- offline→error · token Keychain+X-Device-Id · no GPS/cam · no raw alert · type ≥13/16

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-thiet-bi/STATUS.md
