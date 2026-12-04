# Handoff compact — data_analy

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:05:00.000Z
taskId: task_98e5a1d4

## Decisions
- changeScope: new_page (day detail VN alias · **cấm** typed CRUD)
- formPattern: summary + log list · filter=none · export=none · RO
- mfe / be: BY-URL `/cham-cong/day/:key` → GET `patrol/attendance-logs` + client `dayKey` · DOMAIN Patrol · **cấm ERP.***
- entry: hub `cham-cong` 7-day row · native `#sc-attendance-day` / DES-MOB-ATT-DAY
- empty: live-only Nghỉ / fail empty+toast · **cấm** demoDays
- pack note: BY-URL/STATUS `list` · peer EN was `sheet` — PO/Design chốt label
- open questions: none (ctx `cham-cong-day.md` MISSING → peer `attendance-day.md`)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text display | nav |
| dayBadge | Đủ công/Nghỉ/… | Badge | derived |
| rowRange | Khoảng giờ | ListRow | min/max CheckInAt |
| rowRoute | Tuyến · ca | ListRow | Route · «—» if missing |
| rowCount | Số lần chấm | ListRow | count |
| sectionLogs | Các lần chấm | SectionLabel | hide empty |
| logRows | time · sub · badge | ListRow | tap → cham-cong-log |
| emptyDay | Không có lần chấm… | EmptyChrome | Nghỉ |

## Screens / zones (ids only)
- `#sc-attendance-day` · DES-MOB-ATT-DAY
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET patrol/attendance-logs (client filter dayKey)
- OUT: invent attendance-day path · POST/PUT/DELETE · ERP.* · Excel · GetById primary
- siblings: cham-cong-log · cham-cong-report (pending_confirm · cấm start)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: dayLoad/empty/fail/tapLog

## UNCLEAR
- none (PACK list vs peer sheet = PO note only)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/attendance-day.md (peer · cham-cong-day.md MISSING)
