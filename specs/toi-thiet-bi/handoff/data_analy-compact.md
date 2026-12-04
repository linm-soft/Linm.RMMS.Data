# Handoff compact — data_analy

schemaVersion: 1
feature: toi-thiet-bi
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:13:35.000Z
taskId: task_337b2388

## Decisions
- changeScope: new_page (list sessions · **cấm** typed CRUD)
- formPattern: N/A (list + revoke confirm)
- mfe / be: BY-URL `/toi/thiet-bi` → MyDevicesPage · BFF `AuthSessionsController` → Auth `users/me/sessions*` · **cấm ERP.***
- parent: `toi` `#meDevices` · back only
- open questions: none (revoke-all / ipAddress UI = OUT)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thiết bị đăng nhập | LargeTitle | shell title |
| devicesHint | Mỗi thiết bị… | Text meta | native adapt · cấm browser-only |
| device.label | label / Thiết bị | Text | GET sessions |
| device.isCurrent | Thiết bị này | Badge | ẩn nếu false |
| device.signedInAt | Đăng nhập | Text datetime | dd/MM/yyyy HH:mm |
| device.lastSeenAt | Dùng gần nhất | Text datetime | — |
| deviceLogout | Đăng xuất thiết bị | Button danger+Confirm | POST revoke |
| ipAddress / revokeAll | — | OUT | cấm UI |

## Screens / zones (ids only)
- ME-DEVICES · data-field=device · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET auth/sessions · POST auth/sessions/{deviceId}/revoke
- OUT: revoke-all UI · ipAddress row · invent devices RMMS
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: load/revoke/current→reuse logout

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-thiet-bi-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-thiet-bi.md
