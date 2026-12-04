# Handoff compact — data_analy

schemaVersion: 1
feature: cham-cong
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:05:00.000Z
taskId: task_aeaa739b

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD)
- formPattern: hero check-in GPS + 7-day list aggregate · Pattern B CTA
- mfe / be: BY-URL `/cham-cong` → AttendanceHub · GET+POST `patrol/attendance-logs` · DOMAIN Patrol · **cấm ERP.***
- entry: Field/patrol segment Chấm công · native `#sc-attendance` / DES-MOB-ATT
- empty: live-only `[]` / hero «—» · **cấm** demoDays
- filter: none · export: none
- open questions: none (ctx path `cham-cong.md` MISSING → peer `attendance.md`)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | hub |
| hero | status + GPS meta | HeroCard | Chưa/Đã chấm |
| checkIn | Chấm vào | Button primary | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | tap → day |
| gpsDeny | GpsDenyModal | Modal | no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · data-feature=web-rmms-attendance
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET patrol/attendance-logs
- POST patrol/attendance-logs
- GET patrol/attendance-logs/{id} (sibling log)
- OUT: invent /attendance/report|zones · ERP.* · Excel · Face-NFC
- siblings: cham-cong-report · cham-cong-day · cham-cong-log (pending_confirm)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: loading/heroCheckedIn/saving/gpsDenied

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/attendance.md (peer · cham-cong.md MISSING)
