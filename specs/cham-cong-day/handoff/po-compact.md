# Handoff compact — po

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:05:39.000Z
taskId: task_00c6943b

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD
- packKind: **list** chốt (BY-URL `/cham-cong/day/:key`) · **không** peer sheet
- surface: full screen `#sc-attendance-day` · DES-MOB-ATT-DAY · filter=none · export=none
- entry: hub cham-cong 7-day row · dayKey+dayTitle
- API: GET patrol/attendance-logs · client dayKey · Step 4b N/A · **cấm invent / ERP.***
- empty: live-only Nghỉ · fail empty+toast · **cấm** demoDays
- tap log → push cham-cong-log (sibling pending · **cấm** start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text | nav |
| dayBadge | Đủ công/Nghỉ/… | Badge | derived |
| rowRange | Khoảng giờ | ListRow | min/max |
| rowRoute | Tuyến · ca | ListRow | Route · «—» |
| rowCount | Số lần chấm | ListRow | count |
| sectionLogs | Các lần chấm | SectionLabel | hide empty |
| logRows | time · sub · badge | ListRow | → cham-cong-log |
| emptyDay | Không có lần chấm… | EmptyChrome | Nghỉ |

## Screens / zones (ids only)
- `#sc-attendance-day` · DES-MOB-ATT-DAY
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## AC (ids only)
- AC-NAV-01/02/03 · AC-DATA-01..04 · AC-LOG-01 · AC-PACK-01 · AC-OUT-01
- Device: iOS sim 6.9" + Android emulator

## API / tasks (ids only)
- GET patrol/attendance-logs (client dayKey)
- OUT: invent path · POST/PUT/DELETE · ERP.* · Excel · GetById · mfeStdUrl
- siblings: cham-cong-log · cham-cong-report (pending · cấm start)
- T-*: (TL next)

## Gaps chốt
- PACK-01 → list · EMPTY-01 live-only · LOG-01 push sibling · NAV/SCR/API reuse

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/data_analy-compact.md
